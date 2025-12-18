require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/db');
const apiRoutes = require('./src/routes/api');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json()); // Para leer JSON
app.use(cors());

// Conectar Base de Datos
connectDB();

// Rutas
app.use('/api', apiRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));