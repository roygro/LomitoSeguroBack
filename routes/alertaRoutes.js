const express = require('express');
const router = express.Router();
const alertaController = require('../controllers/alertaController');

router.get('/', alertaController.getAlertas);
router.get('/no-leidas', alertaController.getAlertasNoLeidas);
router.put('/:id/leida', alertaController.marcarLeida);
router.put('/leidas/:ownerId', alertaController.marcarTodasLeidas);

module.exports = router;