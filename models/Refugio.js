const { pool } = require('../config/database');

class Refugio {
    // Obtener todos los refugios
    static async findAll() {
        const result = await pool.query(
            'SELECT * FROM refugios ORDER BY nombre'
        );
        return result.rows;
    }

    // Obtener refugio por ID
    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM refugios WHERE id = $1',
            [id]
        );
        return result.rows[0] || null;
    }

    // Crear refugio
    static async create(data) {
        const { nombre, direccion, telefono, horarios, video_url, logo_url, latitud, longitud } = data;
        const result = await pool.query(
            `INSERT INTO refugios 
             (nombre, direccion, telefono, horarios, video_url, logo_url, latitud, longitud)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
             RETURNING *`,
            [nombre, direccion, telefono, horarios, video_url, logo_url, latitud, longitud]
        );
        return result.rows[0];
    }

    // Actualizar refugio
    static async update(id, data) {
        const { nombre, direccion, telefono, horarios, video_url, logo_url, latitud, longitud } = data;
        const result = await pool.query(
            `UPDATE refugios SET 
                nombre = COALESCE($1, nombre),
                direccion = COALESCE($2, direccion),
                telefono = COALESCE($3, telefono),
                horarios = COALESCE($4, horarios),
                video_url = COALESCE($5, video_url),
                logo_url = COALESCE($6, logo_url),
                latitud = COALESCE($7, latitud),
                longitud = COALESCE($8, longitud)
             WHERE id = $9
             RETURNING *`,
            [nombre, direccion, telefono, horarios, video_url, logo_url, latitud, longitud, id]
        );
        return result.rows[0] || null;
    }

    // Eliminar refugio
    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM refugios WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0] || null;
    }
}

module.exports = Refugio;