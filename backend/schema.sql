CREATE DATABASE IF NOT EXISTS barberia;
USE barberia;

CREATE TABLE IF NOT EXISTS agendamentos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  telefone VARCHAR(30) NOT NULL,
  servico VARCHAR(60) NOT NULL,
  data_agendamento DATE NOT NULL,
  horario TIME NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY horario_unico (data_agendamento, horario)
);
