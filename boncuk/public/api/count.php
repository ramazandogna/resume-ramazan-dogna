<?php
// The numbers of Boncuk: how many people use it, where, and how often it was downloaded.
//
//   POST {"version","system","country","days"}   from the app, once a day. `days` is how long
//                                               ago it said so last, or null the first time.
//   POST {"download":"mac"|"win"}               from the site, when somebody presses the button
//   GET                                         the sums, for everyone
//
// Only sums are kept. Nothing that comes in could tell two people apart, and nothing about
// a single visit is written down.
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const SYSTEMS = ['macos-aarch64', 'macos-x86_64', 'windows-x86_64'];
/** One address may say this much in a day. A whole office can share one. */
const LIMIT = 60;
const EMPTY_SUMS = ['since' => null, 'people' => 0, 'downloads' => ['mac' => 0, 'win' => 0], 'countries' => [], 'months' => [], 'days' => []];

/** Beside the site and not in it, so that a new upload never takes the numbers away. */
function folder(): string
{
    $inside = strpos(__DIR__, '/public_html/');
    $beside = $inside === false ? null : substr(__DIR__, 0, $inside) . '/boncuk-numbers';
    foreach (array_filter([getenv('BONCUK_NUMBERS') ?: null, $beside, __DIR__ . '/numbers']) as $place) {
        if (@is_dir($place) || @mkdir($place, 0700, true)) {
            if (@is_writable($place)) return $place;
        }
    }
    stop(500, 'no place for the numbers');
}

function stop(int $code, string $why): void
{
    http_response_code($code);
    echo json_encode(['error' => $why]);
    exit;
}

function sums(string $file): array
{
    if (!is_file($file)) return EMPTY_SUMS;
    $read = json_decode((string) file_get_contents($file), true);
    // Starting again at zero would throw the old numbers away.
    if (!is_array($read)) stop(500, 'the numbers cannot be read');
    return $read + EMPTY_SUMS;
}

function add(array &$to, string $key, int $many = 1): void
{
    $to[$key] = ($to[$key] ?? 0) + $many;
}

/** Whether this address has said too much today. The file holds scrambled addresses that
 *  cannot be turned back, and is gone the next day. */
function too_often(string $folder, string $day): bool
{
    foreach (glob("$folder/guard-*.php") ?: [] as $old) if ($old !== "$folder/guard-$day.php") @unlink($old);
    $file = "$folder/guard-$day.php";
    $lines = is_file($file) ? file($file, FILE_IGNORE_NEW_LINES) : [];
    if (count($lines) < 2) {
        $lines = ['<?php exit; ?>', bin2hex(random_bytes(16))];
        file_put_contents($file, implode("\n", $lines) . "\n");
        @chmod($file, 0600);
    }
    $who = substr(hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $lines[1]), 0, 16);
    if (count(array_keys($lines, $who, true)) >= LIMIT) return true;
    file_put_contents($file, "$who\n", FILE_APPEND);
    return false;
}

$folder = folder();
$file = "$folder/sums.json";
$day = gmdate('Y-m-d');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $all = sums($file);
    $week = ['systems' => [], 'versions' => []];
    foreach (array_slice($all['days'], -7, null, true) as $date => $one) {
        if ($date < gmdate('Y-m-d', time() - 6 * 86400)) continue;
        foreach ($week as $name => $_) foreach ($one[$name] ?? [] as $key => $many) add($week[$name], (string) $key, $many);
    }
    arsort($all['countries']);
    echo json_encode([
        'since' => $all['since'],
        'people' => $all['people'],
        'month' => $all['months'][substr($day, 0, 7)] ?? 0,
        'today' => $all['days'][$day]['people'] ?? 0,
        'downloads' => $all['downloads'],
        'countries' => (object) $all['countries'],
        'systems' => (object) $week['systems'],
        'versions' => (object) $week['versions'],
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') stop(405, 'GET or POST');
$said = json_decode((string) file_get_contents('php://input', false, null, 0, 1000), true);
if (!is_array($said)) stop(400, 'not understood');
$download = $said['download'] ?? null;
$days = $said['days'] ?? null;
$ok = $download !== null
    ? in_array($download, ['mac', 'win'], true)
    : is_string($said['version'] ?? null) && preg_match('/^\d{1,3}\.\d{1,3}\.\d{1,3}$/D', $said['version'])
        && in_array($said['system'] ?? null, SYSTEMS, true) && ($days === null || (is_int($days) && $days > 0));
if (!$ok) stop(400, 'not understood');

// One at a time, or two that come together would count as one.
$lock = fopen("$folder/lock", 'c');
if (!$lock || !flock($lock, LOCK_EX)) stop(500, 'busy');
if (too_often($folder, $day)) stop(429, 'too often');

$all = sums($file);
$all['since'] = $all['since'] ?? $day;
if ($download !== null) {
    add($all['downloads'], $download);
} else {
    $country = is_string($said['country'] ?? null) && preg_match('/^[A-Z]{2}$/D', $said['country']) ? $said['country'] : 'ZZ';
    if ($days === null) {
        add($all, 'people');
        add($all['countries'], $country);
    }
    $before = $days === null ? '' : gmdate('Y-m', time() - min($days, 20000) * 86400);
    if ($before !== substr($day, 0, 7)) add($all['months'], substr($day, 0, 7));
    $one = $all['days'][$day] ?? ['people' => 0, 'systems' => [], 'versions' => []];
    add($one, 'people');
    add($one['systems'], $said['system']);
    add($one['versions'], $said['version']);
    $all['days'][$day] = $one;
    $all['days'] = array_slice($all['days'], -400, null, true);
}
// Written beside it and then renamed, so that a full disk cannot leave half a file.
$draft = "$file.draft";
$text = json_encode($all);
if ($text === false || file_put_contents($draft, $text) !== strlen($text) || !rename($draft, $file)) stop(500, 'not written');
@copy($file, "$folder/sums-" . gmdate('Y-m') . '.json');
echo '{"ok":true}';
