<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { serviceCubos } from "../services/Services.js";

const router = useRouter();
const cubos = ref([]);
const selectedCubo = ref(null)

// Verificar autenticación al montar el componente (Primera verificacion)
onMounted(async () => {
  if (!serviceCubos.isAuthenticated()) {
    cargarCubos()
    router.push("/login");
    return;
  }
});

const cargarCubos = async () => {
  const data = await serviceCubos.getCubos();
  cubos.value = data;
};

const comprarCubo = async () => {
  // Verificar autenticación antes de crear el cubo (Segunda verificacion por si acaso)
  if (!serviceCubos.isAuthenticated()) {
    router.push("/login");
    return;
  }

  await serviceCubos.createCompra(selectedCubo.value);
  router.push("/mis-apuestas");
};
</script>

<template>
  <div class="min-h-screen bg-zinc-900 p-6">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-white mb-4">➕ Comprar Cubo</h1>
      </div>

      <!-- Formulario de crear apuesta -->
      <div class="bg-zinc-800/50 rounded-lg shadow-xl p-8">
        <form @submit.prevent="comprarCubo" class="space-y-6">
          <!-- Resultado -->
          <div>
            <label
              for="resultado"
              class="block text-sm font-medium text-zinc-300 mb-2"
            >
              Resultado
            </label>
            <select
              v-model="selectedCubo"
              id="resultado"
              class="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required
            >
              <option value="">Selecciona el resultado</option>
              <option v-for="cubo in cubos" :key="cubo" :value="cubo.idCubo">{{ cubo.nombre }}</option>
            </select>
          </div>

          <!-- Botones -->
          <div class="flex flex-col sm:flex-row gap-4 pt-6">
            <router-link
              to="/mis-apuestas"
              class="flex-1 bg-zinc-600 hover:bg-zinc-700 text-white px-6 py-3 rounded-lg text-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Cancelar
            </router-link>

            <button
              type="submit"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Crear Apuesta
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
