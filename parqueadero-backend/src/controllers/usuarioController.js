const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const usuarioModel = require('../models/usuarioModel');

/* =========================================
   VALIDACIONES
========================================= */

// Validar formato de email
const esEmailValido = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validar contraseña mínima
const esPasswordValido = (password) => {
  return password && password.length >= 6;
};

/* =========================================
   REGISTRO
========================================= */

const registrar = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    // Campos obligatorios
    if (!nombre || !email || !password) {
      return res.status(400).json({
        message: "Todos los campos son obligatorios"
      });
    }

    // Validar email
    if (!esEmailValido(email)) {
      return res.status(400).json({
        message: "Formato de email inválido"
      });
    }

    // Validar contraseña
    if (!esPasswordValido(password)) {
      return res.status(400).json({
        message: "La contraseña debe tener mínimo 6 caracteres"
      });
    }

    // Verificar si ya existe
    const usuarioExistente = await usuarioModel.buscarPorEmail(email);

    if (usuarioExistente) {
      return res.status(400).json({
        message: "El usuario ya existe"
      });
    }

    // Encriptar contraseña
    const passwordEncriptada = await bcrypt.hash(password, 10);

    // Crear usuario
    await usuarioModel.crearUsuario(nombre, email, passwordEncriptada);

    res.status(201).json({
      message: "Usuario registrado correctamente"
    });

  } catch (error) {
    console.error("🔥 ERROR REAL:", error);
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};

/* =========================================
   LOGIN
========================================= */

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email y password son obligatorios"
      });
    }

    const usuario = await usuarioModel.buscarPorEmail(email);

    if (!usuario) {
      return res.status(400).json({
        message: "Usuario no encontrado"
      });
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);

    if (!passwordValida) {
      return res.status(400).json({
        message: "Contraseña incorrecta"
      });
    }

    // Generar token
    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login exitoso",
      token
    });

  } catch (error) {
    console.error("🔥 ERROR REAL:", error);
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};

/* =========================================
   PERFIL (PROTEGIDO)
========================================= */

const perfil = async (req, res) => {
  try {
    res.json({
      message: "Perfil del usuario",
      usuario: req.usuario
    });
  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};

module.exports = {
  registrar,
  login,
  perfil
};
