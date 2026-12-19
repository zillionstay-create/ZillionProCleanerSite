<?php
// Quote form handler: emails each request to the business inbox.
$to = 'hello@zillionprocleaners.com';
$cc = 'hello@zillionstay.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact'); exit; }

function field($k, $max = 200) {
    $v = isset($_POST[$k]) ? trim((string)$_POST[$k]) : '';
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}

// Honeypot: bots fill the hidden "website" field.
if (field('website') !== '') { header('Location: /thank-you'); exit; }

$name    = field('name', 100);
$phone   = field('phone', 40);
$email   = field('email', 150);
$service = field('service', 100);
$area    = field('area', 100);
$message = field('message', 3000);

if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: /contact?error=1'); exit;
}

$name = str_replace("\n", ' ', $name);
$subject = 'New quote request: ' . ($service ?: 'Cleaning') . ' - ' . $name;
$body  = "New quote request from zillionprocleaners.com\n\n";
$body .= "Name: $name\nPhone: $phone\nEmail: $email\nService: $service\nArea: $area\n\nMessage:\n$message\n\n";
$body .= 'Sent: ' . date('Y-m-d H:i') . "\nIP: " . ($_SERVER['REMOTE_ADDR'] ?? '') . "\n";

$headers  = "From: ZillionPro Website <noreply@zillionprocleaners.com>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Cc: $cc\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$ok = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-fnoreply@zillionprocleaners.com');

// Keep a private backup copy of every request outside public_html.
$log = dirname(__DIR__) . '/quote-requests.log';
@file_put_contents($log, json_encode(compact('name','phone','email','service','area','message') + ['time' => date('c'), 'mailed' => $ok]) . "\n", FILE_APPEND | LOCK_EX);

header('Location: /thank-you');
exit;
