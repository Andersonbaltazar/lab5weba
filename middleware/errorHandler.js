// Middleware global para manejo de errores
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'JSON inválido',
      message: 'El formato del JSON enviado es incorrecto',
      status: 400
    });
  }

  res.status(err.status || 500).json({
    error: 'Error',
    message: err.message,
    status: err.status || 500
  });
};

module.exports = errorHandler;