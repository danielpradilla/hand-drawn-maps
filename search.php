<?php
// Never include the visitor's address in the site's access-log URL.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function failSearch(int $code): never {
    http_response_code($code);
    echo '{"error":"Address search unavailable"}';
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') failSearch(405);
if (($_SERVER['HTTP_X_PAPER_NEIGHBORHOODS'] ?? '') !== 'address') failSearch(403);
if (!is_string($_POST['q'] ?? null)) failSearch(400);
$query = trim($_POST['q']);
if ($query === '' || strlen($query) > 640 || !preg_match('//u', $query)) failSearch(400);

// Bound requests to Photon's public demo across all visitors on this host.
$lock = fopen(sys_get_temp_dir() . '/paper-neighborhoods-' . sha1(__DIR__) . '.lock', 'c+');
if (!$lock || !flock($lock, LOCK_EX)) failSearch(503);
$now = microtime(true);
if ($now - (float) stream_get_contents($lock) < 1) failSearch(429);
rewind($lock);
ftruncate($lock, 0);
fwrite($lock, (string) $now);
fclose($lock);

$ch = curl_init('https://photon.komoot.io/api/?limit=8&q=' . rawurlencode($query));
curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12,
    CURLOPT_USERAGENT => 'PaperNeighborhoods/1.0 (https://www.danielpradilla.info/projects/paper-neighborhoods/)']);
$body = curl_exec($ch);
if (curl_getinfo($ch, CURLINFO_RESPONSE_CODE) !== 200 || !is_array(json_decode($body, true)['features'] ?? null)) failSearch(502);
echo $body;
