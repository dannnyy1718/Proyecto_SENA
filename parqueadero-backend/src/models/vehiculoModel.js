const db = require('../config/db');


/*
====================================================
=                 CREAR VEHÍCULO                  =
====================================================
*/

const crearVehiculo = async (placa, marca, modelo, color, usuario_id) => {
  const [result] = await db.execute(
    `INSERT INTO vehiculos (placa, marca, modelo, color, usuario_id)
     VALUES (?, ?, ?, ?, ?)`,
    [placa, marca, modelo, color, usuario_id]
  );

  return result;
};


/*
====================================================
=         OBTENER VEHÍCULOS POR USUARIO           =
====================================================
*/

const obtenerVehiculosPorUsuario = async (usuario_id) => {
  const [rows] = await db.execute(
    `SELECT id, placa, marca, modelo, color, created_at
     FROM vehiculos
     WHERE usuario_id = ?
     ORDER BY created_at DESC`,
    [usuario_id]
  );

  return rows;
};


/*
====================================================
=         OBTENER VEHÍCULO POR ID                 =
====================================================
*/

const obtenerVehiculoPorId = async (id, usuario_id) => {
  const [rows] = await db.execute(
    `SELECT id, placa, marca, modelo, color, created_at
     FROM vehiculos
     WHERE id = ? AND usuario_id = ?`,
    [id, usuario_id]
  );

  return rows[0];
};


/*
====================================================
=               BUSCAR POR PLACA                  =
====================================================
*/

const buscarPorPlaca = async (placa, usuario_id) => {
  const [rows] = await db.execute(
    `SELECT id, placa, marca, modelo, color, created_at
     FROM vehiculos
     WHERE placa = ? AND usuario_id = ?`,
    [placa, usuario_id]
  );

  return rows[0];
};


/*
====================================================
=              ACTUALIZAR VEHÍCULO                =
====================================================
*/

const actualizarVehiculo = async (
  id,
  placa,
  marca,
  modelo,
  color,
  usuario_id
) => {
  const [result] = await db.execute(
    `UPDATE vehiculos
     SET placa = ?, marca = ?, modelo = ?, color = ?
     WHERE id = ? AND usuario_id = ?`,
    [placa, marca, modelo, color, id, usuario_id]
  );

  return result;
};


/*
====================================================
=              ELIMINAR VEHÍCULO                  =
====================================================
*/

const eliminarVehiculo = async (id, usuario_id) => {
  const [result] = await db.execute(
    `DELETE FROM vehiculos
     WHERE id = ? AND usuario_id = ?`,
    [id, usuario_id]
  );

  return result;
};


module.exports = {
  crearVehiculo,
  obtenerVehiculosPorUsuario,
  obtenerVehiculoPorId,
  buscarPorPlaca,
  actualizarVehiculo,
  eliminarVehiculo
};
