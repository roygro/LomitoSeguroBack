const { pool } = require('../config/database');

class Mascota {
    // Obtener mascotas por dueño
    static async findByOwner(ownerId) {
        const id = parseInt(ownerId);
        if (isNaN(id)) {
            throw new Error('ownerId debe ser un número');
        }

        const result = await pool.query(
            'SELECT * FROM mascotas WHERE owner_id = $1 AND activa = true ORDER BY id',
            [id]
        );
        return result.rows;
    }

    // Obtener mascota por ID
    static async findById(id) {
        const idNum = parseInt(id);
        if (isNaN(idNum)) {
            throw new Error('ID debe ser un número');
        }

        const result = await pool.query(
            'SELECT * FROM mascotas WHERE id = $1',
            [idNum]
        );
        return result.rows[0] || null;
    }

    // Obtener mascotas por estado (para mural)
    // ✅ Fix 2: LEFT JOIN para incluir mascotas públicas (owner_id = 0)
    static async findByEstado(estado) {
        const result = await pool.query(
            `SELECT m.*,
                    COALESCE(u.nombre, 'Anónimo') as dueno_nombre,
                    COALESCE(u.telefono, '') as dueno_telefono
             FROM mascotas m
             LEFT JOIN usuarios u ON m.owner_id = u.id
             WHERE m.estado = $1 AND m.activa = true
             ORDER BY m.fecha_registro DESC`,
            [estado]
        );
        return result.rows;
    }

    // Crear mascota
    // ✅ Fix 1: Se agrega 'estado' al INSERT para que se guarde correctamente
    static async create(data) {
        const { nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta, owner_id, estado } = data;

        let ownerIdNum = parseInt(owner_id);
        if (isNaN(ownerIdNum) || ownerIdNum < 0) {
            ownerIdNum = 0;
        }

        const result = await pool.query(
            `INSERT INTO mascotas
             (nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta, owner_id, estado)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
             RETURNING *`,
            [nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta || 50, ownerIdNum, estado || 'EN_CASA']
        );
        return result.rows[0];
    }

    // Actualizar mascota
    static async update(id, data) {
        const idNum = parseInt(id);
        if (isNaN(idNum)) {
            throw new Error('ID debe ser un número');
        }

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
            [nombre, especie, raza, edad, color, peso, foto_url, distancia_alerta, estado, activa, idNum]
        );
        return result.rows[0] || null;
    }

    // Actualizar ubicación de mascota
    static async updateUbicacion(id, lat, lng) {
        const idNum = parseInt(id);
        if (isNaN(idNum)) {
            throw new Error('ID debe ser un número');
        }

        const result = await pool.query(
            `UPDATE mascotas SET
                ultima_ubicacion_lat = $1,
                ultima_ubicacion_lng = $2
             WHERE id = $3
             RETURNING *`,
            [lat, lng, idNum]
        );
        return result.rows[0] || null;
    }

    // Eliminar mascota (hard delete)
    static async delete(id) {
        const idNum = parseInt(id);
        if (isNaN(idNum)) {
            throw new Error('ID debe ser un número');
        }

        const result = await pool.query(
            'DELETE FROM mascotas WHERE id = $1 RETURNING id',
            [idNum]
        );
        return result.rows[0] || null;
    }
}

module.exports = Mascota;