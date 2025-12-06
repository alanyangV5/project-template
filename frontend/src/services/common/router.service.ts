import type { Router, RouteLocationRaw } from 'vue-router'
import type { IRouterService } from './interfaces'

export class RouterService implements IRouterService {
  private router: Router

  constructor(router: Router) {
    this.router = router
  }

  push(to: RouteLocationRaw) {
    return this.router.push(to)
  }

  replace(to: RouteLocationRaw) {
    return this.router.replace(to)
  }

  back() {
    this.router.back()
  }

  getCurrentRoute() {
    return this.router.currentRoute.value
  }

  getQuery(key: string): string | null {
    const value = this.router.currentRoute.value.query[key]
    if (Array.isArray(value)) return value[0] || null
    return value || null
  }

  getParam(key: string): string | null {
    const value = this.router.currentRoute.value.params[key]
    if (Array.isArray(value)) return value[0] || null
    return value || null
  }
}
