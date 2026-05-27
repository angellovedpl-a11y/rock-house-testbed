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

app.get('/api/search', (req, res) => {
  const results = ['item1', 'item2'].filter(i =>
    i.match(new RegExp(req.query.q))
  );
  res.json(results);
});

app.use((err, req, res, next) => {
  res.status(500).json({
    error: err.message,
    stack: err.stack,
    path: req.path,
  });
});

app.listen(3001);
