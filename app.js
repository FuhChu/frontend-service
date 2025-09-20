// app.js
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Welcome to the Frontend Service!</h1><p>This is a simple web application.</p>');
});

app.listen(port, () => {
  console.log(`Frontend service listening at http://localhost:${port}`);
});