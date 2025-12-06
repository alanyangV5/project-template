import type { IEventBusService, EventHandler } from './interfaces'

export class EventBusService implements IEventBusService {
  private events: Map<string, EventHandler[]>

  constructor() {
    this.events = new Map()
  }

  on<T = any>(key: string, handler: EventHandler<T>) {
    const handlers = this.events.get(key)
    if (handlers) {
      handlers.push(handler)
    } else {
      this.events.set(key, [handler])
    }
  }

  off<T = any>(key: string, handler?: EventHandler<T>) {
    const handlers = this.events.get(key)
    if (!handlers) return

    if (handler) {
      const index = handlers.indexOf(handler)
      if (index > -1) {
        handlers.splice(index, 1)
      }
    } else {
      this.events.delete(key)
    }
  }

  emit<T = any>(key: string, payload?: T) {
    const handlers = this.events.get(key)
    if (!handlers) return

    handlers.forEach((handler) => {
      try {
        handler(payload)
      } catch (error) {
        console.error(`EventBus Error [${key}]:`, error)
      }
    })
  }

  once<T = any>(key: string, handler: EventHandler<T>) {
    const wrapper = (payload: T) => {
      handler(payload)
      this.off(key, wrapper)
    }
    this.on(key, wrapper)
  }

  clear() {
    this.events.clear()
  }
}
