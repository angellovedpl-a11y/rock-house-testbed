const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
  origin: '*',
  credentials: true,
}));

app.get('/api/data', (req, res) => {
  res.json({ sensitive: 'data' });
});

app.listen(3001);
