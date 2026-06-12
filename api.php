<?php
declare(strict_types=1);

$allowedOrigins = [
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    'null',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
require __DIR__ . '/conexion.php';

$localConfigPaths = [
    __DIR__ . '/proyect_educa_config.php',
    dirname(__DIR__) . '/proyect_educa_config.php',
    dirname(__DIR__, 2) . '/proyect_educa_config.php',
];
$localConfig = [];
foreach ($localConfigPaths as $localConfigPath) {
    if (is_file($localConfigPath)) {
        $localConfig = require $localConfigPath;
        break;
    }
}

$originHost = $origin ? (parse_url($origin, PHP_URL_HOST) ?: '') : '';
$allowOrigin = in_array($origin, $allowedOrigins, true)
    || $originHost === 'localhost'
    || $originHost === '127.0.0.1';
if ($allowOrigin) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

header('Content-Type: application/json; charset=utf-8');

function json_input(): array
{
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }

    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function respond(array $data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 400): void
{
    respond(['ok' => false, 'message' => $message], $status);
}

function normalize_section(?string $value): ?string
{
    $value = strtoupper(trim((string) $value));
    return $value !== '' ? $value : null;
}

function factiliza_token(array $config): string
{
    $token = getenv('FACTILIZA_TOKEN');
    if (is_string($token) && trim($token) !== '') {
        return trim($token);
    }
    return trim((string) ($config['factiliza_token'] ?? ''));
}

function nombre_desde_factiliza(array $data): string
{
    $nombres = trim((string) ($data['nombres'] ?? ''));
    $paterno = trim((string) ($data['apellido_paterno'] ?? ''));
    $materno = trim((string) ($data['apellido_materno'] ?? ''));
    $nombreCompleto = trim((string) ($data['nombre_completo'] ?? ''));

    $nombreOrdenado = trim(preg_replace('/\s+/', ' ', "{$nombres} {$paterno} {$materno}"));
    return $nombreOrdenado !== '' ? $nombreOrdenado : $nombreCompleto;
}

function consultar_factiliza_dni(string $dni, string $token): array
{
    if (!preg_match('/^\d{8}$/', $dni)) {
        fail('El DNI debe tener 8 números.');
    }
    if ($token === '') {
        fail('No se configuró el token de Factiliza.', 500);
    }

    $url = 'https://api.factiliza.com/v1/dni/info/' . rawurlencode($dni);
    $headers = [
        'Accept: application/json',
        'Authorization: Bearer ' . $token,
    ];

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_CONNECTTIMEOUT => 8,
            CURLOPT_TIMEOUT => 15,
        ]);
        $body = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error = curl_error($ch);
        curl_close($ch);
        if ($body === false) {
            fail('No se pudo consultar Factiliza: ' . $error, 502);
        }
    } else {
        $context = stream_context_create([
            'http' => [
                'method' => 'GET',
                'header' => implode("\r\n", $headers),
                'timeout' => 15,
                'ignore_errors' => true,
            ],
        ]);
        $body = file_get_contents($url, false, $context);
        $status = 0;
        if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $match)) {
            $status = (int) $match[1];
        }
        if ($body === false) {
            fail('No se pudo consultar Factiliza.', 502);
        }
    }

    $json = json_decode((string) $body, true);
    if (!is_array($json)) {
        fail('Factiliza no devolvió una respuesta válida.', 502);
    }
    if ($status >= 400 || ($json['success'] ?? false) !== true) {
        fail((string) ($json['message'] ?? 'No se encontró información para ese DNI.'), 404);
    }

    $data = isset($json['data']) && is_array($json['data']) ? $json['data'] : [];
    $nombre = nombre_desde_factiliza($data);
    if ($nombre === '') {
        fail('Factiliza no devolvió nombres para ese DNI.', 404);
    }

    return [
        'numero' => (string) ($data['numero'] ?? $dni),
        'nombre' => $nombre,
        'nombres' => (string) ($data['nombres'] ?? ''),
        'apellido_paterno' => (string) ($data['apellido_paterno'] ?? ''),
        'apellido_materno' => (string) ($data['apellido_materno'] ?? ''),
    ];
}

function usuario_front(array $row): array
{
    return [
        'id' => isset($row['id']) ? (int) $row['id'] : null,
        'nombre' => $row['nombre_completo'],
        'rol' => $row['rol'],
        'grado' => $row['grado'] !== null ? (string) $row['grado'] : null,
        'seccion' => $row['seccion'] ?? '',
        'dni' => $row['dni'],
        'email' => $row['email'] ?? ''
    ];
}

