const db = require('../config/db');

const crearReserva = async (usuario_id, vehiculo_id, fecha_reserva) => {
  const [result] = await db.execute(
    `INSERT INTO reservas (usuario_id, vehiculo_id, fecha_reserva)
     VALUES (?, ?, ?)`,
    [usuario_id, vehiculo_id, fecha_reserva]
  );

  return result;
};

const obtenerReservaPorId = async (id) => {
  const [rows] = await db.execute(
    `SELECT r.*, v.placa 
     FROM reservas r
     JOIN vehiculos v ON r.vehiculo_id = v.id
     WHERE r.id = ?`,
    [id]
  );

  return rows[0];
};

const listarReservasPorUsuario = async (usuario_id) => {
  const [rows] = await db.execute(
    `SELECT r.*, v.placa 
     FROM reservas r
     JOIN vehiculos v ON r.vehiculo_id = v.id
     WHERE r.usuario_id = ?`,
    [usuario_id]
  );

  return rows;
};

const actualizarReserva = async (id, fecha_reserva) => {
  const [result] = await db.execute(
    `UPDATE reservas 
     SET fecha_reserva = ?
     WHERE id = ? AND estado = 'ACTIVA'`,
    [fecha_reserva, id]
  );

  return result;
};

const cancelarReserva = async (id) => {
  const [result] = await db.execute(
    `UPDATE reservas 
     SET estado = 'CANCELADA'
     WHERE id = ? AND estado = 'ACTIVA'`,
    [id]
  );

  return result;
};

module.exports = {
  crearReserva,
  obtenerReservaPorId,
  listarReservasPorUsuario,
  actualizarReserva,
  cancelarReserva
};
