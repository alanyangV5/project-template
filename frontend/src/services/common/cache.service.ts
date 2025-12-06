import type { ICacheService } from './interfaces'

const DEFAULT_CACHE_PREFIX = 'JIMENG_'
const DEFAULT_EXPIRE_TIME = 60 * 60 * 24 * 7 // 7 Days

/**
 * Browser Storage Implementation (LocalStorage / SessionStorage)
 */
export class BrowserCacheService implements ICacheService {
  private storage: Storage
  private prefix: string

  constructor(storage: Storage, prefix: string = DEFAULT_CACHE_PREFIX) {
    this.storage = storage
    this.prefix = prefix
  }

  private getKey(key: string) {
    return `${this.prefix}${key}`.toUpperCase()
  }

  set<T>(key: string, value: T, expire: number | null = DEFAULT_EXPIRE_TIME) {
    try {
      const stringData = JSON.stringify({
        value,
        time: Date.now(),
        expire: expire !== null ? Date.now() + expire * 1000 : null,
      })
      this.storage.setItem(this.getKey(key), stringData)
    } catch (e) {
      console.error('Cache Set Error:', e)
    }
  }

  get<T>(key: string): T | null {
    const item = this.storage.getItem(this.getKey(key))
    if (!item) return null

    try {
      const data = JSON.parse(item)
      const { value, expire } = data

      if (expire !== null && expire < Date.now()) {
        this.remove(key)
        return null
      }

      return value
    } catch (e) {
      return null
    }
  }

  remove(key: string) {
    this.storage.removeItem(this.getKey(key))
  }

  clear() {
    this.storage.clear()
  }
}

/**
 * Memory Cache Implementation
 */
export class MemoryCacheService implements ICacheService {
  private cache: Map<string, { value: any; expire: number | null }> = new Map()

  set<T>(key: string, value: T, expire: number | null = null) {
    this.cache.set(key, {
      value,
      expire: expire !== null ? Date.now() + expire * 1000 : null,
    })
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key)
    if (!item) return null

    const { value, expire } = item
    if (expire !== null && expire < Date.now()) {
      this.remove(key)
      return null
    }

    return value as T
  }

  remove(key: string) {
    this.cache.delete(key)
  }

  clear() {
    this.cache.clear()
  }
}
