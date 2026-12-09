CREATE DATABASE IF NOT EXISTS student_management;
USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT NOT NULL,
  email VARCHAR(100) NOT NULL,
  city VARCHAR(100) NOT NULL
);

-- Optional sample data
INSERT INTO students (name, age, email, city) VALUES
('Priya', 21, 'priya@gmail.com', 'Trichy'),
('Arun', 22, 'arun@gmail.com', 'Chennai'),
('Meena', 20, 'meena@gmail.com', 'Madurai');