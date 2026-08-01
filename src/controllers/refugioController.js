const Refugio = require('../models/Refugio');

const refugioController = {
    // Obtener todos los refugios
    async getRefugios(req, res) {
        try {
            const refugios = await Refugio.findAll();
            if (refugios.length === 0) {
                // Simular un refugio si no hay ninguno
                return res.json([{
                    id: 999,
                    nombre: 'Refugio Esperanza (Simulado)',
                    direccion: 'Calle Falsa 123',
                    telefono: '555-1234',
                    horarios: 'Lunes a Domingo 9am - 6pm',
                    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                    logo_url: '',
                    latitud: 21.1619, // Coordenadas ejemplo (León, Gto)
                    longitud: -101.671
                }]);
            }
            res.json(refugios);
        } catch (error) {
            console.error('Error obteniendo refugios:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener refugio por ID
    async getRefugioById(req, res) {
        try {
            const id = req.params.id;
            const refugio = await Refugio.findById(id);
            if (!refugio) {
                return res.status(404).json({
                    error: 'Refugio no encontrado'
                });
            }
            res.json(refugio);
        } catch (error) {
            console.error('Error obteniendo refugio:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Crear refugio
    async createRefugio(req, res) {
        try {
            const data = req.body;
            if (!data.nombre) {
                return res.status(400).json({
                    error: 'Nombre es requerido'
                });
            }
            const newRefugio = await Refugio.create(data);
            res.status(201).json(newRefugio);
        } catch (error) {
            console.error('Error creando refugio:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Actualizar refugio
    async updateRefugio(req, res) {
        try {
            const id = req.params.id;
            const data = req.body;
            const updatedRefugio = await Refugio.update(id, data);
            if (!updatedRefugio) {
                return res.status(404).json({
                    error: 'Refugio no encontrado'
                });
            }
            res.json(updatedRefugio);
        } catch (error) {
            console.error('Error actualizando refugio:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Eliminar refugio
    async deleteRefugio(req, res) {
        try {
            const id = req.params.id;
            const deleted = await Refugio.delete(id);
            if (!deleted) {
                return res.status(404).json({
                    error: 'Refugio no encontrado'
                });
            }
            res.json({
                message: 'Refugio eliminado exitosamente'
            });
        } catch (error) {
            console.error('Error eliminando refugio:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
};

module.exports = refugioController;