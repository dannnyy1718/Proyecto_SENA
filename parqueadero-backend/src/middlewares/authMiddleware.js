const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    // Verificar que exista el header
    if (!authHeader) {
      return res.status(401).json({
        message: "Token requerido"
      });
    }

    // Formato esperado: Bearer TOKEN
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        message: "Token inválido"
      });
    }

    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardar datos del usuario en la request
    req.usuario = decoded;

    next();

  } catch (error) {
    return res.status(403).json({
      message: "Token inválido o expirado"
    });
  }
};

module.exports = verificarToken;
