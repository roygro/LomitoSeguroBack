const express = require('express');
const router = express.Router();
const refugioController = require('../controllers/refugioController');

router.get('/', refugioController.getRefugios);
router.get('/:id', refugioController.getRefugioById);
router.post('/', refugioController.createRefugio);
router.put('/:id', refugioController.updateRefugio);
router.delete('/:id', refugioController.deleteRefugio);

module.exports = router;