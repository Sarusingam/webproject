CREATE DATABASE futureme;
USE futureme;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255)
);
CREATE TABLE letters (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  recipient_email VARCHAR(100),
  message TEXT,
  delivery_date DATE,
  media_path VARCHAR(255),
  status VARCHAR(20)
);
