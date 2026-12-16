
const express = require('express');

const app = express();

const filmeRoutes = require('./routes/filmeRoutes');

app.use(express.json());

app.use('/v1/controle-filmes', filmeRoutes);

module.exports = app;
