<?php
declare(strict_types=1);

/**
 * Обработчик заявки на бесплатный урок.
 * Принимает POST (application/x-www-form-urlencoded), повторно проверяет
 * данные на сервере и сохраняет заявку в таблицу applications.
 */

require __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    respond(405, ['ok' => false, 'message' => 'Метод не поддерживается.']);
}

$courses = ['any', 'english', 'business', 'spanish', 'german'];
$times   = ['morning', 'day', 'evening'];

$name    = trim((string) ($_POST['name'] ?? ''));
$name    = (string) preg_replace('/\s+/u', ' ', $name);
$phone   = trim((string) ($_POST['phone'] ?? ''));
$course  = (string) ($_POST['course'] ?? 'any');
$time    = (string) ($_POST['time'] ?? 'day');
$consent = (string) ($_POST['consent'] ?? '');

$errors = [];

if (mb_strlen($name) < 2) {
    $errors['name'] = 'Укажите имя — хотя бы 2 символа.';
} elseif (mb_strlen($name) > 100) {
    $errors['name'] = 'Имя слишком длинное (максимум 100 символов).';
}

if (!preg_match('/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/', $phone)) {
    $errors['phone'] = 'Телефон должен быть в формате +7 (999) 123-45-67.';
}

if (!in_array($course, $courses, true)) {
    $errors['course'] = 'Выберите курс из списка.';
}

if (!in_array($time, $times, true)) {
    $errors['time'] = 'Выберите удобное время.';
}

if (!in_array($consent, ['on', '1', 'true'], true)) {
    $errors['consent'] = 'Нужно согласие на обработку персональных данных.';
}

if ($errors !== []) {
    respond(422, [
        'ok'      => false,
        'message' => 'Проверьте выделенные поля.',
        'errors'  => $errors,
    ]);
}

try {
    $stmt = db()->prepare(
        'INSERT INTO applications (name, phone, course, preferred_time, consent, ip)
         VALUES (:name, :phone, :course, :time, 1, :ip)'
    );

    $stmt->execute([
        ':name'   => $name,
        ':phone'  => $phone,
        ':course' => $course,
        ':time'   => $time,
        ':ip'     => $_SERVER['REMOTE_ADDR'] ?? null,
    ]);

    respond(201, [
        'ok'      => true,
        'id'      => (int) db()->lastInsertId(),
        'message' => 'Заявка сохранена.',
    ]);
} catch (Throwable $error) {
    error_log('save.php: ' . $error->getMessage());
    respond(500, [
        'ok'      => false,
        'message' => 'Не удалось сохранить заявку. Попробуйте позже.',
    ]);
}
