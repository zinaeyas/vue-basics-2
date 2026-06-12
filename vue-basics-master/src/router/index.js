import { createRouter, createWebHistory } from 'vue-router'
import categoryRoutes from './categories/categoryRoutes'
import productRoutes from './products/ProductRoutes'
const routes = [
    categoryRoutes,
    ...productRoutes,
    {
            path: '/:pathMatch(.*)*',
            name: 'not-found',
            component: () => import('../views/NotFound.vue')
        }
]
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})




export default router
