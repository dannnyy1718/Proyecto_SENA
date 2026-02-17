const express = require('express');
const router = express.Router();

const parqueoController = require('../controllers/parqueoController');
const verificarToken = require('../middlewares/authMiddleware');

// Registrar entrada
router.post('/entrada', verificarToken, parqueoController.entrada);

// Registrar salida
router.put('/salida/:id', verificarToken, parqueoController.salida);

// Detalle
router.get('/:id', verificarToken, parqueoController.detalle);

// Listar activos
router.get('/', verificarToken, parqueoController.activos);

module.exports = router;
