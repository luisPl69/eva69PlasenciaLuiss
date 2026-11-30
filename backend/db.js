const Database = require('better-sqlite3');
const db = new Database('reservas.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS reservas (
    codigo TEXT PRIMARY KEY,
    huesped TEXT NOT NULL,
    alojamiento TEXT NOT NULL,
    noches INTEGER NOT NULL,
    tarifa_noche REAL NOT NULL,
    total REAL NOT NULL,
    codigo_confirmacion TEXT NOT NULL
  )
`);

module.exports = db;