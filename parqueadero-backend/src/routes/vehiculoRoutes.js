const express = require('express');
const router = express.Router();

const vehiculoController = require('../controllers/vehiculoController');
const verificarToken = require('../middlewares/authMiddleware');

/*
====================================================
=                 RUTAS VEHÍCULOS                 =
====================================================
*/

// CREAR VEHÍCULO
router.post(
  '/',
  verificarToken,
  vehiculoController.crearVehiculo
);

// LISTAR VEHÍCULOS DEL USUARIO
router.get(
  '/',
  verificarToken,
  vehiculoController.listarVehiculos
);

// OBTENER VEHÍCULO POR ID
router.get(
  '/:id',
  verificarToken,
  vehiculoController.obtenerVehiculo
);

// BUSCAR VEHÍCULO POR PLACA
// GET /api/vehiculos/buscar?placa=ABC123
router.get(
  '/buscar',
  verificarToken,
  vehiculoController.buscarPorPlaca
);

// ACTUALIZAR VEHÍCULO
router.put(
  '/:id',
  verificarToken,
  vehiculoController.actualizarVehiculo
);

// ELIMINAR VEHÍCULO
router.delete(
  '/:id',
  verificarToken,
  vehiculoController.eliminarVehiculo
);

module.exports = router;
