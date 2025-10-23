import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@features/auth/stores/auth.store'

export function authGuard(to: RouteLocationNormalized, _from: RouteLocationNormalized, next: NavigationGuardNext) {
  const requiresAuth = to.matched.some((record) => record.meta?.requiresAuth)
  if (!requiresAuth) return next()

  const auth = useAuthStore()
  if (auth.isAuthenticated) return next()

  next({ name: 'Login', query: { redirect: to.fullPath } })
}
