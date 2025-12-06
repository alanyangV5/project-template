/// <reference types="vite/client" />

// Global Constants defined in vite.config.ts
declare const __DEV__: boolean
declare const __PROD__: boolean
declare const __APP_ENV__: string

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
