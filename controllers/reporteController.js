const ReporteVista = require('../models/ReporteVista');
const Mascota = require('../models/Mascota');

const reporteController = {
    // Reportar vista
    async reportarVista(req, res) {
        try {
            const data = req.body;

            if (!data.mascota_id || !data.latitud || !data.longitud) {
                return res.status(400).json({
                    error: 'mascota_id, latitud y longitud son requeridos'
                });
            }

            const mascota = await Mascota.findById(data.mascota_id);
            if (!mascota) {
                return res.status(404).json({
                    error: 'Mascota no encontrada'
                });
            }

            const reporte = await ReporteVista.create(data);
            await Mascota.updateUbicacion(data.mascota_id, data.latitud, data.longitud);

            res.status(201).json(reporte);

        } catch (error) {
            console.error('Error reportando vista:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener reportes de una mascota
    async getReportesByMascota(req, res) {
        try {
            const mascotaId = req.params.mascotaId;

            const reportes = await ReporteVista.findByMascota(mascotaId);
            res.json(reportes);

        } catch (error) {
            console.error('Error obteniendo reportes:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Confirmar reporte
    async confirmarReporte(req, res) {
        try {
            const id = req.params.id;

            const confirmado = await ReporteVista.confirmar(id);

            if (!confirmado) {
                return res.status(404).json({
                    error: 'Reporte no encontrado'
                });
            }

            res.json({
                message: 'Reporte confirmado exitosamente',
                reporte: confirmado
            });

        } catch (error) {
            console.error('Error confirmando reporte:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
};

module.exports = reporteController;