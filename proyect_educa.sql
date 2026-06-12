CREATE DATABASE IF NOT EXISTS proyect_educa
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE proyect_educa;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(120) NOT NULL,
    rol ENUM('estudiante', 'docente') NOT NULL,
    dni VARCHAR(12) NOT NULL,
    email VARCHAR(150) DEFAULT NULL,
    password_hash VARCHAR(255) DEFAULT NULL,
    grado TINYINT UNSIGNED DEFAULT NULL,
    seccion ENUM('A', 'B', 'C', 'D') DEFAULT NULL,
    activo TINYINT(1) NOT NULL DEFAULT 1,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_usuarios_dni (dni),
    UNIQUE KEY uk_usuarios_email (email),
    KEY idx_usuarios_aula (rol, grado, seccion)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS videos_recomendados (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tema VARCHAR(50) NOT NULL,
    titulo VARCHAR(180) NOT NULL,
    url VARCHAR(500) NOT NULL,
    autor_id INT UNSIGNED DEFAULT NULL,
    autor_nombre VARCHAR(120) DEFAULT NULL,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_videos_tema (tema),
    KEY idx_videos_autor (autor_id),
    CONSTRAINT fk_videos_autor
        FOREIGN KEY (autor_id) REFERENCES usuarios(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS materiales_aula (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tipo ENUM('tarea', 'material', 'documento', 'preguntas') NOT NULL,
    grado_destino TINYINT UNSIGNED DEFAULT NULL,
    seccion ENUM('A', 'B', 'C', 'D') DEFAULT NULL,
    para_todos TINYINT(1) NOT NULL DEFAULT 0,
    titulo VARCHAR(180) NOT NULL,
    detalle TEXT NOT NULL,
    url VARCHAR(500) DEFAULT NULL,
    autor_id INT UNSIGNED DEFAULT NULL,
    autor_nombre VARCHAR(120) DEFAULT NULL,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    KEY idx_materiales_grado (grado_destino, para_todos),
    KEY idx_materiales_autor (autor_id),
    CONSTRAINT fk_materiales_autor
        FOREIGN KEY (autor_id) REFERENCES usuarios(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
) ENGINE=InnoDB;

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
    CONSTRAINT fk_avisos_autor
        FOREIGN KEY (autor_id) REFERENCES usuarios(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
) ENGINE=InnoDB;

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
    CONSTRAINT fk_entrega_material
        FOREIGN KEY (material_id) REFERENCES materiales_aula(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_entrega_alumno
        FOREIGN KEY (alumno_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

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
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS material_preguntas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    material_id INT UNSIGNED NOT NULL,
    pregunta TEXT NOT NULL,
    orden_visual SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    CONSTRAINT fk_material_preguntas_material
        FOREIGN KEY (material_id) REFERENCES materiales_aula(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS quiz_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    alumno_id INT UNSIGNED DEFAULT NULL,
    alumno_nombre VARCHAR(120) NOT NULL,
    dni VARCHAR(12) DEFAULT NULL,
    pregunta TEXT NOT NULL,
    correcta TINYINT(1) NOT NULL DEFAULT 0,
    creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_quiz_logs_alumno (alumno_id),
    KEY idx_quiz_logs_fecha (creado_en),
    CONSTRAINT fk_quiz_logs_alumno
        FOREIGN KEY (alumno_id) REFERENCES usuarios(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS competencias_aula (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    docente_id INT UNSIGNED NOT NULL,
    grado TINYINT UNSIGNED NOT NULL,
    seccion ENUM('A', 'B', 'C', 'D') NOT NULL,
    competencia VARCHAR(190) NOT NULL,
    orden_visual SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    creada_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizada_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_competencia_aula (docente_id, grado, seccion, competencia),
    KEY idx_competencias_aula (grado, seccion),
    CONSTRAINT fk_competencias_docente
        FOREIGN KEY (docente_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS evaluaciones_competencias (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    competencia_id INT UNSIGNED NOT NULL,
    alumno_id INT UNSIGNED NOT NULL,
    docente_id INT UNSIGNED NOT NULL,
    nivel TINYINT UNSIGNED NOT NULL DEFAULT 0 COMMENT '0=sin evaluar, 1=inicio, 2=en proceso, 3=logrado, 4=destacado',
    observacion VARCHAR(255) DEFAULT NULL,
    actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_eval_competencia_alumno (competencia_id, alumno_id),
    KEY idx_eval_alumno (alumno_id),
    KEY idx_eval_docente (docente_id),
    CONSTRAINT fk_eval_competencia
        FOREIGN KEY (competencia_id) REFERENCES competencias_aula(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_eval_alumno
        FOREIGN KEY (alumno_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_eval_docente
        FOREIGN KEY (docente_id) REFERENCES usuarios(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
) ENGINE=InnoDB;
