<?php
/**
 * Zillion Pro Cleaners MCP server (read-only, no auth).
 * Streamable HTTP transport, JSON responses only (no SSE, no sessions).
 * Supports the 2026-07-28 protocol (server/discover, per-request _meta)
 * and older clients that start with initialize (2025-03-26 .. 2025-11-25).
 * Data comes from /mcp-data.json, generated at build time from src/data/site.ts.
 */

const SERVER_NAME = 'com.zillionprocleaners/info';
const SERVER_VERSION = '1.0.0';
const VERSIONS = ['2026-07-28', '2025-11-25', '2025-06-18', '2025-03-26'];
const INSTRUCTIONS = 'Information about Zillion Pro Cleaners, a cleaning company in Calgary, Alberta, Canada: services, published prices, service areas, FAQs, cleaning guides and how to request a quote. This server is read-only: it cannot book or submit quotes. To request a quote, send the person to the quoteUrl, or give them the phone number or email.';

if (!function_exists('array_is_list')) {
  function array_is_list(array $a): bool { return $a === [] || array_keys($a) === range(0, count($a) - 1); }
}

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id, Mcp-Method, Mcp-Name');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
  // No server-initiated stream is offered.
  http_response_code(405);
  header('Allow: POST, OPTIONS');
  header('Content-Type: application/json');
  echo json_encode(['error' => 'This MCP endpoint accepts JSON-RPC over HTTP POST.', 'serverCard' => 'https://zillionprocleaners.com/.well-known/mcp/server-card.json']);
  exit;
}

function out($payload, int $status = 200): void {
  http_response_code($status);
  header('Content-Type: application/json');
  echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  exit;
}
function rpc_error($id, int $code, string $message, $data = null): array {
  $e = ['code' => $code, 'message' => $message];
  if ($data !== null) $e['data'] = $data;
  return ['jsonrpc' => '2.0', 'id' => $id, 'error' => $e];
}

$raw = file_get_contents('php://input', false, null, 0, 1000000);
$msg = json_decode($raw ?: '', true);
if (!is_array($msg)) out(rpc_error(null, -32700, 'Parse error'), 400);

$batch = array_is_list($msg) && $msg !== [];
$messages = $batch ? $msg : [$msg];

$data = json_decode((string) @file_get_contents(__DIR__ . '/mcp-data.json'), true) ?: [];

function text_result($value): array {
  $text = is_string($value) ? $value : json_encode($value, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  $r = ['resultType' => 'complete', 'content' => [['type' => 'text', 'text' => $text]]];
  if (!is_string($value)) $r['structuredContent'] = (array_is_list((array) $value) ? ['items' => $value] : $value);
  return $r;
}

function tools(): array {
  $ro = ['readOnlyHint' => true, 'destructiveHint' => false, 'idempotentHint' => true, 'openWorldHint' => false];
  $none = ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false];
  return [
    ['name' => 'get_business_info', 'title' => 'Business info and contact',
     'description' => 'Name, phone, email, address, website and quote link for Zillion Pro Cleaners in Calgary.',
     'inputSchema' => $none, 'annotations' => $ro],
    ['name' => 'list_services', 'title' => 'List cleaning services',
     'description' => 'All cleaning services with starting price or pricing note, a short summary and page link.',
     'inputSchema' => $none, 'annotations' => $ro],
    ['name' => 'get_service', 'title' => 'Service details',
     'description' => 'Full details for one service: what is included, who it suits, price and FAQs. Use an id from list_services or a name such as "airbnb", "move out" or "deep".',
     'inputSchema' => ['type' => 'object', 'properties' => ['service' => ['type' => 'string', 'description' => 'Service id or name']], 'required' => ['service'], 'additionalProperties' => false],
     'annotations' => $ro],
    ['name' => 'get_service_areas', 'title' => 'Service areas',
     'description' => 'Calgary neighbourhoods and nearby towns that Zillion Pro Cleaners serves. Pass a place to check it.',
     'inputSchema' => ['type' => 'object', 'properties' => ['place' => ['type' => 'string', 'description' => 'Optional town or neighbourhood to check']], 'additionalProperties' => false],
     'annotations' => $ro],
    ['name' => 'search_faqs_and_guides', 'title' => 'Search FAQs and guides',
     'description' => 'Search frequently asked questions and cleaning guides (pricing, checklists, deep vs regular cleaning, move-out, Airbnb turnovers).',
     'inputSchema' => ['type' => 'object', 'properties' => ['query' => ['type' => 'string', 'description' => 'Words to search for; leave empty to list all']], 'additionalProperties' => false],
     'annotations' => $ro],
    ['name' => 'how_to_request_quote', 'title' => 'How to request a quote',
     'description' => 'How a customer can request a free quote: quote form link (optionally preselecting a service), phone and email. Does not submit anything.',
     'inputSchema' => ['type' => 'object', 'properties' => ['service' => ['type' => 'string', 'description' => 'Optional service id or name']], 'additionalProperties' => false],
     'annotations' => $ro],
  ];
}

function find_service(array $data, string $q): ?array {
  $q = strtolower(trim($q));
  if ($q === '') return null;
  foreach ($data['services'] ?? [] as $s) if ($s['id'] === $q) return $s;
  $words = array_filter(preg_split('/[^a-z0-9]+/', str_replace(['move out', 'move-out', 'movein', 'move in'], 'move', $q)));
  $best = null; $score = 0;
  foreach ($data['services'] ?? [] as $s) {
    $hay = strtolower($s['id'] . ' ' . $s['name'] . ' ' . $s['title']);
    $n = 0; foreach ($words as $w) if (strlen($w) > 1 && str_contains($hay, $w)) $n++;
    if ($n > $score) { $score = $n; $best = $s; }
  }
  return $best;
}

