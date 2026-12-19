<?php
// Quote form handler: emails each request to the business inbox.
// Sends through the Hostinger Mail API from hello@ (properly signed, avoids Junk),
// and falls back to PHP mail() if the API is unavailable.
$to = 'hello@zillionprocleaners.com';
$cc = 'hello@zillionstay.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact'); exit; }

function field($k, $max = 200) {
    $v = isset($_POST[$k]) ? trim((string)$_POST[$k]) : '';
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}
function h($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

// Honeypot: bots fill the hidden "website" field.
if (field('website') !== '') { header('Location: /thank-you'); exit; }

$name    = str_replace("\n", ' ', field('name', 100));
$phone   = str_replace("\n", ' ', field('phone', 40));
$email   = field('email', 150);
$service = str_replace("\n", ' ', field('service', 100));
$area    = str_replace("\n", ' ', field('area', 100));
$message = field('message', 3000);

if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: /contact?error=1'); exit;
}

$subject = 'New quote request: ' . ($service ?: 'Cleaning') . ' - ' . $name;
$text  = "New quote request from zillionprocleaners.com\n\n";
$text .= "Name: $name\nPhone: $phone\nEmail: $email\nService: $service\nArea: $area\n\nMessage:\n$message\n\n";
$text .= "Reply to the customer at: $email\nSent: " . date('Y-m-d H:i') . "\n";
$tel = preg_replace('/[^\d+]/', '', $phone);
$html = '<h2 style="margin:0 0 12px">New quote request</h2><table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:15px">'
  . '<tr><td><b>Name</b></td><td>' . h($name) . '</td></tr>'
  . '<tr><td><b>Phone</b></td><td><a href="tel:' . h($tel) . '">' . h($phone) . '</a></td></tr>'
  . '<tr><td><b>Email</b></td><td><a href="mailto:' . h($email) . '">' . h($email) . '</a></td></tr>'
  . '<tr><td><b>Service</b></td><td>' . h($service) . '</td></tr>'
  . '<tr><td><b>Area</b></td><td>' . h($area) . '</td></tr>'
  . '<tr><td valign="top"><b>Message</b></td><td>' . nl2br(h($message)) . '</td></tr></table>'
  . '<p style="font-family:Arial,sans-serif;font-size:13px;color:#666">Sent from the zillionprocleaners.com quote form. Reply to the customer at ' . h($email) . '.</p>';

$sent = false; $via = 'api';
$cfgFile = dirname(__DIR__) . '/mail-config.php';
$cfg = is_readable($cfgFile) ? include $cfgFile : null;
if (is_array($cfg) && !empty($cfg['token']) && function_exists('curl_init')) {
    $ch = curl_init('https://api.mail.hostinger.com/api/v1/mailboxes/' . $cfg['mailbox_id'] . '/send');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $cfg['token'], 'Content-Type: application/json', 'Accept: application/json'],
        CURLOPT_POSTFIELDS => json_encode(['to' => [$to], 'cc' => [$cc], 'subject' => $subject, 'text' => $text, 'html' => $html]),
    ]);
    $resp = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    $sent = $code >= 200 && $code < 300;
    if (!$sent) { $via = "api-failed($code)"; }
}
if (!$sent) {
    $headers  = "From: ZillionPro Website <hello@zillionprocleaners.com>\r\nReply-To: $email\r\nCc: $cc\r\nContent-Type: text/plain; charset=UTF-8\r\n";
    $sent = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $text, $headers);
    $via .= '+mail';
}

// Private backup copy of every request, outside public_html.
@file_put_contents(dirname(__DIR__) . '/quote-requests.log', json_encode(compact('name','phone','email','service','area','message') + ['time' => date('c'), 'sent' => $sent, 'via' => $via]) . "\n", FILE_APPEND | LOCK_EX);

header('Location: /thank-you');
exit;
