<script setup>
import { ref, onMounted } from "vue";
import { serviceCubos } from "../services/Services.js";
import { useRouter } from "vue-router";

// Estado del componente
const compras = ref([]);

const router = useRouter();

// Cargar apuestas al montar el componente
onMounted(async () => {
  if (!serviceCubos.isAuthenticated()) {
    router.push("/login");
    return;
  }
  await cargarCompras();
});

const cargarCompras = async () => {
  const data = await serviceCubos.getCompras();
  compras.value = data;
};
</script>
<template>
  <div class="min-h-screen bg-zinc-900 p-6">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-white mb-4">Mis Compras</h1>
        <p class="text-zinc-300 text-lg">Historial de tus Compras</p>
      </div>

      <!-- Tabla de apuestas -->
      <div class="bg-zinc-800/50 rounded-lg shadow-xl overflow-hidden mb-8">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-zinc-700/50">
              <tr>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  ID Pedido
                </th>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Id Cubo
                </th>
                <th
                  class="px-6 py-4 text-left text-sm font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Fecha
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-zinc-700/50">
              <tr
                v-for="compra in compras"
                :key="compra.idPedido"
                class="hover:bg-zinc-700/30 transition-colors"
              >
                <td class="px-6 py-4">
                  <div class="text-white font-medium">
                    #{{ compra.idPedido }}
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-white font-medium">
                    {{ compra.idCubo }}
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-zinc-300">{{ compra.fechaPedido }}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mensaje cuando no hay compras -->
        <div v-if="compras.length === 0" class="text-center py-12">
          <div class="text-zinc-400 text-lg">
            No has realizado compras aún
          </div>
          <div class="text-zinc-500 text-sm mt-2">
            ¡Crea tu primera compra!
          </div>
        </div>
      </div>

      <!-- Botones de acción -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <router-link
          to="/perfil"
          class="bg-zinc-600 hover:bg-zinc-700 text-white px-6 py-3 rounded-lg text-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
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
          Volver al Perfil
        </router-link>

        <router-link
          to="/comprar-cubos"
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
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
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Realizar pedido
        </router-link>
      </div>
    </div>
  </div>
</template>
