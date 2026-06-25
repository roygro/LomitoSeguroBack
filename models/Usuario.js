const { pool } = require('../config/database');

class Usuario {
    // Buscar por credenciales (login)
    static async findByCredentials(correo, contrasena) {
        const result = await pool.query(
            'SELECT * FROM usuarios WHERE correo = $1 AND contrasena = $2',
            [correo, contrasena]
        );
        return result.rows[0] || null;
    }

    // Buscar por correo
    static async findByEmail(correo) {
        const result = await pool.query(
            'SELECT * FROM usuarios WHERE correo = $1',
            [correo]
        );
        return result.rows[0] || null;
    }

    // Buscar por ID
    static async findById(id) {
        const result = await pool.query(
            'SELECT id, nombre, correo, telefono, avatar_url, tema_oscuro, notificaciones_push FROM usuarios WHERE id = $1',
            [id]
        );
        return result.rows[0] || null;
    }

    // Crear nuevo usuario
    static async create(nombre, correo, telefono, contrasena) {
        const result = await pool.query(
            `INSERT INTO usuarios (nombre, correo, telefono, contrasena) 
             VALUES ($1, $2, $3, $4) 
             RETURNING id, nombre, correo, telefono, avatar_url`,
            [nombre, correo, telefono, contrasena]
        );
        return result.rows[0];
    }

    // Actualizar usuario
    static async update(id, data) {
        const { nombre, telefono, avatar_url, tema_oscuro, notificaciones_push } = data;
        const result = await pool.query(
            `UPDATE usuarios SET 
                nombre = COALESCE($1, nombre),
                telefono = COALESCE($2, telefono),
                avatar_url = COALESCE($3, avatar_url),
                tema_oscuro = COALESCE($4, tema_oscuro),
                notificaciones_push = COALESCE($5, notificaciones_push)
             WHERE id = $6
             RETURNING id, nombre, correo, telefono, avatar_url, tema_oscuro, notificaciones_push`,
            [nombre, telefono, avatar_url, tema_oscuro, notificaciones_push, id]
        );
        return result.rows[0] || null;
    }

    // Eliminar usuario
    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM usuarios WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0] || null;
    }
}

module.exports = Usuario;