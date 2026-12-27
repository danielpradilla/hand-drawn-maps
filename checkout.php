<?php
declare(strict_types=1);

const PRODUCT = 'map-poster-png';
const PRICE = 99; // CHF rappen
const CITIES = ['geneva', 'paris', 'madrid', 'barcelona', 'berlin', 'amsterdam', 'london', 'newyork'];
const STYLES = ['pop', 'pencil'];
const LOOPBACK_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

ini_set('display_errors', '0');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(array $body, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(int $status, string $message): never
{
    reply(['error' => $message], $status);
}

// Fixed, configured URL (never derived from the request): https, or http on loopback for test keys.
function base_url(): ?string
{
    $url = rtrim((string) getenv('MAP_BASE_URL'), '/');
    $p = parse_url($url);
    if (!$p || empty($p['host']) || isset($p['query']) || isset($p['fragment']) || isset($p['user']) || !filter_var($url, FILTER_VALIDATE_URL)) return null;
    $scheme = $p['scheme'] ?? '';
    return $scheme === 'https' || ($scheme === 'http' && in_array($p['host'], LOOPBACK_HOSTS, true)) ? $url : null;
}

function mode(): string
{
    $key = (string) getenv('STRIPE_SECRET_KEY');
    if ($key !== '') return base_url() ? 'paid' : 'disabled';
    // A reverse proxy on the same machine also connects from loopback, so check Host and proxy headers too.
    $local = (string) getenv('MAP_BASE_URL') === ''
        && in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)
        && (!isset($_SERVER['SERVER_ADDR']) || in_array($_SERVER['SERVER_ADDR'], ['127.0.0.1', '::1'], true))
        && preg_match('/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i', $_SERVER['HTTP_HOST'] ?? '')
        && !array_intersect_key($_SERVER, array_flip(['HTTP_X_FORWARDED_FOR', 'HTTP_X_FORWARDED_HOST', 'HTTP_FORWARDED', 'HTTP_X_REAL_IP', 'HTTP_CF_CONNECTING_IP']));
    return $local ? 'local' : 'disabled';
}

function is_number(mixed $v, float $min, float $max): bool
{
    return (is_int($v) || is_float($v)) && $v >= $min && $v <= $max;
}

function is_point(mixed $v): bool
{
    return is_array($v) && array_is_list($v) && count($v) === 2 && is_number($v[0], -180, 180) && is_number($v[1], -90, 90);
}

/** Returns the design with only the known keys, or null if anything is off. */
function validate_design(mixed $d): ?array
{
    $keys = ['city', 'style', 'zoom', 'center', 'marker', 'caption'];
    if (!$d instanceof stdClass) return null;
    $d = get_object_vars($d);
    if (count($d) !== count($keys) || array_diff($keys, array_keys($d))) return null;
    $ok = in_array($d['city'], CITIES, true)
        && in_array($d['style'], STYLES, true)
        && is_number($d['zoom'], 1, 8)
        && is_point($d['center'])
        && ($d['marker'] === null || is_point($d['marker']))
        // /u also rejects invalid UTF-8
        && is_string($d['caption']) && preg_match('/^.{0,60}$/usD', $d['caption']);
    return $ok ? $d : null;
}

function stripe(string $path, ?array $post = null): array
{
    if (!function_exists('curl_init')) fail(503, 'Payments are not available.');
    $ch = curl_init('https://api.stripe.com/v1/' . $path);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . getenv('STRIPE_SECRET_KEY')],
    ]);
    if ($post !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($post));
    $raw = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $body = is_string($raw) ? json_decode($raw, true) : null;
    if ($status !== 200 || !is_array($body)) {
        error_log("checkout: Stripe request failed, HTTP $status");
        if ($status === 404) fail(404, 'Checkout session not found.');
        fail(502, 'Payment service unavailable. Please try again.');
    }
    return $body;
}

/** The design a session paid for, or null if the session does not entitle a download. */
function paid_design(array $s): ?array
{
    $paid = ($s['mode'] ?? null) === 'payment'
        && ($s['status'] ?? null) === 'complete'
        && ($s['payment_status'] ?? null) === 'paid'
        && ($s['amount_total'] ?? null) === PRICE
        && ($s['currency'] ?? null) === 'chf'
        && ($s['metadata']['product'] ?? null) === PRODUCT;
    if (!$paid) return null;
    $design = json_decode($s['metadata']['design'] ?? '');
    if (!$design instanceof stdClass) return null;
    $caption = $s['metadata']['caption_json'] ?? '';
    $design->caption = json_decode($caption);
    return validate_design($design);
}

