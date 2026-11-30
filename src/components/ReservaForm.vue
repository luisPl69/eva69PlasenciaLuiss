<script setup lang="ts">
import { ref } from 'vue'
import { useReservasStore } from '@/stores/reservas'

const store = useReservasStore()

const codigo = ref('')
const huesped = ref('')
const alojamiento = ref('')
const noches = ref(1)
const tarifa_noche = ref(0)

async function enviar() {
  try {
    await store.crearReserva({
      codigo: codigo.value,
      huesped: huesped.value,
      alojamiento: alojamiento.value,
      noches: noches.value,
      tarifa_noche: tarifa_noche.value
    })
    // Limpiar formulario
    codigo.value = ''
    huesped.value = ''
    alojamiento.value = ''
    noches.value = 1
    tarifa_noche.value = 0
  } catch {
    
  }
}
</script>

<template>
  <form class="reserva-form" @submit.prevent="enviar">
    <h2>Registrar Reserva</h2>

    <label>
      Código (ej. RES-123):
      <input v-model="codigo" required placeholder="RES-001" />
    </label>

    <label>
      Huésped:
      <input v-model="huesped" required placeholder="Nombre completo" />
    </label>

    <label>
      Alojamiento:
      <input v-model="alojamiento" required placeholder="Nombre del alojamiento" />
    </label>

    <label>
      Noches:
      <input type="number" v-model.number="noches" min="1" required />
    </label>

    <label>
      Tarifa por noche (USD):
      <input type="number" v-model.number