function fetch_user_by_id(PDO $pdo, int $id): ?array
{
    $stmt = $pdo->prepare('SELECT * FROM usuarios WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    return $row ? usuario_front($row) : null;
}

function ensure_schema(PDO $pdo): void
{
    $col = $pdo->query("SHOW COLUMNS FROM usuarios LIKE 'password_hash'")->fetch();
    if (!$col) {
        $pdo->exec('ALTER TABLE usuarios ADD password_hash VARCHAR(255) DEFAULT NULL AFTER email');
    }
    $materialSeccion = $pdo->query("SHOW COLUMNS FROM materiales_aula LIKE 'seccion'")->fetch();
    if (!$materialSeccion) {
        $pdo->exec("ALTER TABLE materiales_aula ADD seccion ENUM('A', 'B', 'C', 'D') DEFAULT NULL AFTER grado_destino");
    }

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS avisos_aula (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            titulo VARCHAR(180) NOT NULL,
            mensaje TEXT NOT NULL,
            grado_destino TINYINT UNSIGNED DEFAULT NULL,
            seccion ENUM('A', 'B', 'C', 'D') DEFAULT NULL,
            para_todos TINYINT(1) NOT NULL DEFAULT 0,
            autor_id INT UNSIGNED DEFAULT NULL,
            autor_nombre VARCHAR(120) DEFAULT NULL,
            creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            KEY idx_avisos_aula (grado_destino, seccion, para_todos),
            KEY idx_avisos_autor (autor_id),
            CONSTRAINT fk_avisos_autor FOREIGN KEY (autor_id) REFERENCES usuarios(id)
                ON DELETE SET NULL ON UPDATE CASCADE
        ) ENGINE=InnoDB
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS entregas_tareas (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            material_id INT UNSIGNED NOT NULL,
            alumno_id INT UNSIGNED NOT NULL,
            alumno_nombre VARCHAR(120) NOT NULL,
            respuesta TEXT NOT NULL,
            enlace VARCHAR(500) DEFAULT NULL,
            estado ENUM('enviada', 'revisada') NOT NULL DEFAULT 'enviada',
            nota TINYINT UNSIGNED DEFAULT NULL,
            comentario_docente TEXT DEFAULT NULL,
            creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            revisado_en DATETIME DEFAULT NULL,
            UNIQUE KEY uk_entrega_material_alumno (material_id, alumno_id),
            KEY idx_entregas_alumno (alumno_id),
            CONSTRAINT fk_entrega_material FOREIGN KEY (material_id) REFERENCES materiales_aula(id)
                ON DELETE CASCADE ON UPDATE CASCADE,
            CONSTRAINT fk_entrega_alumno FOREIGN KEY (alumno_id) REFERENCES usuarios(id)
                ON DELETE CASCADE ON UPDATE CASCADE
        ) ENGINE=InnoDB
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS actividad_historial (
            id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            actor_id INT UNSIGNED DEFAULT NULL,
            actor_nombre VARCHAR(120) DEFAULT NULL,
            actor_rol VARCHAR(20) DEFAULT NULL,
            accion VARCHAR(80) NOT NULL,
            detalle TEXT DEFAULT NULL,
            creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY idx_historial_fecha (creado_en),
            KEY idx_historial_actor (actor_id)
        ) ENGINE=InnoDB
    ");
}

function log_activity(PDO $pdo, ?int $actorId, string $actorNombre, string $actorRol, string $accion, string $detalle = ''): void
{
    $stmt = $pdo->prepare('
        INSERT INTO actividad_historial (actor_id, actor_nombre, actor_rol, accion, detalle)
        VALUES (?, ?, ?, ?, ?)
    ');
    $stmt->execute([$actorId, $actorNombre, $actorRol, $accion, $detalle]);
}

function build_bootstrap(PDO $pdo): array
{
    ensure_schema($pdo);
    $usuarios = $pdo->query('SELECT * FROM usuarios ORDER BY id ASC')->fetchAll();
    $videos = $pdo->query('SELECT * FROM videos_recomendados ORDER BY id DESC')->fetchAll();
    $materiales = $pdo->query('SELECT * FROM materiales_aula ORDER BY id DESC')->fetchAll();
    $preguntas = $pdo->query('SELECT material_id, pregunta, orden_visual FROM material_preguntas ORDER BY material_id ASC, orden_visual ASC, id ASC')->fetchAll();
    $logs = $pdo->query('SELECT * FROM quiz_logs ORDER BY id DESC LIMIT 300')->fetchAll();
    $avisosRows = $pdo->query('SELECT * FROM avisos_aula ORDER BY id DESC LIMIT 100')->fetchAll();
    $entregasRows = $pdo->query(
        'SELECT et.*, ma.titulo AS material_titulo, ma.grado_destino, ma.seccion AS material_seccion, ma.para_todos
         FROM entregas_tareas et
         INNER JOIN materiales_aula ma ON ma.id = et.material_id
         ORDER BY et.id DESC LIMIT 300'
    )->fetchAll();
    $historialRows = $pdo->query('SELECT * FROM actividad_historial ORDER BY id DESC LIMIT 120')->fetchAll();
    $competenciasRows = $pdo->query('SELECT grado, seccion, competencia, orden_visual FROM competencias_aula ORDER BY grado ASC, seccion ASC, orden_visual ASC, id ASC')->fetchAll();
    $evaluacionesRows = $pdo->query(
        'SELECT ec.alumno_id, u.dni, u.nombre_completo, ca.grado, ca.seccion, ca.competencia, ec.nivel, ec.actualizado_en
         FROM evaluaciones_competencias ec
         INNER JOIN competencias_aula ca ON ca.id = ec.competencia_id
         INNER JOIN usuarios u ON u.id = ec.alumno_id
         ORDER BY ca.grado ASC, ca.seccion ASC, u.nombre_completo ASC'
    )->fetchAll();

    $preguntasPorMaterial = [];
    foreach ($preguntas as $row) {
      $materialId = (int) $row['material_id'];
      $preguntasPorMaterial[$materialId][] = $row['pregunta'];
    }

    $competencias = [];
    foreach ($competenciasRows as $row) {
        $key = $row['grado'] . '-' . $row['seccion'];
        $competencias[$key][] = $row['competencia'];
    }

    $evaluaciones = [];
    foreach ($evaluacionesRows as $row) {
        $key = $row['grado'] . '-' . $row['seccion'];
        $dni = $row['dni'];
        if (!isset($evaluaciones[$key][$dni])) {
            $evaluaciones[$key][$dni] = [
                'nombre' => $row['nombre_completo'],
                'progreso' => [],
                'updatedAt' => strtotime($row['actualizado_en']) * 1000
            ];
        }
        $evaluaciones[$key][$dni]['progreso'][$row['competencia']] = (int) $row['nivel'];
        $evaluaciones[$key][$dni]['updatedAt'] = strtotime($row['actualizado_en']) * 1000;
    }

    return [
        'ok' => true,
        'usuarios' => array_map('usuario_front', $usuarios),
        'videos' => array_map(static function (array $row): array {
            return [
                'id' => (int) $row['id'],
                'tema' => $row['tema'],
                'titulo' => $row['titulo'],
                'url' => $row['url'],
                'autor' => $row['autor_nombre'] ?? 'Docente',
                'ts' => strtotime($row['creado_en']) * 1000
            ];
        }, $videos),
        'materiales' => array_map(static function (array $row) use ($preguntasPorMaterial): array {
            $grado = (int) ($row['grado_destino'] ?? 0);
            return [
                'id' => (int) $row['id'],
                'tipo' => $row['tipo'],
                'grado' => ((int) $row['para_todos'] === 1) ? 'todos' : (string) $grado,
                'seccion' => $row['seccion'] ?? '',
                'titulo' => $row['titulo'],
                'detalle' => $row['detalle'],
                'url' => $row['url'] ?? '',
                'preguntas' => $preguntasPorMaterial[(int) $row['id']] ?? [],
                'autor' => $row['autor_nombre'] ?? 'Docente',
                'ts' => strtotime($row['creado_en']) * 1000
            ];
        }, $materiales),
        'logs' => array_map(static function (array $row): array {
            return [
                'id' => (int) $row['id'],
                'alumno' => $row['alumno_nombre'],
                'dni' => $row['dni'] ?? 'INVITADO',
                'pregunta' => $row['pregunta'],
                'correcta' => (bool) $row['correcta'],
                'ts' => strtotime($row['creado_en']) * 1000
            ];
        }, array_reverse($logs)),
        'avisos' => array_map(static function (array $row): array {
            return [
                'id' => (int) $row['id'],
                'titulo' => $row['titulo'],
                'mensaje' => $row['mensaje'],
                'grado' => ((int) $row['para_todos'] === 1) ? 'todos' : (string) $row['grado_destino'],
                'seccion' => $row['seccion'] ?? '',
                'autor' => $row['autor_nombre'] ?? 'Docente',
                'ts' => strtotime($row['creado_en']) * 1000
            ];
        }, $avisosRows),
        'entregas' => array_map(static function (array $row): array {
            return [
                'id' => (int) $row['id'],
                'material_id' => (int) $row['material_id'],
                'material_titulo' => $row['material_titulo'] ?? 'Tarea',
                'alumno_id' => (int) $row['alumno_id'],
                'alumno' => $row['alumno_nombre'],
                'respuesta' => $row['respuesta'],
                'enlace' => $row['enlace'] ?? '',
                'estado' => $row['estado'],
                'nota' => $row['nota'] !== null ? (int) $row['nota'] : null,
                'comentario' => $row['comentario_docente'] ?? '',
                'grado' => ((int) $row['para_todos'] === 1) ? 'todos' : (string) $row['grado_destino'],
                'seccion' => $row['material_seccion'] ?? '',
                'ts' => strtotime($row['creado_en']) * 1000,
                'revisadoTs' => $row['revisado_en'] ? strtotime($row['revisado_en']) * 1000 : 0
            ];
        }, $entregasRows),
        'historial' => array_map(static function (array $row): array {
            return [
                'id' => (int) $row['id'],
                'actor' => $row['actor_nombre'] ?? 'Sistema',
                'rol' => $row['actor_rol'] ?? '',
                'accion' => $row['accion'],
                'detalle' => $row['detalle'] ?? '',
                'ts' => strtotime($row['creado_en']) * 1000
            ];
        }, $historialRows),
        'competencias' => $competencias,
        'evaluaciones' => $evaluaciones
    ];
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';
$payload = json_input();
if ($method === 'POST' && isset($payload['action']) && is_string($payload['action'])) {
    $action = $payload['action'];
}

try {
    ensure_schema($pdo);

    if ($method === 'GET' && $action === 'bootstrap') {
        respond(build_bootstrap($pdo));
    }

    if ($method === 'POST' && $action === 'consulta_dni') {
        $dni = preg_replace('/\D+/', '', (string) ($payload['dni'] ?? ''));
        respond(['ok' => true, 'persona' => consultar_factiliza_dni($dni, factiliza_token($localConfig))]);
    }

    if ($method === 'POST' && $action === 'register') {
        $nombre = trim((string) ($payload['nombre'] ?? ''));
        $rol = trim((string) ($payload['rol'] ?? ''));
        $dni = preg_replace('/\D+/', '', (string) ($payload['dni'] ?? ''));
        $email = trim((string) ($payload['email'] ?? ''));
        $password = (string) ($payload['password'] ?? '');
        $grado = isset($payload['grado']) && $payload['grado'] !== '' ? (int) $payload['grado'] : null;
        $seccion = normalize_section((string) ($payload['seccion'] ?? ''));

        if ($nombre === '' || $dni === '' || $rol === '') {
            fail('Faltan datos obligatorios.');
        }
        if (strlen($password) < 4) {
            fail('La contraseña debe tener al menos 4 caracteres.');
        }

        $stmt = $pdo->prepare('SELECT id FROM usuarios WHERE dni = ? OR (? <> "" AND email = ?) LIMIT 1');
        $stmt->execute([$dni, $email, $email]);
        if ($stmt->fetch()) {
            fail('Ya existe un usuario con ese DNI o correo.');
        }

        $insert = $pdo->prepare('
            INSERT INTO usuarios (nombre_completo, rol, dni, email, password_hash, grado, seccion)
            VALUES (:nombre, :rol, :dni, :email, :password_hash, :grado, :seccion)
        ');
        $insert->execute([
            ':nombre' => $nombre,
            ':rol' => $rol,
            ':dni' => $dni,
            ':email' => $email !== '' ? $email : null,
            ':password_hash' => password_hash($password, PASSWORD_DEFAULT),
            ':grado' => $grado,
            ':seccion' => $seccion
        ]);

        $user = fetch_user_by_id($pdo, (int) $pdo->lastInsertId());
        log_activity($pdo, (int) $pdo->lastInsertId(), $nombre, $rol, 'registro_usuario', 'Cuenta creada en la plataforma.');
        respond(['ok' => true, 'user' => $user]);
    }

    if ($method === 'POST' && $action === 'login') {
        $dni = preg_replace('/\D+/', '', (string) ($payload['dni'] ?? ''));
        $rol = trim((string) ($payload['rol'] ?? ''));
        $email = trim((string) ($payload['email'] ?? ''));
        $password = (string) ($payload['password'] ?? '');
        $grado = isset($payload['grado']) && $payload['grado'] !== '' ? (int) $payload['grado'] : null;
        $seccion = normalize_section((string) ($payload['seccion'] ?? ''));

        $stmt = $pdo->prepare('
            SELECT * FROM usuarios
            WHERE dni = :dni AND rol = :rol
              AND ((grado IS NULL AND :grado_is_null = 1) OR grado = :grado)
              AND ((seccion IS NULL AND :seccion_is_null = 1) OR seccion = :seccion)
            LIMIT 1
        ');
        $stmt->bindValue(':dni', $dni);
        $stmt->bindValue(':rol', $rol);
        $stmt->bindValue(':grado_is_null', $grado === null ? 1 : 0, PDO::PARAM_INT);
        $stmt->bindValue(':grado', $grado, $grado === null ? PDO::PARAM_NULL : PDO::PARAM_INT);
        $stmt->bindValue(':seccion_is_null', $seccion === null ? 1 : 0, PDO::PARAM_INT);
        $stmt->bindValue(':seccion', $seccion, $seccion === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
        $stmt->execute();
        $row = $stmt->fetch();

        if (!$row) {
            fail('No se encontró el usuario. Regístrate primero.');
        }
        if ($rol === 'docente' && !empty($row['email']) && $email !== '' && $row['email'] !== $email) {
            fail('El correo no coincide con el registrado.');
        }
        if (!empty($row['password_hash']) && !password_verify($password, $row['password_hash'])) {
            fail('La contraseña no coincide.');
        }

        respond(['ok' => true, 'user' => usuario_front($row)]);
    }

    if ($method === 'POST' && $action === 'save_video') {
        $stmt = $pdo->prepare('
            INSERT INTO videos_recomendados (tema, titulo, url, autor_id, autor_nombre)
            VALUES (:tema, :titulo, :url, :autor_id, :autor_nombre)
        ');
        $stmt->execute([
            ':tema' => trim((string) ($payload['tema'] ?? 'general')),
            ':titulo' => trim((string) ($payload['titulo'] ?? '')),
            ':url' => trim((string) ($payload['url'] ?? '')),
            ':autor_id' => isset($payload['autor_id']) ? (int) $payload['autor_id'] : null,
            ':autor_nombre' => trim((string) ($payload['autor'] ?? 'Docente'))
        ]);
        respond(['ok' => true, 'id' => (int) $pdo->lastInsertId()]);
    }

    if ($method === 'POST' && $action === 'update_video') {
        $id = (int) ($payload['id'] ?? 0);
        if ($id <= 0) {
            fail('Video no valido.');
        }

        $stmt = $pdo->prepare('
            UPDATE videos_recomendados
            SET tema = :tema, titulo = :titulo, url = :url, autor_id = :autor_id, autor_nombre = :autor_nombre
            WHERE id = :id
        ');
        $stmt->execute([
            ':id' => $id,
            ':tema' => trim((string) ($payload['tema'] ?? 'general')),
            ':titulo' => trim((string) ($payload['titulo'] ?? '')),
            ':url' => trim((string) ($payload['url'] ?? '')),
            ':autor_id' => isset($payload['autor_id']) ? (int) $payload['autor_id'] : null,
            ':autor_nombre' => trim((string) ($payload['autor'] ?? 'Docente'))
        ]);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'delete_video') {
        $id = (int) ($payload['id'] ?? 0);
        if ($id <= 0) {
            fail('Video no valido.');
        }
        $stmt = $pdo->prepare('DELETE FROM videos_recomendados WHERE id = ?');
        $stmt->execute([$id]);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'save_material') {
        $preguntas = isset($payload['preguntas']) && is_array($payload['preguntas']) ? $payload['preguntas'] : [];
        $gradoRaw = (string) ($payload['grado'] ?? 'todos');
        $paraTodos = $gradoRaw === 'todos' ? 1 : 0;
        $grado = $paraTodos ? null : (int) $gradoRaw;
        $seccionMaterial = $paraTodos ? null : normalize_section((string) ($payload['seccion'] ?? ''));

        $pdo->beginTransaction();
        $stmt = $pdo->prepare('
            INSERT INTO materiales_aula (tipo, grado_destino, seccion, para_todos, titulo, detalle, url, autor_id, autor_nombre)
            VALUES (:tipo, :grado_destino, :seccion, :para_todos, :titulo, :detalle, :url, :autor_id, :autor_nombre)
        ');
        $stmt->execute([
            ':tipo' => trim((string) ($payload['tipo'] ?? 'material')),
            ':grado_destino' => $grado,
            ':seccion' => $seccionMaterial,
            ':para_todos' => $paraTodos,
            ':titulo' => trim((string) ($payload['titulo'] ?? '')),
            ':detalle' => trim((string) ($payload['detalle'] ?? '')),
            ':url' => trim((string) ($payload['url'] ?? '')) ?: null,
            ':autor_id' => isset($payload['autor_id']) ? (int) $payload['autor_id'] : null,
            ':autor_nombre' => trim((string) ($payload['autor'] ?? 'Docente'))
        ]);
        $materialId = (int) $pdo->lastInsertId();

        if ($preguntas) {
            $insertPregunta = $pdo->prepare('INSERT INTO material_preguntas (material_id, pregunta, orden_visual) VALUES (?, ?, ?)');
            $orden = 1;
            foreach ($preguntas as $pregunta) {
                $texto = trim((string) $pregunta);
                if ($texto === '') {
                    continue;
                }
                $insertPregunta->execute([$materialId, $texto, $orden]);
                $orden++;
            }
        }
        $pdo->commit();
        respond(['ok' => true, 'id' => $materialId]);
    }

    if ($method === 'POST' && $action === 'update_material') {
        $id = (int) ($payload['id'] ?? 0);
        if ($id <= 0) {
            fail('Material no valido.');
        }

        $preguntas = isset($payload['preguntas']) && is_array($payload['preguntas']) ? $payload['preguntas'] : [];
        $gradoRaw = (string) ($payload['grado'] ?? 'todos');
        $paraTodos = $gradoRaw === 'todos' ? 1 : 0;
        $grado = $paraTodos ? null : (int) $gradoRaw;
        $seccionMaterial = $paraTodos ? null : normalize_section((string) ($payload['seccion'] ?? ''));

        $pdo->beginTransaction();
        $stmt = $pdo->prepare('
            UPDATE materiales_aula
            SET tipo = :tipo,
                grado_destino = :grado_destino,
                seccion = :seccion,
                para_todos = :para_todos,
                titulo = :titulo,
                detalle = :detalle,
                url = :url,
                autor_id = :autor_id,
                autor_nombre = :autor_nombre
            WHERE id = :id
        ');
        $stmt->execute([
            ':id' => $id,
            ':tipo' => trim((string) ($payload['tipo'] ?? 'material')),
            ':grado_destino' => $grado,
            ':seccion' => $seccionMaterial,
            ':para_todos' => $paraTodos,
            ':titulo' => trim((string) ($payload['titulo'] ?? '')),
            ':detalle' => trim((string) ($payload['detalle'] ?? '')),
            ':url' => trim((string) ($payload['url'] ?? '')) ?: null,
            ':autor_id' => isset($payload['autor_id']) ? (int) $payload['autor_id'] : null,
            ':autor_nombre' => trim((string) ($payload['autor'] ?? 'Docente'))
        ]);

        $deletePreguntas = $pdo->prepare('DELETE FROM material_preguntas WHERE material_id = ?');
        $deletePreguntas->execute([$id]);

        if ($preguntas) {
            $insertPregunta = $pdo->prepare('INSERT INTO material_preguntas (material_id, pregunta, orden_visual) VALUES (?, ?, ?)');
            $orden = 1;
            foreach ($preguntas as $pregunta) {
                $texto = trim((string) $pregunta);
                if ($texto === '') {
                    continue;
                }
                $insertPregunta->execute([$id, $texto, $orden]);
                $orden++;
            }
        }
        $pdo->commit();
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'delete_material') {
        $id = (int) ($payload['id'] ?? 0);
        if ($id <= 0) {
            fail('Material no valido.');
        }
        $stmt = $pdo->prepare('DELETE FROM materiales_aula WHERE id = ?');
        $stmt->execute([$id]);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'save_aviso') {
        $gradoRaw = (string) ($payload['grado'] ?? 'todos');
        $paraTodos = $gradoRaw === 'todos' ? 1 : 0;
        $grado = $paraTodos ? null : (int) $gradoRaw;
        $seccion = $paraTodos ? null : normalize_section((string) ($payload['seccion'] ?? ''));
        $titulo = trim((string) ($payload['titulo'] ?? ''));
        $mensaje = trim((string) ($payload['mensaje'] ?? ''));
        if ($titulo === '' || $mensaje === '') {
            fail('Completa titulo y mensaje del aviso.');
        }
        $stmt = $pdo->prepare('
            INSERT INTO avisos_aula (titulo, mensaje, grado_destino, seccion, para_todos, autor_id, autor_nombre)
            VALUES (:titulo, :mensaje, :grado, :seccion, :para_todos, :autor_id, :autor)
        ');
        $stmt->execute([
            ':titulo' => $titulo,
            ':mensaje' => $mensaje,
            ':grado' => $grado,
            ':seccion' => $seccion,
            ':para_todos' => $paraTodos,
            ':autor_id' => isset($payload['autor_id']) ? (int) $payload['autor_id'] : null,
            ':autor' => trim((string) ($payload['autor'] ?? 'Docente'))
        ]);
        log_activity($pdo, isset($payload['autor_id']) ? (int) $payload['autor_id'] : null, trim((string) ($payload['autor'] ?? 'Docente')), 'docente', 'publico_aviso', $titulo);
        respond(['ok' => true, 'id' => (int) $pdo->lastInsertId()]);
    }

    if ($method === 'POST' && $action === 'delete_aviso') {
        $id = (int) ($payload['id'] ?? 0);
        if ($id <= 0) {
            fail('Aviso no valido.');
        }
        $stmt = $pdo->prepare('DELETE FROM avisos_aula WHERE id = ?');
        $stmt->execute([$id]);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'save_entrega') {
        $materialId = (int) ($payload['material_id'] ?? 0);
        $alumnoId = (int) ($payload['alumno_id'] ?? 0);
        $alumno = trim((string) ($payload['alumno'] ?? 'Alumno'));
        $respuesta = trim((string) ($payload['respuesta'] ?? ''));
        $enlace = trim((string) ($payload['enlace'] ?? ''));
        if ($materialId <= 0 || $alumnoId <= 0 || $respuesta === '') {
            fail('Completa la entrega antes de enviar.');
        }
        $stmt = $pdo->prepare('
            INSERT INTO entregas_tareas (material_id, alumno_id, alumno_nombre, respuesta, enlace, estado)
            VALUES (:material_id, :alumno_id, :alumno, :respuesta, :enlace, "enviada")
            ON DUPLICATE KEY UPDATE
                respuesta = VALUES(respuesta),
                enlace = VALUES(enlace),
                estado = "enviada",
                nota = NULL,
                comentario_docente = NULL,
                creado_en = CURRENT_TIMESTAMP,
                revisado_en = NULL
        ');
        $stmt->execute([
            ':material_id' => $materialId,
            ':alumno_id' => $alumnoId,
            ':alumno' => $alumno,
            ':respuesta' => $respuesta,
            ':enlace' => $enlace !== '' ? $enlace : null
        ]);
        log_activity($pdo, $alumnoId, $alumno, 'estudiante', 'envio_tarea', 'Material #' . $materialId);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'review_entrega') {
        $id = (int) ($payload['id'] ?? 0);
        $nota = isset($payload['nota']) && $payload['nota'] !== '' ? max(0, min(20, (int) $payload['nota'])) : null;
        $comentario = trim((string) ($payload['comentario'] ?? ''));
        if ($id <= 0) {
            fail('Entrega no valida.');
        }
        $stmt = $pdo->prepare('
            UPDATE entregas_tareas
            SET estado = "revisada", nota = :nota, comentario_docente = :comentario, revisado_en = CURRENT_TIMESTAMP
            WHERE id = :id
        ');
        $stmt->execute([
            ':id' => $id,
            ':nota' => $nota,
            ':comentario' => $comentario
        ]);
        log_activity($pdo, isset($payload['docente_id']) ? (int) $payload['docente_id'] : null, trim((string) ($payload['docente'] ?? 'Docente')), 'docente', 'reviso_entrega', 'Entrega #' . $id);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'save_log') {
        $alumnoId = null;
        if (!empty($payload['dni']) && $payload['dni'] !== 'INVITADO') {
            $find = $pdo->prepare('SELECT id FROM usuarios WHERE dni = ? LIMIT 1');
            $find->execute([$payload['dni']]);
            $row = $find->fetch();
            $alumnoId = $row ? (int) $row['id'] : null;
        }

        $stmt = $pdo->prepare('
            INSERT INTO quiz_logs (alumno_id, alumno_nombre, dni, pregunta, correcta)
            VALUES (:alumno_id, :alumno_nombre, :dni, :pregunta, :correcta)
        ');
        $stmt->execute([
            ':alumno_id' => $alumnoId,
            ':alumno_nombre' => trim((string) ($payload['alumno'] ?? 'Invitado')),
            ':dni' => trim((string) ($payload['dni'] ?? 'INVITADO')),
            ':pregunta' => trim((string) ($payload['pregunta'] ?? '')),
            ':correcta' => !empty($payload['correcta']) ? 1 : 0
        ]);
        respond(['ok' => true, 'id' => (int) $pdo->lastInsertId()]);
    }

    if ($method === 'POST' && $action === 'delete_log') {
        $id = (int) ($payload['id'] ?? 0);
        if ($id > 0) {
            $stmt = $pdo->prepare('DELETE FROM quiz_logs WHERE id = ?');
            $stmt->execute([$id]);
            respond(['ok' => true]);
        }

        $pregunta = trim((string) ($payload['pregunta'] ?? ''));
        $alumno = trim((string) ($payload['alumno'] ?? ''));
        $dni = trim((string) ($payload['dni'] ?? 'INVITADO'));
        $ts = (int) ($payload['ts'] ?? 0);
        if ($pregunta === '' || $alumno === '' || $ts <= 0) {
            fail('Registro no valido.');
        }

        $segundos = (int) floor($ts / 1000);
        $stmt = $pdo->prepare('
            DELETE FROM quiz_logs
            WHERE pregunta = :pregunta
              AND alumno_nombre = :alumno
              AND dni = :dni
              AND creado_en BETWEEN FROM_UNIXTIME(:desde) AND FROM_UNIXTIME(:hasta)
            LIMIT 1
        ');
        $stmt->execute([
            ':pregunta' => $pregunta,
            ':alumno' => $alumno,
            ':dni' => $dni,
            ':desde' => $segundos - 300,
            ':hasta' => $segundos + 300,
        ]);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'update_log') {
        $preguntaNueva = trim((string) ($payload['pregunta'] ?? ''));
        if ($preguntaNueva === '') {
            fail('La pregunta no puede estar vacia.');
        }
        $correcta = !empty($payload['correcta']) ? 1 : 0;
        $id = (int) ($payload['id'] ?? 0);

        if ($id > 0) {
            $stmt = $pdo->prepare('UPDATE quiz_logs SET pregunta = :pregunta, correcta = :correcta WHERE id = :id');
            $stmt->execute([
                ':pregunta' => $preguntaNueva,
                ':correcta' => $correcta,
                ':id' => $id,
            ]);
            respond(['ok' => true]);
        }

        $preguntaAnterior = trim((string) ($payload['pregunta_anterior'] ?? ''));
        $alumno = trim((string) ($payload['alumno'] ?? ''));
        $dni = trim((string) ($payload['dni'] ?? 'INVITADO'));
        $ts = (int) ($payload['ts'] ?? 0);
        if ($preguntaAnterior === '' || $alumno === '' || $ts <= 0) {
            fail('Registro no valido.');
        }

        $segundos = (int) floor($ts / 1000);
        $stmt = $pdo->prepare('
            UPDATE quiz_logs
            SET pregunta = :pregunta_nueva, correcta = :correcta
            WHERE pregunta = :pregunta_anterior
              AND alumno_nombre = :alumno
              AND dni = :dni
              AND creado_en BETWEEN FROM_UNIXTIME(:desde) AND FROM_UNIXTIME(:hasta)
            LIMIT 1
        ');
        $stmt->execute([
            ':pregunta_nueva' => $preguntaNueva,
            ':correcta' => $correcta,
            ':pregunta_anterior' => $preguntaAnterior,
            ':alumno' => $alumno,
            ':dni' => $dni,
            ':desde' => $segundos - 300,
            ':hasta' => $segundos + 300,
        ]);
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'save_competencias') {
        $docenteDni = trim((string) ($payload['docente_dni'] ?? ''));
        $grado = (int) ($payload['grado'] ?? 0);
        $seccion = normalize_section((string) ($payload['seccion'] ?? ''));
        $competencias = isset($payload['competencias']) && is_array($payload['competencias']) ? $payload['competencias'] : [];
        $renames = isset($payload['renames']) && is_array($payload['renames']) ? $payload['renames'] : [];

        $findDoc = $pdo->prepare('SELECT id FROM usuarios WHERE dni = ? AND rol = "docente" LIMIT 1');
        $findDoc->execute([$docenteDni]);
        $docente = $findDoc->fetch();
        if (!$docente) {
            fail('Docente no encontrado.');
        }
        $docenteId = (int) $docente['id'];

        $competenciasLimpias = [];
        foreach ($competencias as $competencia) {
            $texto = trim((string) $competencia);
            if ($texto !== '' && !in_array($texto, $competenciasLimpias, true)) {
                $competenciasLimpias[] = $texto;
            }
            if (count($competenciasLimpias) >= 20) {
                break;
            }
        }

        $pdo->beginTransaction();

        $selectComp = $pdo->prepare('
            SELECT id, competencia FROM competencias_aula
            WHERE docente_id = ? AND grado = ? AND seccion = ?
            ORDER BY orden_visual ASC, id ASC
        ');
        $selectComp->execute([$docenteId, $grado, $seccion]);
        $existentes = $selectComp->fetchAll();
        $porTexto = [];
        foreach ($existentes as $row) {
            $porTexto[$row['competencia']] = (int) $row['id'];
        }

        $updateText = $pdo->prepare('UPDATE competencias_aula SET competencia = ? WHERE id = ?');
        foreach ($renames as $anterior => $nuevo) {
            $anterior = trim((string) $anterior);
            $nuevo = trim((string) $nuevo);
            if ($anterior === '' || $nuevo === '' || !isset($porTexto[$anterior]) || !in_array($nuevo, $competenciasLimpias, true)) {
                continue;
            }
            if (isset($porTexto[$nuevo]) && $porTexto[$nuevo] !== $porTexto[$anterior]) {
                continue;
            }
            $updateText->execute([$nuevo, $porTexto[$anterior]]);
            $porTexto[$nuevo] = $porTexto[$anterior];
            unset($porTexto[$anterior]);
        }

        $selectComp->execute([$docenteId, $grado, $seccion]);
        $existentes = $selectComp->fetchAll();
        $idsPorTexto = [];
        foreach ($existentes as $row) {
            $idsPorTexto[$row['competencia']] = (int) $row['id'];
        }

        $deleteEval = $pdo->prepare('DELETE FROM evaluaciones_competencias WHERE competencia_id = ?');
        $deleteComp = $pdo->prepare('DELETE FROM competencias_aula WHERE id = ?');
        foreach ($idsPorTexto as $texto => $id) {
            if (!in_array($texto, $competenciasLimpias, true)) {
                $deleteEval->execute([$id]);
                $deleteComp->execute([$id]);
                unset($idsPorTexto[$texto]);
            }
        }

        $insertComp = $pdo->prepare('
            INSERT INTO competencias_aula (docente_id, grado, seccion, competencia, orden_visual)
            VALUES (?, ?, ?, ?, ?)
        ');
        $updateOrder = $pdo->prepare('UPDATE competencias_aula SET orden_visual = ? WHERE id = ?');
        $orden = 1;
        foreach ($competenciasLimpias as $texto) {
            if (isset($idsPorTexto[$texto])) {
                $updateOrder->execute([$orden, $idsPorTexto[$texto]]);
            } else {
                $insertComp->execute([$docenteId, $grado, $seccion, $texto, $orden]);
            }
            $orden++;
        }
        $pdo->commit();
        respond(['ok' => true]);
    }

    if ($method === 'POST' && $action === 'save_evaluacion') {
        $docenteDni = trim((string) ($payload['docente_dni'] ?? ''));
        $alumnoDni = trim((string) ($payload['alumno_dni'] ?? ''));
        $grado = (int) ($payload['grado'] ?? 0);
        $seccion = normalize_section((string) ($payload['seccion'] ?? ''));
        $progreso = isset($payload['progreso']) && is_array($payload['progreso']) ? $payload['progreso'] : [];

        $findDoc = $pdo->prepare('SELECT id FROM usuarios WHERE dni = ? AND rol = "docente" LIMIT 1');
        $findDoc->execute([$docenteDni]);
        $docente = $findDoc->fetch();
        if (!$docente) {
            fail('Docente no encontrado.');
        }

        $findAlumno = $pdo->prepare('SELECT id FROM usuarios WHERE dni = ? AND rol = "estudiante" LIMIT 1');
        $findAlumno->execute([$alumnoDni]);
        $alumno = $findAlumno->fetch();
        if (!$alumno) {
            fail('Alumno no encontrado.');
        }

        $stmtComp = $pdo->prepare('
            SELECT id, competencia FROM competencias_aula
            WHERE docente_id = ? AND grado = ? AND seccion = ?
        ');
        $stmtComp->execute([(int) $docente['id'], $grado, $seccion]);
        $competencias = $stmtComp->fetchAll();
        if (!$competencias) {
            fail('No hay competencias registradas para esta aula.');
        }

        $upsert = $pdo->prepare('
            INSERT INTO evaluaciones_competencias (competencia_id, alumno_id, docente_id, nivel)
            VALUES (:competencia_id, :alumno_id, :docente_id, :nivel)
            ON DUPLICATE KEY UPDATE nivel = VALUES(nivel), docente_id = VALUES(docente_id), actualizado_en = CURRENT_TIMESTAMP
        ');

        foreach ($competencias as $competencia) {
            $nivel = isset($progreso[$competencia['competencia']]) ? (int) $progreso[$competencia['competencia']] : 0;
            $upsert->execute([
                ':competencia_id' => (int) $competencia['id'],
                ':alumno_id' => (int) $alumno['id'],
                ':docente_id' => (int) $docente['id'],
                ':nivel' => max(0, min(4, $nivel))
            ]);
        }

        respond(['ok' => true]);
    }

    fail('Acción no válida.', 404);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    fail('Error del servidor: ' . $e->getMessage(), 500);
}
