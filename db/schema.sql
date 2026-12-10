-- Схема базы данных языкового портала Lingua
-- MySQL 8 / MariaDB 10.4+

CREATE DATABASE IF NOT EXISTS de_prep
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE de_prep;

CREATE TABLE IF NOT EXISTS applications (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name           VARCHAR(100) NOT NULL,
  phone          VARCHAR(20)  NOT NULL,
  course         VARCHAR(32)  NOT NULL DEFAULT 'any',
  preferred_time VARCHAR(16)  NOT NULL DEFAULT 'day',
  consent        TINYINT(1)   NOT NULL DEFAULT 1,
  status         ENUM('new', 'processed') NOT NULL DEFAULT 'new',
  ip             VARCHAR(45)  DEFAULT NULL,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_applications_course (course),
  KEY idx_applications_created (created_at)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;
