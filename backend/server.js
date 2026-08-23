const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();
const port = Number(process.env.PORT) || 3000;
const frontendPath = path.join(__dirname, '..', 'frontend');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'barberia',
  waitForConnections: true,
  connectionLimit: 10,
});

const services = [
  { id: 'corte', name: 'Corte de cabelo', price: 60 },
  { id: 'barba-bigode', name: 'Barba + Bigode', price: 85 },
  { id: 'skin-fade', name: 'Skin Fade', price: 95 },
  { id: 'hidratacao', name: 'Hidratação capilar', price: 45 },
  { id: 'modelagem-barba', name: 'Modelagem de barba', price: 50 },
  { id: 'pacote-premium', name: 'Pacote premium', price: 140 },
];

app.use(express.json());
app.use(express.static(frontendPath));

app.get('/api/health', async (_request, response) => {
  try {
    await pool.query('SELECT 1');
    response.json({ status: 'ok', database: 'connected' });
  } catch (_error) {
    response.status(503).json({ status: 'degraded', database: 'unavailable' });
  }
});

app.get('/api/servicos', (_request, response) => {
  response.json(services);
});

app.post('/api/agendamentos', async (request, response) => {
  const { nome, email, telefone, servico, data, horario } = request.body;

  if (!nome || !email || !telefone || !servico || !data || !horario) {
    return response.status(400).json({ error: 'Preencha todos os campos do agendamento.' });
  }

  if (!services.some((item) => item.id === servico)) {
    return response.status(400).json({ error: 'Serviço inválido.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO agendamentos (nome, email, telefone, servico, data_agendamento, horario)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nome.trim(), email.trim(), telefone.trim(), servico, data, horario],
    );

    return response.status(201).json({
      message: 'Agendamento solicitado com sucesso.',
      id: result.insertId,
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return response.status(409).json({ error: 'Este horário já está reservado.' });
    }

    console.error(error);
    return response.status(500).json({ error: 'Não foi possível salvar o agendamento.' });
  }
});

app.use((_request, response) => {
  response.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`Velvet Barber disponível em http://localhost:${port}`);
});
