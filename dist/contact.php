<?php
// Receives the website enquiry form and emails it to the broker.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const TO = 'jay@hardee.com.au';
const FROM = 'website@hardee.com.au'; // must be an address on this domain so mail is not rejected

function fail($status, $message) {
    http_response_code($status);
    echo json_encode(['ok' => false, 'error' => $message]);
    exit;
}
function field($name, $max) {
    $v = isset($_POST[$name]) && is_string($_POST[$name]) ? trim($_POST[$name]) : '';
    return substr($v, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'Method not allowed.');
if (field('website', 100) !== '') { echo json_encode(['ok' => true]); exit; } // honeypot

// Strip line breaks from single-line fields to block header injection.
$clean = function ($s) { return str_replace(["\r", "\n"], ' ', $s); };
$name = $clean(field('name', 80));
$phone = $clean(field('phone', 20));
$email = $clean(field('email', 120));
$subject = $clean(field('subject', 60));
$message = field('message', 2000);

if (strlen($name) < 2) fail(422, 'Enter your full name.');
if (!preg_match('/^\+?[\d\s()-]{8,20}$/', $phone)) fail(422, 'Enter a valid phone number.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail(422, 'Enter a valid email address.');
if ($subject === '') fail(422, 'Choose a loan type.');
if (field('consent', 3) !== 'yes') fail(422, 'Consent is required.');

$body = "Name: $name\nPhone: $phone\nEmail: $email\nSubject: $subject\nConsent: yes\n\n$message\n";
$headers = [
    'From: Hardee website <' . FROM . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=utf-8',
];
if (!mail(TO, "Website enquiry: $subject", $body, implode("\r\n", $headers))) fail(500, 'Your enquiry could not be sent.');
echo json_encode(['ok' => true]);