function render(array $design)
{
    if (!function_exists('proc_open')) fail(500, 'Poster rendering is not available.');
    // Files instead of output pipes: no deadlock on a large PNG, and the time limit stays enforceable.
    $out = tmpfile();
    $err = tmpfile();
    if (!$out || !$err) fail(500, 'Poster rendering failed. Reload this page to retry.');
    $proc = proc_open(
        [getenv('NODE_BINARY') ?: 'node', __DIR__ . '/export.mjs'],
        [0 => ['pipe', 'r'], 1 => $out, 2 => $err],
        $pipes,
        __DIR__
    );
    if (!$proc) fail(500, 'Poster rendering failed. Reload this page to retry.');
    fwrite($pipes[0], json_encode($design, JSON_UNESCAPED_UNICODE));
    fclose($pipes[0]);
    $deadline = microtime(true) + 60;
    while (($state = proc_get_status($proc))['running'] && microtime(true) < $deadline) usleep(20000);
    if ($state['running']) proc_terminate($proc, 9);
    proc_close($proc);
    rewind($out);
    if ($state['running'] || $state['exitcode'] !== 0 || fread($out, 8) !== "\x89PNG\r\n\x1a\n") {
        rewind($err);
        error_log('checkout: export failed: ' . stream_get_contents($err, 2000));
        fail(500, 'Poster rendering failed. Reload this page to retry.');
    }
    rewind($out);
    return $out;
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';

if ($method === 'GET') {
    if (($_GET['mode'] ?? null) === 'status') reply(['mode' => mode()]);

    $id = $_GET['session_id'] ?? null;
    if (!is_string($id) || !preg_match('/^cs_(test|live)_[A-Za-z0-9]{10,200}$/D', $id)) fail(400, 'Invalid checkout session.');
    if (mode() !== 'paid') fail(503, 'Payments are not available.');
    $design = paid_design(stripe('checkout/sessions/' . $id));
    if (!$design) fail(402, 'Payment not completed for this poster.');
    $png = render($design);
    header('Content-Type: image/png');
    header('Content-Disposition: attachment; filename="' . $design['city'] . '-poster.png"');
    header('Content-Length: ' . fstat($png)['size']);
    fpassthru($png);
    exit;
}

if ($method === 'POST') {
    // Requiring JSON forces a CORS preflight on cross-site requests.
    if (!preg_match('#^application/json\s*(;|$)#i', $_SERVER['CONTENT_TYPE'] ?? '')) fail(415, 'Send JSON.');
    $raw = (string) file_get_contents('php://input', false, null, 0, 4097);
    $body = strlen($raw) <= 4096 ? json_decode($raw) : null;
    $design = validate_design($body->design ?? null);
    if (!$design) fail(400, 'Invalid design.');
    if (mode() !== 'paid') fail(503, 'Payments are not available.');

    // Keep the caption separate so each Stripe metadata value fits the 500-character limit.
    $caption = json_encode($design['caption'], JSON_UNESCAPED_UNICODE);
    unset($design['caption']);
    $base = base_url();
    $session = stripe('checkout/sessions', [
        'mode' => 'payment',
        'adaptive_pricing' => ['enabled' => 'false'],
        'line_items' => [[
            'quantity' => 1,
            'price_data' => ['currency' => 'chf', 'unit_amount' => PRICE, 'product_data' => ['name' => 'Hand-drawn map poster (PNG)']],
        ]],
        'metadata' => ['product' => PRODUCT, 'design' => json_encode($design), 'caption_json' => $caption],
        'success_url' => $base . '/?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url' => $base . '/',
    ]);
    if (!is_string($session['url'] ?? null) || !str_starts_with($session['url'], 'https://')) fail(502, 'Payment service unavailable. Please try again.');
    reply(['url' => $session['url']]);
}

header('Allow: GET, POST');
fail(405, 'Method not allowed.');
