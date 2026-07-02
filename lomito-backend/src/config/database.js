const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    },
    // ✅ Agregar configuraciones para mantener la conexión viva
    max: 20, // máximo de conexiones en el pool
    idleTimeoutMillis: 30000, // tiempo de espera antes de cerrar una conexión inactiva
    connectionTimeoutMillis: 5000, // tiempo máximo de espera para conectar
    keepAlive: true, // mantener la conexión viva
    keepAliveInitialDelayMillis: 10000 // tiempo antes de enviar el primer keepalive
});

// ✅ Manejar errores de conexión
pool.on('error', (err) => {
    console.error('❌ Error inesperado en el pool de conexiones:', err);
    // Intentar reconectar
    setTimeout(() => {
        console.log('🔄 Intentando reconectar a la base de datos...');
    }, 5000);
});

// ✅ Probar conexión al iniciar
const testConnection = async () => {
    try {
        const client = await pool.connect();
        console.log('✅ Conectado a Neon PostgreSQL');
        client.release();
    } catch (err) {
        console.error('❌ Error conectando a Neon:', err.stack);
        // Reintentar después de 5 segundos
        setTimeout(testConnection, 5000);
    }
};

testConnection();

module.exports = { pool };