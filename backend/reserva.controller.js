const reservaService = require('./reserva.service');

const reservaController = {
  crear(req, res) {
    try {
      const reserva = reservaService.crearReserva(req.body);
      res.status(201).json(reserva);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
  listar(req, res) {
    try {
      res.status(200).json(reservaService.obtenerReservas());
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = reservaController;

