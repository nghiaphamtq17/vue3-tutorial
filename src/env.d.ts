/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// Fix TS7026: JSX element implicitly has type 'any' because no interface 'JSX.IntrinsicElements' exists
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any
  }
}
