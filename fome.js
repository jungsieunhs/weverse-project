const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// JSON 받기
app.use(express.json());

// 정적 파일 제공 (index.html)
app.use(express.static(path.join(__dirname)));

app.post('/submit', (req, res) => {
    const now = new Date();

    const yearShort = String(now.getFullYear()).slice(-2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const milliseconds = String(now.getMilliseconds()).padStart(3, '0');

    res.json({
        datePrefix: `${yearShort}${month}${day}`,
        time: `${hours}:${minutes}:${seconds}.${milliseconds}`
    });
});

app.listen(PORT, '0.0.0.0',() => {
    console.log(`서버 실행중 → http://localhost:${PORT}`);
});