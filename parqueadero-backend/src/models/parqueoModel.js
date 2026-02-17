const db = require('../config/db');


/*
====================================================
=               REGISTRAR ENTRADA                 =
====================================================
*/

const registrarEntrada = async (vehiculo_id) => {

  // 🔎 Verificar si ya tiene parqueo activo
  const [activo] = await db.execute(
    `SELECT id 
     FROM parqueos 
     WHERE vehiculo_id = ? AND estado = 'ACTIVO'`,
    [vehiculo_id]
  );

  if (activo.length > 0) {
    throw new Error("El vehículo ya tiene un parqueo activo");
  }

  // Registrar entrada
  const [result] = await db.execute(
    `INSERT INTO parqueos (vehiculo_id, hora_entrada, estado)
     VALUES (?, NOW(), 'ACTIVO')`,
    [vehiculo_id]
  );

  return result;
};



/*
====================================================
=               REGISTRAR SALIDA                  =
====================================================
*/

const registrarSalida = async (id) => {

  // Buscar parqueo activo
  const [rows] = await db.execute(
    `SELECT hora_entrada 
     FROM parqueos 
     WHERE id = ? AND estado = 'ACTIVO'`,
    [id]
  );

  if (rows.length === 0) {
    return { affectedRows: 0 };
  }

  const horaEntrada = new Date(rows[0].hora_entrada);
  const horaSalida = new Date();

  // Calcular diferencia en minutos
  const diffMs = horaSalida - horaEntrada;
  const minutos = Math.ceil(diffMs / 60000);

  const tarifaPorMinuto = 100; // 💰 puedes cambiar valor
  const total = minutos * tarifaPorMinuto;

  // Actualizar salida
  const [result] = await db.execute(
    `UPDATE parqueos 
     SET hora_salida = NOW(),
         tiempo_minutos = ?,
         total = ?,
         estado = 'FINALIZADO'
     WHERE id = ?`,
    [minutos, total, id]
  );

  return result;
};



/*
====================================================
=               OBTENER DETALLE                   =
====================================================
*/

const obtenerDetalle = async (id) => {

  const [rows] = await db.execute(
    `SELECT p.*, v.placa, v.marca, v.modelo
     FROM parqueos p
     INNER JOIN vehiculos v ON p.vehiculo_id = v.id
     WHERE p.id = ?`,
    [id]
  );

  return rows[0];
};



/*
====================================================
=               LISTAR ACTIVOS                    =
====================================================
*/

const listarActivos = async () => {

  const [rows] = await db.execute(
    `SELECT p.id, v.placa, p.hora_entrada
     FROM parqueos p
     INNER JOIN vehiculos v ON p.vehiculo_id = v.id
     WHERE p.estado = 'ACTIVO'
     ORDER BY p.hora_entrada DESC`
  );

  return rows;
};



module.exports = {
  registrarEntrada,
  registrarSalida,
  obtenerDetalle,
  listarActivos
};
