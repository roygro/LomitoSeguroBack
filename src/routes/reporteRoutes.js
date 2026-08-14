const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');

router.post('/', reporteController.reportarVista);
router.post('/tv', reporteController.reportarDesdeTv);
router.get('/mascota/:mascotaId', reporteController.getReportesByMascota);
router.put('/:id/confirmar', reporteController.confirmarReporte);

module.exports = router;