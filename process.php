<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    exit;
}

header('Content-Type: application/json');

function clean($data) {
    return htmlspecialchars(trim($data ?? ''), ENT_QUOTES, 'UTF-8');
}

$fullName = clean($_POST['fullName'] ?? '');
$email    = clean($_POST['email'] ?? '');
$phone    = clean($_POST['phone'] ?? '');
$dob      = clean($_POST['dob'] ?? '');
$gender   = clean($_POST['gender'] ?? '');
$course   = clean($_POST['course'] ?? '');
$address  = clean($_POST['address'] ?? '');

if ($fullName === '' || $email === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Missing required fields']);
    exit;
}

$applicationId = 'APP-' . date('Y') . '-' . strtoupper(bin2hex(random_bytes(3)));

echo json_encode([
    'status'        => 'success',
    'applicationId' => $applicationId,
    'data'          => [
        'fullName' => $fullName,
        'email'    => $email,
        'phone'    => $phone,
        'dob'      => $dob,
        'gender'   => $gender,
        'course'   => $course,
        'address'  => $address,
    ]
]);