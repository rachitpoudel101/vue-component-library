import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import VueLayouts from '../src'

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/dashboard'
    },
    {
      path: '/dashboard',
      component: () => import('./pages/DashboardPage.vue'),
      meta: { layout: 'dashboard' }
    },
    {
      path: '/users',
      component: () => import('./pages/UsersPage.vue'),
      meta: { layout: 'dashboard' }
    },
    {
      path: '/settings',
      component: () => import('./pages/SettingsPage.vue'),
      meta: { layout: 'dashboard' }
    },
    {
      path: '/login',
      component: () => import('./pages/LoginPage.vue'),
      meta: { layout: 'auth' }
    },
    {
      path: '/register',
      component: () => import('./pages/RegisterPage.vue'),
      meta: { layout: 'auth' }
    },
    {
      path: '/about',
      component: () => import('./pages/AboutPage.vue'),
      meta: { layout: 'public' }
    },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('./pages/NotFoundPage.vue'),
      meta: { layout: 'error' }
    }
  ]
})

// Create app
const app = createApp(App)

// Use plugins
app.use(router)
app.use(VueLayouts, {
  // Example configuration
  // primaryColor: '#8b5cf6',
  // sidebar: {
  //   width: '280px'
  // }
})

// Mount
app.mount('#app')
