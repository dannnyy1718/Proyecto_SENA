const db = require('../config/db');


// =============================
// CREAR USUARIO
// =============================
const crearUsuario = async (nombre, email, password) => {
  const [result] = await db.execute(
    `INSERT INTO usuarios (nombre, email, password)
     VALUES (?, ?, ?)`,
    [nombre, email, password]
  );

  return result;
};



// =============================
// BUSCAR POR EMAIL
// =============================
const buscarPorEmail = async (email) => {
  const [rows] = await db.execute(
    `SELECT * FROM usuarios WHERE email = ?`,
    [email]
  );

  return rows[0]; // Retorna el usuario o undefined
};



// =============================
// BUSCAR POR ID
// =============================
const buscarPorId = async (id) => {
  const [rows] = await db.execute(
    `SELECT id, nombre, email, created_at
     FROM usuarios
     WHERE id = ?`,
    [id]
  );

  return rows[0];
};



// =============================
// ELIMINAR USUARIO
// =============================
const eliminarUsuario = async (id) => {
  const [result] = await db.execute(
    `DELETE FROM usuarios WHERE id = ?`,
    [id]
  );

  return result;
};



module.exports = {
  crearUsuario,
  buscarPorEmail,
  buscarPorId,
  eliminarUsuario
};
