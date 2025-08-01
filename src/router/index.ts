import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import ServerDownView from '@/views/ServerDownView.vue'
import { healthCheck } from '@/services/healthCheckServices'
import PagesLayout from '@/layout/PagesLayout.vue'
import DashboardView from '@/views/DashboardView.vue'
import MapView from '@/views/MapView.vue'
import RequestsView from '@/views/RequestsView.vue'
import EmployeesView from '@/views/EmployeesView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import UsersView from '@/views/UsersView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/server-down', name: 'Server Down', component: ServerDownView },
    { path: '/login', name: 'Login', component: LoginView, meta: { title: 'Login' } },
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/',
      component: PagesLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: DashboardView,
        },
        {
          path: 'map',
          name: 'map',
          component: MapView,
        },
        {
          path: 'requests',
          name: 'request',
          component: RequestsView,
        },
        {
          path: 'employees',
          name: 'employee',
          component: EmployeesView,
        },
        {
          path: 'users',
          name: 'user',
          component: UsersView,
        },
        {
          path: '/:catchAll(.*)',
          name: 'notfound',
          component: NotFoundView,
        },
      ],
    },
  ],
})

router.beforeEach((to, from, next) => {
  const defaultTitle = 'Seat Management'
  const title = to.meta.title as string | undefined
  document.title = title ?? defaultTitle
  if (to.name === 'Server Down') {
    next()
    return
  }

  const user = JSON.parse(localStorage.getItem('user') || 'null')
  if (to.path === '/login' && user) {
    next('/dashboard')
    return
  }

  healthCheck()
    .then(() => {
      const isAuthenticated = !!localStorage.getItem('user') // Or use Pinia/Vuex if applicable

      if (to.meta.requiresAuth && !isAuthenticated) {
        next({ name: 'Login' })
      } else {
        next()
      }
    })
    .catch((error) => {
      console.error('Health check failed:', error)
      next({
        name: 'Server Down',
        query: { redirect: to.fullPath },
      })
    })
})

export default router
