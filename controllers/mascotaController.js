const Mascota = require('../models/Mascota');
const ReporteVista = require('../models/ReporteVista');

const mascotaController = {
    // Obtener mascotas por dueño
    async getMascotas(req, res) {
        try {
            const { ownerId } = req.query;

            if (!ownerId) {
                return res.status(400).json({
                    error: 'ownerId es requerido'
                });
            }

            const mascotas = await Mascota.findByOwner(ownerId);
            res.json(mascotas);

        } catch (error) {
            console.error('Error obteniendo mascotas:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener mascota por ID
    async getMascotaById(req, res) {
        try {
            const id = req.params.id;

            const mascota = await Mascota.findById(id);

            if (!mascota) {
                return res.status(404).json({
                    error: 'Mascota no encontrada'
                });
            }

            res.json(mascota);

        } catch (error) {
            console.error('Error obteniendo mascota:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener mascotas por estado
    async getMascotasByEstado(req, res) {
        try {
            const { estado } = req.query;

            if (!estado) {
                return res.status(400).json({
                    error: 'estado es requerido'
                });
            }

            const mascotas = await Mascota.findByEstado(estado);
            res.json(mascotas);

        } catch (error) {
            console.error('Error obteniendo mascotas por estado:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Crear mascota
    async createMascota(req, res) {
        try {
            const data = req.body;

            if (!data.nombre || !data.especie || !data.owner_id) {
                return res.status(400).json({
                    error: 'Nombre, especie y owner_id son requeridos'
                });
            }

            const newMascota = await Mascota.create(data);
            res.status(201).json(newMascota);

        } catch (error) {
            console.error('Error creando mascota:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Actualizar mascota
    async updateMascota(req, res) {
        try {
            const id = req.params.id;
            const data = req.body;

            const updatedMascota = await Mascota.update(id, data);

            if (!updatedMascota) {
                return res.status(404).json({
                    error: 'Mascota no encontrada'
                });
            }

            res.json(updatedMascota);

        } catch (error) {
            console.error('Error actualizando mascota:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Eliminar mascota
    async deleteMascota(req, res) {
        try {
            const id = req.params.id;

            const deleted = await Mascota.delete(id);

            if (!deleted) {
                return res.status(404).json({
                    error: 'Mascota no encontrada'
                });
            }

            res.json({
                message: 'Mascota eliminada exitosamente'
            });

        } catch (error) {
            console.error('Error eliminando mascota:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Actualizar ubicación de mascota
    async updateUbicacion(req, res) {
        try {
            const id = req.params.id;
            const { lat, lng } = req.body;

            if (!lat || !lng) {
                return res.status(400).json({
                    error: 'lat y lng son requeridos'
                });
            }

            const updated = await Mascota.updateUbicacion(id, lat, lng);

            if (!updated) {
                return res.status(404).json({
                    error: 'Mascota no encontrada'
                });
            }

            res.json(updated);

        } catch (error) {
            console.error('Error actualizando ubicación:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener reportes de una mascota
    async getReportes(req, res) {
        try {
            const id = req.params.id;

            const reportes = await ReporteVista.findByMascota(id);
            res.json(reportes);

        } catch (error) {
            console.error('Error obteniendo reportes:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener último reporte de una mascota
    async getLastReporte(req, res) {
        try {
            const id = req.params.id;

            const reporte = await ReporteVista.findLastByMascota(id);

            if (!reporte) {
                return res.status(404).json({
                    error: 'No hay reportes para esta mascota'
                });
            }

            res.json(reporte);

        } catch (error) {
            console.error('Error obteniendo último reporte:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
};

module.exports = mascotaController;