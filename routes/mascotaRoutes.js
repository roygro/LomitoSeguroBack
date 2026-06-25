const express = require('express');
const router = express.Router();
const mascotaController = require('../controllers/mascotaController');

router.get('/', mascotaController.getMascotas);
router.get('/estado', mascotaController.getMascotasByEstado);
router.get('/:id', mascotaController.getMascotaById);
router.post('/', mascotaController.createMascota);
router.put('/:id', mascotaController.updateMascota);
router.delete('/:id', mascotaController.deleteMascota);
router.put('/:id/ubicacion', mascotaController.updateUbicacion);
router.get('/:id/reportes', mascotaController.getReportes);
router.get('/:id/ultimo-reporte', mascotaController.getLastReporte);

module.exports = router;