import type { RouteLocationRaw, RouteLocationNormalizedLoaded } from 'vue-router'

/**
 * Interface for Cache Service
 */
export interface ICacheService {
  get<T>(key: string): T | null
  set<T>(key: string, value: T, expire?: number): void
  remove(key: string): void
  clear(): void
}

/**
 * Interface for Event Bus Service
 */
export type EventHandler<T = any> = (payload: T) => void

export interface IEventBusService {
  on<T = any>(key: string, handler: EventHandler<T>): void
  off<T = any>(key: string, handler?: EventHandler<T>): void
  emit<T = any>(key: string, payload?: T): void
  once<T = any>(key: string, handler: EventHandler<T>): void
  clear(): void
}

/**
 * Interface for Router Service
 */
export interface IRouterService {
  push(to: RouteLocationRaw): Promise<any>
  replace(to: RouteLocationRaw): Promise<any>
  back(): void
  getCurrentRoute(): RouteLocationNormalizedLoaded
  getQuery(key: string): string | null
  getParam(key: string): string | null
}

/**
 * Interface for HTTP Service
 */
export interface HttpResponse<T = any> {
  data: T
  status: number
  statusText: string
  headers: any
}

/**
 * Standard API Response Structure
 */
export interface ApiResponse<T = any> {
  code: string
  message: string
  data: T
}

/**
 * Custom HTTP Configuration
 */
export interface HttpConfig {
  timeout?: number
  showError?: boolean // Whether to show a global error message on failure
  headers?: Record<string, string>
}

export interface IHttpService {
  post<T>(url: string, data?: any, config?: HttpConfig): Promise<T>
}
