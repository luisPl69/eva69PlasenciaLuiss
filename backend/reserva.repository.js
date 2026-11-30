const db = require('./db');

const reservaRepository = {
  create: (reserva) => {
    const stmt = db.prepare(`
      INSERT INTO reservas (codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion)
      VALUES (@codigo, @huesped, @alojamiento, @noches, @tarifa_noche, @total, @codigo_confirmacion)
    `);
    return stmt.run(reserva);
  },
  findAll: () => {
    const stmt = db.prepare('SELECT * FROM reservas');
    return stmt.all();
  },
  findByCodigo: (codigo) => {
    const stmt = db.prepare('SELECT * FROM reservas WHERE codigo = ?');
    return stmt.get(codigo);
  }
};

module.exports = reservaRepository;
