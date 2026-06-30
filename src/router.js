import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from './layouts/DefaultLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'Home',
          component: () => import('./views/HomeView.vue')
        },
        {
          path: 'posts',
          name: 'Posts',
          component: () => import('./views/PostsView.vue')
        },
        {
          path: 'about',
          name: 'About',
          component: () => import('./views/AboutView.vue')
        }
      ]
    }
  ]
})

export default router