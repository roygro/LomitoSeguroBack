const express = require('express');
const cors = require('cors');
const path = require('path');  // ✅ AÑADE ESTA LÍNEA
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// ✅ SERVIR ARCHIVOS ESTÁTICOS - DEBE ESTAR ANTES DE LAS RUTAS
app.use('/public', express.static(path.join(__dirname, '../public')));

// ============ MIDDLEWARE ============
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// ============ RUTAS ============
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/mascotas', require('./routes/mascotaRoutes'));
app.use('/api/reportes', require('./routes/reporteRoutes'));
app.use('/api/alertas', require('./routes/alertaRoutes'));
app.use('/api/refugios', require('./routes/refugioRoutes'));
const simuladorRoutes = require('./routes/simuladorRoutes');
app.use('/api/simulador', simuladorRoutes);
app.use('/api/upload', require('./routes/uploadRoutes'));

// ============ HEALTH CHECK ============
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: '🚀 Lomito Seguro API',
        timestamp: new Date().toISOString()
    });
});

// ============ INICIAR SERVIDOR ============
app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
    console.log(`📊 Health: http://localhost:${port}/api/health`);
    console.log(`✅ Listo para recibir peticiones`);
});