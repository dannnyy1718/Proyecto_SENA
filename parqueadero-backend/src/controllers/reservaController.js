const reservaModel = require('../models/reservaModel');

const crearReserva = async (req, res) => {
  try {
    const { vehiculo_id, fecha_reserva } = req.body;
    const usuario_id = req.usuario.id;

    if (!vehiculo_id || !fecha_reserva) {
      return res.status(400).json({
        message: "vehiculo_id y fecha_reserva son obligatorios"
      });
    }

    const result = await reservaModel.crearReserva(
      usuario_id,
      vehiculo_id,
      fecha_reserva
    );

    res.status(201).json({
      message: "Reserva creada correctamente",
      id: result.insertId
    });

  } catch (error) {
    console.log("🔥 ERROR REAL:", error);
    res.status(500).json({ message: "Error en el servidor" });
  }
};

const obtenerReserva = async (req, res) => {
  try {
    const { id } = req.params;

    const reserva = await reservaModel.obtenerReservaPorId(id);

    if (!reserva) {
      return res.status(404).json({
        message: "Reserva no encontrada"
      });
    }

    res.json(reserva);

  } catch (error) {
    res.status(500).json({ message: "Error en el servidor" });
  }
};

const listarReservas = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;

    const reservas = await reservaModel.listarReservasPorUsuario(usuario_id);

    res.json(reservas);

  } catch (error) {
    res.status(500).json({ message: "Error en el servidor" });
  }
};

const actualizarReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha_reserva } = req.body;

    const result = await reservaModel.actualizarReserva(id, fecha_reserva);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Reserva no encontrada o ya cancelada"
      });
    }

    res.json({
      message: "Reserva actualizada correctamente"
    });

  } catch (error) {
    res.status(500).json({ message: "Error en el servidor" });
  }
};

const cancelarReserva = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await reservaModel.cancelarReserva(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Reserva no encontrada o ya cancelada"
      });
    }

    res.json({
      message: "Reserva cancelada correctamente"
    });

  } catch (error) {
    res.status(500).json({ message: "Error en el servidor" });
  }
};

module.exports = {
  crearReserva,
  obtenerReserva,
  listarReservas,
  actualizarReserva,
  cancelarReserva
};
