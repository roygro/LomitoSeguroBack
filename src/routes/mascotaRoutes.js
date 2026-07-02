const express = require('express');
const router = express.Router();
const mascotaController = require('../controllers/mascotaController');

// ✅ Fix 3: Rutas estáticas PRIMERO, antes de /:id para que Express no las confunda
router.get('/estado', mascotaController.getMascotasByEstado);
router.get('/mural', mascotaController.getMascotasPerdidasMural);
router.post('/mural', mascotaController.createMascotaPerdidaMural);

router.get('/', mascotaController.getMascotas);
router.post('/', mascotaController.createMascota);
router.put('/:id', mascotaController.updateMascota);
router.delete('/:id', mascotaController.deleteMascota);
router.put('/:id/ubicacion', mascotaController.updateUbicacion);
router.get('/:id/reportes', mascotaController.getReportes);
router.get('/:id/ultimo-reporte', mascotaController.getLastReporte);
router.get('/:id', mascotaController.getMascotaById);
router.put('/:id/estado', mascotaController.updateEstado);

module.exports = router;