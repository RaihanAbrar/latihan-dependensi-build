const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const x = ;

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Latihan dependensi dan build', nodeVersion: process.version });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
}

module.exports = app;
