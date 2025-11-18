<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import serviceCubos from "../services/Services.js";

// Composables
const route = useRoute();

// Estado
const marca = ref(null);
const cubos = ref([]);

// Cargar cubos de la marca al montar el componente
onMounted(() => {
  cargarCubosMarca();
});

// Vuelve a cargar los cubos al cambiar la marca de la ruta
watch(
  () => route.params.name,
  (newId, oldId) => {
    if (newId !== oldId) {
      cargarCubosMarca();
    }
  }
);

const cargarCubosMarca = async () => {
  const id = route.params.name;
  const data = await serviceCubos.getCuboByMarca(id);
  cubos.value = data;
};

// Manejar errores de imagen
const handleImageError = (event) => {
  event.target.src =
    "";
};

</script>

<template>
  <div class="min-h-screen bg-zinc-900 p-6">
    <div class="max-w-6xl mx-auto">
      <!-- Botón de regreso -->
      <div class="mb-6">
        <button
          @click="$router.go(-1)"
          class="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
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
          Volver
        </button>
      </div>

        <!-- Cubos de la marca -->
        <div class="bg-zinc-800/50 rounded-lg shadow-xl overflow-hidden">
          <div class="bg-zinc-700/50 px-8 py-4">
            <h2 class="text-2xl font-semibold text-white">
               Cubos de la Marca
            </h2>
          </div>

          <div v-if="cubos.length > 0" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-zinc-700/50">
                <tr>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Imagen
                </th>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Nombre
                </th>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Modelo
                </th>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Marca
                </th>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Color
                </th>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Precio
                </th>
              </tr>
              </thead>
              <tbody class="divide-y divide-zinc-700/50">
                <tr
                v-for="cubo in cubos"
                :key="cubo.idCubo"
                class="hover:bg-zinc-700/30 transition-colors"
              >
                <td class="px-6 py-4">
                  <img
                    :src="cubo.imagen"
                    :alt="cubo.nombre"
                    class="w-12 h-12 rounded-full object-cover border-2 border-zinc-600"
                    @error="handleImageError"
                  />
                </td>
                <td class="px-6 py-4">
                  <div class="text-white font-medium">{{ cubo.nombre }}</div>
                </td>
                <td class="px-6 py-4">
                  <span
                    class="px-3 py-1 text-xs font-semibold rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30"
                  >
                    {{ cubo.modelo }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="text-zinc-300">{{ cubo.marca }}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-zinc-300">{{ cubo.color }}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-zinc-300">€{{ cubo.precio }}.00</div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>

          <!-- Mensaje cuando no hay jugadores -->
          <div v-else class="text-center py-12">
            <div class="text-zinc-400 text-lg">
               No hay cubos disponibles para esta marca
            </div>
          </div>
        </div>
      </div>
  </div>
</template>
