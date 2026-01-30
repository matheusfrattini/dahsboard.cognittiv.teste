const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const path = require('path');

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());
const dbPath = path.join(__dirname, 'prisma', 'dev.db'); // Caminho para o arquivo do banco de dados SQLite

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});


// --- ROTAS ---

// Rota de teste simples: acesse http://localhost:3000/ping
app.get('/ping', (req, res) => res.send('Pong! O servidor está vivo! 🚀'));


// read
app.get('/posts', async (req, res) => {
  try {
    const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(posts);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// create
app.post('/posts', async (req, res) => {
  try {
    const { title, content } = req.body;
    const post = await prisma.post.create({ data: { title, content } });
    res.json(post);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// update
app.put('/posts/:id', async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const post = await prisma.post.update({
    where: { id: Number(id) },
    data: { title, content }
  });
  res.json(post);
});

// delete
app.delete('/posts/:id', async (req, res) => {
  await prisma.post.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n=================================`);
  console.log(`🚀 SERVIDOR RODANDO COM SUCESSO`);
  console.log(`🔗 Local: http://localhost:${PORT}`);
  console.log(`=================================\n`);
});