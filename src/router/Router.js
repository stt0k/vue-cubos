import { createWebHistory, createRouter } from "vue-router";
import Home from "../components/home.vue";
import Login from "../components/Login.vue";
import Marcas from "../components/marcas.vue"
import Perfil from "../components/perfil.vue"
import Miscubos from "../components/miscubos.vue";
import Comprarcubos from "../components/comprarcubos.vue";

const myRoutes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/login",
    name: "login",
    component: Login,
  },
  {
    path: "/marcas/:name",
    name: "marcas",
    component: Marcas,
  },
  {
    path: "/perfil",
    name: "perfil",
    component: Perfil,
  },
  {
    path: "/mis-cubos",
    name: "cubos",
    component: Miscubos,
  },
  {
    path: "/comprar-cubos",
    name: "cuboscompra",
    component: Comprarcubos,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: myRoutes,
});

export default router;
