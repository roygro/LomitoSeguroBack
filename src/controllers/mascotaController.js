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

            const ownerIdNum = parseInt(ownerId);
            if (isNaN(ownerIdNum)) {
                return res.status(400).json({
                    error: 'ownerId debe ser un número válido'
                });
            }

            const mascotas = await Mascota.findByOwner(ownerIdNum);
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

            if (!id || isNaN(parseInt(id))) {
                return res.status(400).json({
                    error: 'ID inválido'
                });
            }

            const mascota = await Mascota.findById(parseInt(id));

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

    // Obtener mascotas perdidas para el mural (públicas)
    async getMascotasPerdidasMural(req, res) {
        try {
            const mascotas = await Mascota.findByEstado('PERDIDA');
            console.log(`📊 Mascotas perdidas en el mural: ${mascotas.length}`);
            res.json(mascotas);
        } catch (error) {
            console.error('Error obteniendo mascotas perdidas:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Crear mascota (para dueños registrados)
    async createMascota(req, res) {
        try {
            const data = req.body;

            if (!data.nombre || !data.especie || !data.owner_id) {
                return res.status(400).json({
                    error: 'Nombre, especie y owner_id son requeridos'
                });
            }

            const ownerIdNum = parseInt(data.owner_id);
            if (isNaN(ownerIdNum)) {
                return res.status(400).json({
                    error: 'owner_id debe ser un número válido'
                });
            }

            data.owner_id = ownerIdNum;

            const newMascota = await Mascota.create(data);
            res.status(201).json(newMascota);

        } catch (error) {
            console.error('Error creando mascota:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Crear mascota perdida para el mural (pública)
    async createMascotaPerdidaMural(req, res) {
        try {
            const { nombre, especie, raza, color, telefono } = req.body;

            if (!nombre) {
                return res.status(400).json({
                    error: 'Nombre es requerido'
                });
            }

            console.log(`➕ Creando mascota perdida en el mural: ${nombre}`);

            const data = {
                nombre: nombre,
                especie: especie || 'PERRO',
                raza: raza || '',
                color: color || '',
                estado: 'PERDIDA',
                owner_id: 0, // Público
                activa: true
            };

            const newMascota = await Mascota.create(data);
            
            res.status(201).json({
                success: true,
                message: `Mascota ${nombre} reportada como perdida en el mural`,
                data: newMascota
            });

        } catch (error) {
            console.error('Error creando mascota perdida:', error);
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

            if (!id || isNaN(parseInt(id))) {
                return res.status(400).json({
                    error: 'ID inválido'
                });
            }

            const updatedMascota = await Mascota.update(parseInt(id), data);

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

    // ✅ NUEVO: Actualizar estado de la mascota (PERDIDA / EN_CASA)
    async updateEstado(req, res) {
        try {
            const id = req.params.id;
            const { estado } = req.body;

            if (!id || isNaN(parseInt(id))) {
                return res.status(400).json({
                    error: 'ID inválido'
                });
            }

            // Validar estado
            const estadosValidos = ['EN_CASA', 'PERDIDA', 'ENCONTRADA'];
            if (!estado || !estadosValidos.includes(estado)) {
                return res.status(400).json({
                    error: `Estado inválido. Debe ser uno de: ${estadosValidos.join(', ')}`
                });
            }

            console.log(`🔄 Actualizando estado de mascota ${id} a: ${estado}`);

            const updatedMascota = await Mascota.update(parseInt(id), { estado });

            if (!updatedMascota) {
                return res.status(404).json({
                    error: 'Mascota no encontrada'
                });
            }

            console.log(`✅ Mascota ${id} actualizada a estado: ${estado}`);

            res.json({
                success: true,
                message: `Estado actualizado a ${estado}`,
                data: updatedMascota
            });

        } catch (error) {
            console.error('Error actualizando estado:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    },

    // Eliminar mascota
    async deleteMascota(req, res) {
        try {
            const id = req.params.id;

            if (!id || isNaN(parseInt(id))) {
                return res.status(400).json({
                    error: 'ID inválido'
                });
            }

            const deleted = await Mascota.delete(parseInt(id));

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

            if (!id || isNaN(parseInt(id))) {
                return res.status(400).json({
                    error: 'ID inválido'
                });
            }

            if (!lat || !lng) {
                return res.status(400).json({
                    error: 'lat y lng son requeridos'
                });
            }

            const updated = await Mascota.updateUbicacion(parseInt(id), lat, lng);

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

            if (!id || isNaN(parseInt(id))) {
                return res.status(400).json({
                    error: 'ID inválido'
                });
            }

            const reportes = await ReporteVista.findByMascota(parseInt(id));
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

            if (!id || isNaN(parseInt(id))) {
                return res.status(400).json({
                    error: 'ID inválido'
                });
            }

            const reporte = await ReporteVista.findLastByMascota(parseInt(id));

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