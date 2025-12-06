import router from '@/router'
import { BrowserCacheService, MemoryCacheService } from './cache.service'
import { EventBusService } from './eventBus.service'
import { RouterService } from './router.service'
import { AxiosHttpService } from './http.service'
import type { ICacheService, IEventBusService, IRouterService, IHttpService } from './interfaces'

// Create Instances
const localCache: ICacheService = new BrowserCacheService(localStorage)
const sessionCache: ICacheService = new BrowserCacheService(sessionStorage)
const memoryCache: ICacheService = new MemoryCacheService()

const eventBus: IEventBusService = new EventBusService()
const routerService: IRouterService = new RouterService(router)

const httpService: IHttpService = new AxiosHttpService(
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'
)

// Export Services
export {
  localCache,
  sessionCache,
  memoryCache,
  eventBus,
  routerService,
  httpService
}

// Re-export Types for consumers
export * from './interfaces'
