const Usuario = require('../models/Usuario');

const authController = {
    // Login
    async login(req, res) {
        try {
            const { correo, contrasena } = req.body;

            if (!correo || !contrasena) {
                return res.status(400).json({
                    error: 'Correo y contraseña son requeridos'
                });
            }

            const usuario = await Usuario.findByCredentials(correo, contrasena);

            if (!usuario) {
                return res.status(401).json({
                    error: 'Credenciales inválidas'
                });
            }

            delete usuario.contrasena;
            res.json(usuario);

        } catch (error) {
            console.error('Error en login:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Registro
    async register(req, res) {
        try {
            const { nombre, correo, telefono, contrasena } = req.body;

            if (!nombre || !correo || !contrasena) {
                return res.status(400).json({
                    error: 'Nombre, correo y contraseña son requeridos'
                });
            }

            const existingUser = await Usuario.findByEmail(correo);
            if (existingUser) {
                return res.status(409).json({
                    error: 'El correo ya está registrado'
                });
            }

            const newUser = await Usuario.create(nombre, correo, telefono, contrasena);
            res.status(201).json(newUser);

        } catch (error) {
            console.error('Error en registro:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener perfil
    async getProfile(req, res) {
        try {
            const userId = req.params.id;
            const usuario = await Usuario.findById(userId);

            if (!usuario) {
                return res.status(404).json({
                    error: 'Usuario no encontrado'
                });
            }

            res.json(usuario);

        } catch (error) {
            console.error('Error obteniendo perfil:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Actualizar perfil
    async updateProfile(req, res) {
        try {
            const userId = req.params.id;
            const data = req.body;

            const updatedUser = await Usuario.update(userId, data);

            if (!updatedUser) {
                return res.status(404).json({
                    error: 'Usuario no encontrado'
                });
            }

            res.json(updatedUser);

        } catch (error) {
            console.error('Error actualizando perfil:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Eliminar cuenta
    async deleteAccount(req, res) {
        try {
            const userId = req.params.id;

            const deleted = await Usuario.delete(userId);

            if (!deleted) {
                return res.status(404).json({
                    error: 'Usuario no encontrado'
                });
            }

            res.json({
                message: 'Cuenta eliminada exitosamente'
            });

        } catch (error) {
            console.error('Error eliminando cuenta:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
};

module.exports = authController;