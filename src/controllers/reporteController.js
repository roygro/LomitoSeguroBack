const ReporteVista = require('../models/ReporteVista');
const Mascota = require('../models/Mascota');
const Alerta = require('../models/Alerta');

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
            if (reportes.length === 0) {
                // Simulación si no hay reportes
                return res.json([{
                    id: 999,
                    mascota_id: mascotaId,
                    reportado_por_id: 1,
                    latitud: 21.1619,
                    longitud: -101.671,
                    direccion: 'Av. Paseo de los Insurgentes (Simulado)',
                    timestamp: new Date().toISOString(),
                    confirmado: false,
                    reportado_por_nombre: 'Usuario Simulado'
                }]);
            }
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
            const contacto = (req.body?.contacto || '').trim();

            if (!contacto) {
                return res.status(400).json({
                    error: 'El número de contacto es requerido para confirmar el avistamiento'
                });
            }

            const confirmado = await ReporteVista.confirmar(id, contacto);

            if (!confirmado) {
                return res.status(404).json({
                    error: 'Reporte no encontrado'
                });
            }

            await reporteController._crearAlertaAvistamiento(confirmado, contacto);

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
    },

    // ✅ Usado por la TV: reporta y confirma el avistamiento en un solo paso,
    // pidiendo el contacto de quien lo vio. No depende de que exista un
    // reporte previo para esa mascota.
    async reportarDesdeTv(req, res) {
        try {
            const mascotaId = req.body?.mascota_id;
            const contacto = (req.body?.contacto || '').trim();

            if (!mascotaId || !contacto) {
                return res.status(400).json({
                    error: 'mascota_id y contacto son requeridos'
                });
            }

            const mascota = await Mascota.findById(mascotaId);
            if (!mascota) {
                return res.status(404).json({
                    error: 'Mascota no encontrada'
                });
            }

            const reporte = await ReporteVista.crearYConfirmar({
                mascota_id: mascotaId,
                reportado_por_id: null,
                latitud: mascota.ultima_ubicacion_lat || 0,
                longitud: mascota.ultima_ubicacion_lng || 0,
                direccion: req.body?.direccion || 'Reportado desde la TV',
                contacto
            });

            await reporteController._crearAlertaAvistamiento(reporte, contacto, mascota);

            res.status(201).json({
                message: 'Avistamiento reportado exitosamente',
                reporte
            });

        } catch (error) {
            console.error('Error reportando avistamiento desde TV:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Notificar al dueño: crea una alerta (tabla "alertas") que el móvil
    // recoge en la pantalla de Notificaciones y usa para disparar la
    // notificación en el móvil y reenviarla al watch.
    async _crearAlertaAvistamiento(reporte, contacto, mascotaYaCargada) {
        try {
            const mascota = mascotaYaCargada || await Mascota.findById(reporte.mascota_id);
            if (mascota && mascota.owner_id) {
                await Alerta.create({
                    mascota_id: reporte.mascota_id,
                    owner_id: mascota.owner_id,
                    tipo: 'AVISTAMIENTO',
                    mensaje: `Alguien confirmó haber visto a ${mascota.nombre} en ${reporte.direccion || 'la última ubicación reportada'}. Puedes contactar al ${contacto} para más información.`,
                    distancia: null
                });
            }
        } catch (alertaError) {
            console.error('Error creando alerta de avistamiento:', alertaError);
            // No tronamos la confirmación/reporte por esto
        }
    }
};

module.exports = reporteController;