const parqueoModel = require('../models/parqueoModel');

/*
====================================================
=               REGISTRAR ENTRADA                 =
====================================================
*/

const entrada = async (req, res) => {
  try {
    const { vehiculo_id } = req.body;

    if (!vehiculo_id) {
      return res.status(400).json({
        message: "vehiculo_id es obligatorio"
      });
    }

    const result = await parqueoModel.registrarEntrada(vehiculo_id);

    res.status(201).json({
      message: "Entrada registrada correctamente",
      id: result.insertId
    });

  } catch (error) {

    if (error.message === "El vehículo ya tiene un parqueo activo") {
      return res.status(400).json({
        message: error.message
      });
    }

    console.log("🔥 ERROR REAL:", error);
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=               REGISTRAR SALIDA                  =
====================================================
*/

const salida = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await parqueoModel.registrarSalida(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Parqueo no encontrado o ya finalizado"
      });
    }

    res.json({
      message: "Salida registrada correctamente"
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
=               DETALLE PARQUEO                   =
====================================================
*/

const detalle = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await parqueoModel.obtenerDetalle(id);

    if (!data) {
      return res.status(404).json({
        message: "Parqueo no encontrado"
      });
    }

    res.json(data);

  } catch (error) {
    console.log("🔥 ERROR REAL:", error);
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


/*
====================================================
=               LISTAR ACTIVOS                    =
====================================================
*/

const activos = async (req, res) => {
  try {
    const data = await parqueoModel.listarActivos();
    res.json(data);

  } catch (error) {
    console.log("🔥 ERROR REAL:", error);
    res.status(500).json({
      message: "Error en el servidor"
    });
  }
};


module.exports = {
  entrada,
  salida,
  detalle,
  activos
};
