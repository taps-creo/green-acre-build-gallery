<?php
// Receives the website contact form: checks it, saves it to MySQL, then emails the owner.
// Works on PHP 7.4 and newer. Settings live in greenacre-config.php, outside the public folder.
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}

// Only this website's own pages may send the form.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
$ownHost = strtolower((string) preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
if ($originHost === '' || $originHost !== $ownHost) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    reply(415, ['ok' => false, 'error' => 'type']);
}

$raw = (string) file_get_contents('php://input', false, null, 0, 20001);
$input = strlen($raw) <= 20000 ? json_decode($raw, true) : null;
if (!is_array($input)) {
    reply(400, ['ok' => false, 'error' => 'invalid']);
}

/** Returns the trimmed text when its length is allowed, otherwise null. */
function field(array $input, string $key, int $min, int $max): ?string
{
    $value = $input[$key] ?? '';
    if (!is_string($value)) {
        return null;
    }
    $value = trim($value);
    return preg_match('/\A.{' . $min . ',' . $max . '}\z/us', $value) === 1 ? $value : null;
}

$name = field($input, 'name', 2, 100);
$company = field($input, 'company', 0, 100);
$email = field($input, 'email', 3, 255);
$phone = field($input, 'phone', 7, 30);
$type = field($input, 'type', 1, 120);
$budget = field($input, 'budget', 1, 60);
$timeline = field($input, 'timeline', 1, 60);
$description = field($input, 'description', 10, 2000);
$trap = field($input, 'website', 0, 0); // Hidden box that only bots fill in.

if (
    in_array(null, [$name, $company, $email, $phone, $type, $budget, $timeline, $description, $trap], true)
    || filter_var($email, FILTER_VALIDATE_EMAIL) === false
    || preg_match('/\A[+()\d\s-]+\z/', $phone) !== 1
    || ($input['privacyAcknowledged'] ?? null) !== true
) {
    reply(400, ['ok' => false, 'error' => 'invalid']);
}
$email = strtolower($email);

$bytes = random_bytes(16);
$bytes[6] = chr((ord($bytes[6]) & 0x0f) | 0x40);
$bytes[8] = chr((ord($bytes[8]) & 0x3f) | 0x80);
$id = vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($bytes), 4));

try {
    $configFile = dirname(__DIR__, 2) . '/greenacre-config.php';
    if (!is_file($configFile)) {
        throw new RuntimeException('greenacre-config.php was not found next to the public folder');
    }
    $config = require $configFile;

    $db = new PDO(
        'mysql:host=' . $config['db_host'] . ';dbname=' . $config['db_name'] . ';charset=utf8mb4',
        $config['db_user'],
        $config['db_pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_EMULATE_PREPARES => false]
    );

    $recent = $db->prepare('SELECT COUNT(*) FROM contact_submissions WHERE email = ? AND created_at >= ?');
    $recent->execute([$email, gmdate('Y-m-d H:i:s', time() - 600)]);
    if ((int) $recent->fetchColumn() >= 3) {
        reply(429, ['ok' => false, 'error' => 'wait']);
    }

    $save = $db->prepare(
        'INSERT INTO contact_submissions
            (id, created_at, name, company, email, phone, project_type, budget, timeline, description,
             privacy_acknowledged, privacy_version, notification_recipient)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)'
    );
    $save->execute([
        $id, gmdate('Y-m-d H:i:s'), $name, $company === '' ? null : $company, $email, $phone,
        $type, $budget, $timeline, $description, '__PRIVACY_VERSION__', $config['notify_to'],
    ]);
} catch (Throwable $e) {
    error_log('Green Acre contact form: ' . $e->getMessage());
    reply(500, ['ok' => false, 'error' => 'server']);
}

// The enquiry is saved by now, so a failed email never loses it.
$oneLine = static function (string $value): string {
    return trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value));
};
$subject = $oneLine($name . ' made an enquiry about ' . $type);
$subject = function_exists('mb_encode_mimeheader')
    ? mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n")
    : '=?UTF-8?B?' . base64_encode($subject) . '?=';
$message = implode("\r\n", [
    'Name: ' . $oneLine($name),
    'Company: ' . ($company === '' ? '-' : $oneLine($company)),
    'Email: ' . $email,
    'Phone: ' . $oneLine($phone),
    'Project type: ' . $oneLine($type),
    'Budget: ' . $oneLine($budget),
    'Timeline: ' . $oneLine($timeline),
    '',
    (string) preg_replace('/\r\n|\r|\n/', "\r\n", $description),
    '',
    'Reference: ' . $id,
    'Reply to this email to answer the visitor.',
]);
$headers = [
    'From' => 'Green Acre Designs website <' . $config['mail_from'] . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
try {
    $sent = mail($config['notify_to'], $subject, chunk_split(base64_encode($message)), $headers, '-f' . $config['mail_from']);
} catch (Throwable $e) {
    $sent = false;
}
if (!$sent) {
    error_log('Green Acre contact form: enquiry ' . $id . ' was saved but the email alert was not accepted');
}

reply(200, ['ok' => true, 'id' => $id]);
