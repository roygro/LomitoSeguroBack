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

    // Confirmar reporte, guardando el número de contacto de quien confirma
    // (para que el dueño pueda pedirle más información)
    static async confirmar(id, contacto) {
        const result = await pool.query(
            'UPDATE reportes_vista SET confirmado = true, contacto_confirmacion = $2 WHERE id = $1 RETURNING *',
            [id, contacto]
        );
        return result.rows[0] || null;
    }

    // ✅ Usado por la TV: crea el reporte YA confirmado con el contacto de
    // quien avistó a la mascota, en un solo paso. No depende de que exista
    // un reporte previo (el mural puede mostrar un reporte "simulado" con
    // id falso cuando aún no hay ninguno real, y confirmar contra ese id
    // fallaba en silencio).
    static async crearYConfirmar(data) {
        const { mascota_id, reportado_por_id, latitud, longitud, direccion, contacto } = data;
        const result = await pool.query(
            `INSERT INTO reportes_vista
             (mascota_id, reportado_por_id, latitud, longitud, direccion, confirmado, contacto_confirmacion)
             VALUES ($1, $2, $3, $4, $5, true, $6)
             RETURNING *`,
            [mascota_id, reportado_por_id, latitud, longitud, direccion, contacto]
        );
        return result.rows[0];
    }
}

module.exports = ReporteVista;