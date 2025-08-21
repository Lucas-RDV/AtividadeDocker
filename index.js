const express = require('express');
const app = express();
const PORT = 3000;

app.get('/enviar', (req, res) => {
  const numero = parseInt(req.query.numero);

  if (isNaN(numero)) {
    return res.status(400).json({ erro: 'Forneça um número válido' });
  }

  const resultado = numero % 2 === 0 ? 'par' : 'ímpar';

  res.json({
    numero,
    resultado
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});