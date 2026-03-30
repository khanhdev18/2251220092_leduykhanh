CREATE DATABASE IF NOT EXISTS restaurant;
USE restaurant;

CREATE TABLE IF NOT EXISTS menu (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  price INT
);

DELETE FROM menu;

INSERT INTO menu (name, price) VALUES
('Phở bò', 50000),
('Bún chả', 40000),
('Cơm tấm', 45000);