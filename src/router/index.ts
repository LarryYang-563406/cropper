import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/cropper',
      name: 'cropper',
      component: () => import('../views/CropperView.vue'),
    },
     {
      path: '/cropperOBJ',
      name: 'cropperOBJ',
      component: () => import('../views/CropperViewOBJ.vue'),
    },
    {
      path: '/cropperJS3',
      name: 'cropperJS3',
      component: () => import('../views/CrpperViewJS3.vue'),
    },
  ],
})

export default router
