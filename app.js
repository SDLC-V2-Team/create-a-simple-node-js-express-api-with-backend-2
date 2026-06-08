const express = require('express');
const healthRoute = require('./routes/health');

const app = express();

// Health route
app.use('/health', healthRoute);

// Root route – optional, but nice for clarity
app.get('/', (req, res) => {
  res.send('Health API – use GET /health');
});

module.exports = app;