function call_tool(array $data, string $name, array $args) {
  switch ($name) {
    case 'get_business_info':
      return $data['business'];
    case 'list_services':
      return array_map(fn($s) => ['id' => $s['id'], 'name' => $s['name'], 'price' => $s['price'], 'priceNote' => $s['priceNote'], 'summary' => $s['summary'], 'url' => $s['url']], $data['services']);
    case 'get_service':
      $s = find_service($data, (string) ($args['service'] ?? ''));
      if (!$s) throw new InvalidArgumentException('No matching service. Call list_services for the ids.');
      return $s;
    case 'get_service_areas':
      $areas = $data['serviceAreas'];
      $place = trim((string) ($args['place'] ?? ''));
      if ($place !== '') {
        $all = array_merge(['Calgary'], $areas['calgary'], $areas['nearbyTowns']);
        $hit = array_values(array_filter($all, fn($a) => stripos($a, $place) !== false || stripos($place, $a) !== false));
        $areas['check'] = ['place' => $place, 'listed' => $hit !== [], 'matches' => $hit,
          'note' => $hit ? 'This area is listed.' : 'Not listed by name. All of Calgary is served; for other places, ask for a quote to confirm.'];
      }
      return $areas;
    case 'search_faqs_and_guides':
      $q = strtolower(trim((string) ($args['query'] ?? '')));
      $faqs = $data['faqs'];
      foreach ($data['services'] as $s) foreach ($s['faqs'] as $f) $faqs[] = $f + ['service' => $s['name']];
      $words = array_filter(preg_split('/[^a-z0-9$]+/', $q), fn($w) => strlen($w) > 2);
      $match = function (string $hay) use ($words) { if (!$words) return true; $hay = strtolower($hay); foreach ($words as $w) if (str_contains($hay, $w)) return true; return false; };
      return [
        'faqs' => array_values(array_filter($faqs, fn($f) => $match($f['q'] . ' ' . $f['a']))),
        'guides' => array_values(array_filter($data['guides'], fn($g) => $match($g['title'] . ' ' . $g['description']))),
      ];
    case 'how_to_request_quote':
      $b = $data['business'];
      $s = isset($args['service']) ? find_service($data, (string) $args['service']) : null;
      return [
        'quoteForm' => $s ? $s['quoteUrl'] : $b['quoteUrl'],
        'service' => $s['name'] ?? null,
        'phone' => $b['phone'], 'email' => $b['email'],
        'steps' => ['Open the quote form or call/text the phone number.', 'Share the service, address or area, size of the space and preferred date.', 'Zillion Pro Cleaners replies with a fixed-price quote, usually the same day.'],
      ];
  }
  return null;
}

function handle(array $m, array $data): ?array {
  $id = $m['id'] ?? null;
  $isNotification = !array_key_exists('id', $m);
  $method = $m['method'] ?? null;
  if (($m['jsonrpc'] ?? null) !== '2.0' || !is_string($method)) return $isNotification ? null : rpc_error($id, -32600, 'Invalid Request');
  if ($isNotification) return null;
  $params = is_array($m['params'] ?? null) ? $m['params'] : [];

  $serverInfo = ['name' => SERVER_NAME, 'title' => 'Zillion Pro Cleaners', 'version' => SERVER_VERSION, 'websiteUrl' => 'https://zillionprocleaners.com'];
  $caps = ['tools' => ['listChanged' => false]];
  $ok = fn(array $r) => ['jsonrpc' => '2.0', 'id' => $id, 'result' => $r];

  switch ($method) {
    case 'initialize':
      $v = $params['protocolVersion'] ?? '';
      return $ok(['protocolVersion' => in_array($v, VERSIONS, true) ? $v : '2025-11-25', 'capabilities' => $caps, 'serverInfo' => $serverInfo, 'instructions' => INSTRUCTIONS]);
    case 'server/discover':
      return $ok(['resultType' => 'complete', 'supportedVersions' => VERSIONS, 'capabilities' => $caps, 'instructions' => INSTRUCTIONS,
        '_meta' => ['io.modelcontextprotocol/serverInfo' => $serverInfo], 'ttlMs' => 3600000, 'cacheScope' => 'public']);
    case 'ping':
      return $ok(['resultType' => 'complete']);
    case 'tools/list':
      return $ok(['resultType' => 'complete', 'tools' => tools(), 'ttlMs' => 3600000, 'cacheScope' => 'public']);
    case 'tools/call':
      $name = (string) ($params['name'] ?? '');
      $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
      if (!in_array($name, array_column(tools(), 'name'), true)) return rpc_error($id, -32602, "Unknown tool: $name");
      try {
        return $ok(text_result(call_tool($data, $name, $args)));
      } catch (InvalidArgumentException $e) {
        return $ok(['resultType' => 'complete', 'isError' => true, 'content' => [['type' => 'text', 'text' => $e->getMessage()]]]);
      }
    case 'resources/list':
      return $ok(['resultType' => 'complete', 'resources' => [], 'ttlMs' => 3600000, 'cacheScope' => 'public']);
    case 'prompts/list':
      return $ok(['resultType' => 'complete', 'prompts' => [], 'ttlMs' => 3600000, 'cacheScope' => 'public']);
  }
  return rpc_error($id, -32601, "Method not found: $method");
}

$responses = [];
foreach ($messages as $m) {
  $r = is_array($m) ? handle($m, $data) : rpc_error(null, -32600, 'Invalid Request');
  if ($r !== null) $responses[] = $r;
}
if (!$responses) { http_response_code(202); exit; }
out($batch ? $responses : $responses[0]);
