const Alerta = require('../models/Alerta');

const alertaController = {
    // Obtener alertas por dueño
    async getAlertas(req, res) {
        try {
            const { ownerId } = req.query;

            if (!ownerId) {
                return res.status(400).json({
                    error: 'ownerId es requerido'
                });
            }

            const alertas = await Alerta.findByOwner(ownerId);
            res.json(alertas);

        } catch (error) {
            console.error('Error obteniendo alertas:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Obtener alertas no leídas
    async getAlertasNoLeidas(req, res) {
        try {
            const { ownerId } = req.query;

            if (!ownerId) {
                return res.status(400).json({
                    error: 'ownerId es requerido'
                });
            }

            const alertas = await Alerta.findNoLeidas(ownerId);
            res.json(alertas);

        } catch (error) {
            console.error('Error obteniendo alertas no leídas:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Marcar alerta como leída
    async marcarLeida(req, res) {
        try {
            const id = req.params.id;

            const alerta = await Alerta.marcarLeida(id);

            if (!alerta) {
                return res.status(404).json({
                    error: 'Alerta no encontrada'
                });
            }

            res.json({
                message: 'Alerta marcada como leída',
                alerta
            });

        } catch (error) {
            console.error('Error marcando alerta como leída:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Marcar todas las alertas como leídas
    async marcarTodasLeidas(req, res) {
        try {
            const { ownerId } = req.params;

            const alertas = await Alerta.marcarTodasLeidas(ownerId);

            res.json({
                message: 'Todas las alertas marcadas como leídas',
                count: alertas.length
            });

        } catch (error) {
            console.error('Error marcando todas como leídas:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
};

module.exports = alertaController;