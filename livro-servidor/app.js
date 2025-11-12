// Importações padrão
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// ✅ Importa a biblioteca CORS
var cors = require('cors');

// Importa as rotas padrão
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

// ✅ Importa a rota de livros
var livroRouter = require('./routes/livros');

// Cria o app Express
var app = express();

// ✅ Ativa o uso do CORS (permitindo acesso de qualquer origem)
app.use(cors());

// Configurações padrão do Express Generator
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Rotas já existentes
app.use('/', indexRouter);
app.use('/users', usersRouter);

// ✅ Adiciona a rota de livros
app.use('/livros', livroRouter);

// Tratamento de erro 404
app.use(function(req, res, next) {
  next(createError(404));
});

// Tratamento de erro genérico
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

// Exporta o app
module.exports = app;
