import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Reserva {
  codigo: string
  huesped: string
  alojamiento: string
  noches: number
  tarifa_noche: number
  total: number
  codigo_confirmacion: string
}

export const useReservasStore = defineStore('reservas', () => {
  const reservas = ref<Reserva[]>([])
  const error = ref<string>('')
  const cargando = ref<boolean>(false)

  const API = 'http://localhost:3000/api/reservas'

  async function cargarReservas() {
    cargando.value = true
    error.value = ''
    try {
      const res = await fetch(API)
      if (!res.ok) throw new Error('Error al consultar reservas')
      reservas.value = await res.json()
    } catch (e: any) {
      error.value = e.message
    } finally {
      cargando.value = false
    }
  }

  async function crearReserva(data: Omit<Reserva, 'total' | 'codigo_confirmacion'>) {
    cargando.value = true
    error.value = ''
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Error al registrar')
      reservas.value.push(json)
      return json
    } catch (e: any) {
      error.value = e.message
      throw e
    } finally {
      cargando.value = false
    }
  }

  return { reservas, error, cargando, cargarReservas, crearReserva }
})