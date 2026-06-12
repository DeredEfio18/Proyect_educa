<?php
declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Conexion basica a MySQL con PDO
|--------------------------------------------------------------------------
| Ajusta estos valores segun tu entorno local o hosting.
| Si luego deseas, puedo ayudarte a conectar app.js/index.html con PHP.
*/

$dbHost = '127.0.0.1';
$dbName = 'proyect_educa';
$dbUser = 'root';
$dbPass = '';
$dbCharset = 'utf8mb4';

$dsn = "mysql:host={$dbHost};dbname={$dbName};charset={$dbCharset}";

$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try {
    $pdo = new PDO($dsn, $dbUser, $dbPass, $options);
} catch (PDOException $e) {
    http_response_code(500);
    exit('Error de conexion a la base de datos: ' . $e->getMessage());
}

