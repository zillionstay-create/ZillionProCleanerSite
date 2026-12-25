<?php
// Job application handler: emails each application to the business inbox.
// Sends the same way as contact.php: Hostinger Mail API first, PHP mail() as a fallback.
$to = 'hello@zillionprocleaners.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /careers'); exit; }

function field($k, $max = 200, $multiline = false) {
    $v = isset($_POST[$k]) && is_string($_POST[$k]) ? trim($_POST[$k]) : '';
    $v = str_replace(["\r", "\0"], '', $v);
    if (!$multiline) { $v = str_replace("\n", ' ', $v); }
    return mb_substr($v, 0, $max);
}
function h($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

// Honeypot: bots fill the hidden "website" field.
if (field('website') !== '') { header('Location: /application-received'); exit; }

$email = field('email', 150);
$rows = [
    'Name' => field('name', 100),
    'Phone' => field('phone', 40),
    'Email' => $email,
    'Area' => field('area', 100),
    'Can start' => field('start', 100),
    'Availability' => field('availability', 300),
    'Transport' => field('transport', 100),
    'Legally able to work in Canada' => field('eligible', 3),
    'Experience' => field('experience', 3000, true),
];

if ($rows['Name'] === '' || $rows['Phone'] === '' || $rows['Availability'] === ''
    || $rows['Legally able to work in Canada'] !== 'Yes'
    || ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))) {
    header('Location: /careers?error=1#apply'); exit;
}

$subject = 'New job application: ' . $rows['Name'];
$text = "New cleaner application from zillionprocleaners.com\n\n";
$html = '<h2 style="margin:0 0 12px">New cleaner application</h2><table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:15px">';
foreach ($rows as $label => $value) {
    $text .= "$label: $value\n";
    $html .= '<tr><td valign="top"><b>' . h($label) . '</b></td><td>' . nl2br(h($value)) . '</td></tr>';
}
$html .= '</table>';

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
        CURLOPT_POSTFIELDS => json_encode(['to' => [$to], 'subject' => $subject, 'text' => $text, 'html' => $html]),
    ]);
    curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    $sent = $code >= 200 && $code < 300;
    if (!$sent) { $via = "api-failed($code)"; }
}
if (!$sent) {
    $headers = "From: ZillionPro Website <$to>\r\n" . ($email !== '' ? "Reply-To: $email\r\n" : '') . "Content-Type: text/plain; charset=UTF-8\r\n";
    $sent = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $text, $headers);
    $via .= '+mail';
}

// Private backup copy of every application, outside public_html.
@file_put_contents(dirname(__DIR__) . '/job-applications.log', json_encode($rows + ['time' => date('c'), 'sent' => $sent, 'via' => $via]) . "\n", FILE_APPEND | LOCK_EX);

header('Location: /application-received');
exit;
