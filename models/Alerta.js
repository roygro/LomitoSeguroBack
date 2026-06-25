const { pool } = require('../config/database');

class Alerta {
    // Crear alerta
    static async create(data) {
        const { mascota_id, owner_id, tipo, mensaje, distancia } = data;
        const result = await pool.query(
            `INSERT INTO alertas 
             (mascota_id, owner_id, tipo, mensaje, distancia)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [mascota_id, owner_id, tipo, mensaje, distancia]
        );
        return result.rows[0];
    }

    // Obtener alertas por dueño
    static async findByOwner(ownerId) {
        const result = await pool.query(
            `SELECT a.*, m.nombre as mascota_nombre 
             FROM alertas a
             JOIN mascotas m ON a.mascota_id = m.id
             WHERE a.owner_id = $1
             ORDER BY a.timestamp DESC`,
            [ownerId]
        );
        return result.rows;
    }

    // Obtener alertas no leídas
    static async findNoLeidas(ownerId) {
        const result = await pool.query(
            `SELECT * FROM alertas 
             WHERE owner_id = $1 AND leida = false
             ORDER BY timestamp DESC`,
            [ownerId]
        );
        return result.rows;
    }

    // Marcar alerta como leída
    static async marcarLeida(id) {
        const result = await pool.query(
            'UPDATE alertas SET leida = true WHERE id = $1 RETURNING *',
            [id]
        );
        return result.rows[0] || null;
    }

    // Marcar todas las alertas como leídas
    static async marcarTodasLeidas(ownerId) {
        const result = await pool.query(
            'UPDATE alertas SET leida = true WHERE owner_id = $1 AND leida = false RETURNING *',
            [ownerId]
        );
        return result.rows;
    }
}

module.exports = Alerta;