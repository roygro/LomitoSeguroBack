const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

// Probar conexión
pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Error conectando a Neon:', err.stack);
    } else {
        console.log('✅ Conectado a Neon PostgreSQL');
        release();
    }
});

module.exports = { pool };