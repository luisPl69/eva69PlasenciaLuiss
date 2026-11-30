let reservas = []

export const database = {
  getAll: () => [...reservas],
  add: (r) => { reservas.push(r) },
  clear: () => { reservas = [] }
}