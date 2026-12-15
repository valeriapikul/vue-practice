import { createRouter, createWebHistory } from "vue-router";
import CatalogPage from "./pages/CatalogPage.vue";
import ProductPage from "./pages/ProductPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: CatalogPage },
    { path: "/products/:id", component: ProductPage },
  ],
});

export default router;
