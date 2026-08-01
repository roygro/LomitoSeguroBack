const express = require('express');
const cors = require('cors');
require('dotenv').config();


app.use('/public', express.static(path.join(__dirname, '../public')));

const app = express();
const port = process.env.PORT || 3000;

// ============ MIDDLEWARE ============
app.use(cors());
app.use(express.json());

// ============ RUTAS ============
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/mascotas', require('./routes/mascotaRoutes'));
app.use('/api/reportes', require('./routes/reporteRoutes'));
app.use('/api/alertas', require('./routes/alertaRoutes'));
app.use('/api/refugios', require('./routes/refugioRoutes'));

// ============ HEALTH CHECK ============
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: '🚀 Lomito Seguro API',
        timestamp: new Date().toISOString()
    });
});

// ============ INICIAR SERVIDOR ============
// 🔥 CAMBIO IMPORTANTE: Escuchar en todas las interfaces (0.0.0.0)
app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
    console.log(`📊 Health: http://localhost:${port}/api/health`);
    console.log(`🌐 Accesible desde cualquier dispositivo en la red`);
    console.log(`✅ Listo para recibir peticiones`);
});