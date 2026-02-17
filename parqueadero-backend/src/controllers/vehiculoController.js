const vehiculoModel = require('../models/vehiculoModel');

/*
====================================================
=                 CREAR VEHÍCULO                  =
====================================================
*/
const crearVehiculo = async (req, res) => {
  try {
    const { placa, marca, modelo, color } = req.body;
    const usuario_id = req.usuario.id;

    if (!placa || !marca || !modelo || !color) {
      return res.status(400).json({
        message: "Todos los campos son obligatorios"
      });
    }

    await vehiculoModel.crearVehiculo(
      placa,
      marca,
      modelo,
      color,
      usuario_id
    );

    res.status(201).json({
      message: "Vehículo registrado correctamente"
    });

  } catch (error) {
    console.log("🔥 ERROR REAL:", error);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        message: "La placa ya está registrada"
      });
    }

    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=           LISTAR VEHÍCULOS DEL USUARIO          =
====================================================
*/
const listarVehiculos = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;

    const vehiculos = await vehiculoModel.obtenerVehiculosPorUsuario(usuario_id);

    res.json(vehiculos);

  } catch (error) {
    console.log("🔥 ERROR REAL:", error);
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=            OBTENER VEHÍCULO POR ID              =
====================================================
*/
const obtenerVehiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.usuario.id;

    const vehiculo = await vehiculoModel.obtenerVehiculoPorId(id, usuario_id);

    if (!vehiculo) {
      return res.status(404).json({
        message: "Vehículo no encontrado"
      });
    }

    res.json(vehiculo);

  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=              BUSCAR POR PLACA                  =
====================================================
*/
const buscarPorPlaca = async (req, res) => {
  try {
    const { placa } = req.query;
    const usuario_id = req.usuario.id;

    if (!placa) {
      return res.status(400).json({
        message: "Debe enviar la placa"
      });
    }

    const vehiculo = await vehiculoModel.buscarVehiculoPorPlaca(placa, usuario_id);

    if (!vehiculo) {
      return res.status(404).json({
        message: "Vehículo no encontrado"
      });
    }

    res.json(vehiculo);

  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=             ACTUALIZAR VEHÍCULO                =
====================================================
*/
const actualizarVehiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const { marca, modelo, color } = req.body;
    const usuario_id = req.usuario.id;

    const result = await vehiculoModel.actualizarVehiculo(
      id,
      marca,
      modelo,
      color,
      usuario_id
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Vehículo no encontrado o no autorizado"
      });
    }

    res.json({
      message: "Vehículo actualizado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=              ELIMINAR VEHÍCULO                 =
====================================================
*/
const eliminarVehiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.usuario.id;

    const result = await vehiculoModel.eliminarVehiculo(id, usuario_id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Vehículo no encontrado o no autorizado"
      });
    }

    res.json({
      message: "Vehículo eliminado correctamente"
    });

  } catch (error) {
    console.log("🔥 ERROR REAL:", error);
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=                EXPORTACIONES                   =
====================================================
*/
module.exports = {
  crearVehiculo,
  listarVehiculos,
  obtenerVehiculo,
  buscarPorPlaca,
  actualizarVehiculo,
  eliminarVehiculo
};
