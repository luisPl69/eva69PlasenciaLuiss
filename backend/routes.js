const { Router } = require('express');
const router = Router();
const ctrl = require('./reserva.controller');

router.post('/reservas', ctrl.crear);
router.get('/reservas', ctrl.listar);

module.exports = router;