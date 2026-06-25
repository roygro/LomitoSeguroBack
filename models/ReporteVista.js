const { pool } = require('../config/database');

class ReporteVista {
    // Crear reporte
    static async create(data) {
        const { mascota_id, reportado_por_id, latitud, longitud, direccion } = data;
        const result = await pool.query(
            `INSERT INTO reportes_vista 
             (mascota_id, reportado_por_id, latitud, longitud, direccion)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [mascota_id, reportado_por_id, latitud, longitud, direccion]
        );
        return result.rows[0];
    }

    // Obtener reportes por mascota
    static async findByMascota(mascotaId) {
        const result = await pool.query(
            `SELECT r.*, u.nombre as reportado_por_nombre 
             FROM reportes_vista r
             LEFT JOIN usuarios u ON r.reportado_por_id = u.id
             WHERE r.mascota_id = $1
             ORDER BY r.timestamp DESC`,
            [mascotaId]
        );
        return result.rows;
    }

    // Obtener último reporte de una mascota
    static async findLastByMascota(mascotaId) {
        const result = await pool.query(
            'SELECT * FROM reportes_vista WHERE mascota_id = $1 ORDER BY timestamp DESC LIMIT 1',
            [mascotaId]
        );
        return result.rows[0] || null;
    }

    // Confirmar reporte
    static async confirmar(id) {
        const result = await pool.query(
            'UPDATE reportes_vista SET confirmado = true WHERE id = $1 RETURNING *',
            [id]
        );
        return result.rows[0] || null;
    }
}

module.exports = ReporteVista;