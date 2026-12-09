const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Раздача статических файлов (CSS, картинки и т.д.) из папки public
app.use(express.static(path.join(__dirname, 'public')));

// Главный роут
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/lab9-1', (req, res) => {
  res.sendFile(path.join(__dirname, '../../lab9/RohachevLab09-1.html'));
});
app.get('/lab8-1', (req, res) => {
  res.sendFile(path.join(__dirname, '../../lab8/RohachevLab8-1.html'));
});

app.use((req, res) => {
  res.status(404).send('<h1>404 — Сторінку не знайдено</h1><a href="/">На головну</a>');
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});