const { pool } = require('../config/database');

class Mascota {
    // Obtener mascotas por dueño
    static async findByOwner(ownerId) {
        const result = await pool.query(
            'SELECT * FROM mascotas WHERE owner_id = $1 ORDER BY id',
            [ownerId]
        );
        return result.rows;
    }

    // Obtener mascota por ID
    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM mascotas WHERE id = $1',
            [id]
        );
        return result.rows[0] || null;
    }

    // Obtener mascotas por estado (para mural)
    static async findByEstado(estado) {
        const result = await pool.query(
            'SELECT m.*, u.nombre as dueno_nombre, u.telefono as dueno_telefono FROM mascotas m JOIN usuarios u ON m.owner_id = u.id WHERE m.estado = $1',
            [estado]
        );
        return result.rows;
    }

    // Crear mascota
    static async create(data) {
        const { nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta, owner_id } = data;
        const result = await pool.query(
            `INSERT INTO mascotas 
             (nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta, owner_id)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             RETURNING *`,
            [nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta || 50, owner_id]
        );
        return result.rows[0];
    }

    // Actualizar mascota
    static async update(id, data) {
        const { nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta, estado, activa } = data;
        const result = await pool.query(
            `UPDATE mascotas SET 
                nombre = COALESCE($1, nombre),
                especie = COALESCE($2, especie),
                raza = COALESCE($3, raza),
                edad = COALESCE($4, edad),
                color = COALESCE($5, color),
                peso = COALESCE($6, peso),
                foto_url = COALESCE($7, foto_url),
                distancia_alerta = COALESCE($8, distancia_alerta),
                estado = COALESCE($9, estado),
                activa = COALESCE($10, activa),
                fecha_actualizacion = CURRENT_TIMESTAMP
             WHERE id = $11
             RETURNING *`,
            [nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta, estado, activa, id]
        );
        return result.rows[0] || null;
    }

    // Actualizar ubicación de mascota
    static async updateUbicacion(id, lat, lng) {
        const result = await pool.query(
            `UPDATE mascotas SET 
                ultima_ubicacion_lat = $1,
                ultima_ubicacion_lng = $2
             WHERE id = $3
             RETURNING *`,
            [lat, lng, id]
        );
        return result.rows[0] || null;
    }

    // Eliminar mascota
    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM mascotas WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0] || null;
    }
}

module.exports = Mascota;