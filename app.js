const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Раздаем статические файлы из папки public
app.use(express.static('public'));

// Главная страница
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API для проверки
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: '🍀 LuckyPlugin работает!'
    });
});

// Запускаем сервер
app.listen(PORT, () => {
    console.log(`🍀 LuckyPlugin запущен на http://localhost:${PORT}`);
});
