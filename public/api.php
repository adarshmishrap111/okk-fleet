<?php
// Simple PHP router for Hostinger deployment
// This file helps route API requests when Node.js is not available

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Get request method and path
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace('/api', '', $path);

// Database configuration (update with your Hostinger details)
$host = 'localhost';
$dbname = 'your_database_name';
$username = 'your_database_user';
$password = 'your_database_password';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    exit();
}

// Simple routing
switch ($path) {
    case '/health':
        echo json_encode(['status' => 'OK', 'timestamp' => date('Y-m-d H:i:s')]);
        break;
        
    case '/companies':
        if ($method === 'GET') {
            $stmt = $pdo->query("SELECT company_id, company_name, email, status FROM companies WHERE status = 'active'");
            $companies = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($companies);
        }
        break;
        
    case '/login':
        if ($method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $email = $input['email'] ?? '';
            $password = $input['password'] ?? '';
            $role = $input['role'] ?? '';
            
            // Simple authentication logic
            // In production, use proper password hashing
            if ($role === 'company') {
                $stmt = $pdo->prepare("SELECT * FROM companies WHERE email = ? AND password = ?");
                $stmt->execute([$email, password_hash($password, PASSWORD_DEFAULT)]);
                $user = $stmt->fetch(PDO::FETCH_ASSOC);
                
                if ($user) {
                    echo json_encode([
                        'success' => true,
                        'user' => $user,
                        'redirect' => '/company/dashboard.html'
                    ]);
                } else {
                    http_response_code(401);
                    echo json_encode(['error' => 'Invalid credentials']);
                }
            }
        }
        break;
        
    default:
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
        break;
}
?>