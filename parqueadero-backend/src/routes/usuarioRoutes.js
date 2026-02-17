const express = require('express');
const router = express.Router();

const usuarioController = require('../controllers/usuarioController');
const authMiddleware = require('../middlewares/authMiddleware');

// Registro
router.post('/register', usuarioController.registrar);

// Login
router.post('/login', usuarioController.login);

// Perfil (protegido)
router.get('/perfil', authMiddleware, usuarioController.perfil);

module.exports = router;
