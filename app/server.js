const express = require('express');
const os = require('os');

const app = express();

const PORT = 5178;

const slate = false;

app.get('/kpz-2', (req, res) => {
    res.type('text/plain').send(`kpz-2-diallodan`);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server v2 is running on port ${PORT}`);
});