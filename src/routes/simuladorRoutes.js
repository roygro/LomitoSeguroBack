const express = require('express');
const router = express.Router();

// Estado del simulador en memoria
let estadoSimulador = {
    distancia: 0,
    umbral: 50,
    mascotaId: '1',
    ownerId: 1,
    timestamp: new Date().toISOString()
};

// GET - Obtener estado actual
router.get('/estado', (req, res) => {
    res.json({
        ...estadoSimulador,
        timestamp: new Date().toISOString()
    });
});

// POST - Actualizar distancia
router.post('/distancia', (req, res) => {
    const { distancia, umbral, mascotaId, ownerId } = req.body;
    
    // ✅ Validar datos
    if (distancia === undefined) {
        return res.status(400).json({ 
            error: 'Falta el campo "distancia"' 
        });
    }
    
    // ✅ Validar ownerId
    const ownerIdNum = parseInt(ownerId);
    if (ownerId && isNaN(ownerIdNum)) {
        return res.status(400).json({ 
            error: 'ownerId debe ser un número válido' 
        });
    }
    
    // Actualizar estado
    estadoSimulador.distancia = distancia;
    if (umbral) estadoSimulador.umbral = umbral;
    if (mascotaId) estadoSimulador.mascotaId = mascotaId;
    if (ownerId) estadoSimulador.ownerId = ownerIdNum;
    estadoSimulador.timestamp = new Date().toISOString();
    
    console.log(`📥 Distancia actualizada: ${distancia}m (umbral: ${estadoSimulador.umbral}m, ownerId: ${estadoSimulador.ownerId})`);
    
    res.json({
        success: true,
        message: `Distancia ${distancia}m guardada`,
        data: estadoSimulador
    });
});

// POST - Resetear simulador
router.post('/reset', (req, res) => {
    estadoSimulador = {
        distancia: 0,
        umbral: 50,
        mascotaId: '1',
        ownerId: 1,
        timestamp: new Date().toISOString()
    };
    res.json({ success: true, message: 'Simulador reiniciado' });
});

// GET - Obtener distancia para una mascota específica
router.get('/mascota/:mascotaId', (req, res) => {
    const { mascotaId } = req.params;
    res.json({
        ...estadoSimulador,
        mascotaId: mascotaId,
        timestamp: new Date().toISOString()
    });
});

module.exports = router;