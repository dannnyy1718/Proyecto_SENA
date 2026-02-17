const express = require('express');
const router = express.Router();

const reservaController = require('../controllers/reservaController');
const verificarToken = require('../middlewares/authMiddleware');

router.post('/', verificarToken, reservaController.crearReserva);
router.get('/', verificarToken, reservaController.listarReservas);
router.get('/:id', verificarToken, reservaController.obtenerReserva);
router.put('/:id', verificarToken, reservaController.actualizarReserva);
router.delete('/:id', verificarToken, reservaController.cancelarReserva);

module.exports = router;
