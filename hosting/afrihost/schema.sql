CREATE TABLE IF NOT EXISTS contact_submissions (
  id CHAR(36) NOT NULL PRIMARY KEY,
  created_at DATETIME NOT NULL COMMENT 'UTC. South African time is two hours later.',
  name VARCHAR(100) NOT NULL,
  company VARCHAR(100) NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  project_type VARCHAR(120) NOT NULL,
  budget VARCHAR(60) NOT NULL,
  timeline VARCHAR(60) NOT NULL,
  description TEXT NOT NULL,
  privacy_acknowledged TINYINT(1) NOT NULL DEFAULT 0,
  privacy_version VARCHAR(20) NOT NULL,
  notification_recipient VARCHAR(255) NOT NULL,
  KEY contact_email_created (email(100), created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
