require('dotenv').config();

const express = require('express');
const cors = require('cors');
const parqueoRoutes = require('./routes/parqueoRoutes');
const reservaRoutes = require('./routes/reservaRoutes');

const app = express(); // ✅ primero se crea la app

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/api/parqueo', parqueoRoutes);
app.use('/api/reservas', reservaRoutes);

// Rutas
const usuarioRoutes = require('./routes/usuarioRoutes');
const vehiculoRoutes = require('./routes/vehiculoRoutes');

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/vehiculos', vehiculoRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send("API funcionando correctamente 🚀");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
