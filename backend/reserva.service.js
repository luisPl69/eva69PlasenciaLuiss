const reservaRepository = require('./reserva.repository');

const reservaService = {
  crearReserva(data) {
    if (!data.codigo || data.codigo.length < 4 || data.codigo[3] !== '-') {
      throw new Error('El código debe contener un guion en la cuarta posición.');
    }
    if (reservaRepository.findByCodigo(data.codigo)) {
      throw new Error('No se permiten códigos duplicados.');
    }
    if (!Number.isInteger(data.noches) || data.noches <= 0) {
      throw new Error('El número de noches debe ser un entero mayor que cero.');
    }
    if (data.tarifa_noche < 0) {
      throw new Error('La tarifa por noche no puede ser negativa.');
    }

    let base = data.noches * data.tarifa_noche;
    if (data.noches > 7) base *= 0.9;

    const primeraLetra = data.alojamiento.trim().charAt(0).toLowerCase();
    if ('aeiou'.includes(primeraLetra)) base -= 20;

    let total = Math.max(0, base);
    total = Math.round(total * 100) / 100;

    
    const primeros3 = data.codigo.substring(0, 3);
    const longitudHuesped = data.huesped.trim().length;
    const ultimoDigito = (data.noches % 10).toString();
    const codigoConfirmacion = `${primeros3}${longitudHuesped}${ultimoDigito}`;

    const reserva = {
      codigo: data.codigo,
      huesped: data.huesped,
      alojamiento: data.alojamiento,
      noches: data.noches,
      tarifa_noche: data.tarifa_noche,
      total,
      codigo_confirmacion: codigoConfirmacion
    };

    reservaRepository.create(reserva);
    return reserva;
  },

  obtenerReservas() {
    return reservaRepository.findAll();
  }
};

module.exports = reservaService;