import { createWebHistory, createRouter } from 'vue-router'

import LandingPage from '@/app/landing/views/LandingPage.vue' 
// import AboutView from './AboutView.vue'

const routes = [
   { path: '/', component: LandingPage },
//   { path: '/about', component: AboutView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router