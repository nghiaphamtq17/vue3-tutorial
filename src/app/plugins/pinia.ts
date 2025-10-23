import { createPinia } from 'pinia'

export function installPinia(app: import('vue').App) {
  const pinia = createPinia()
  app.use(pinia)
  return pinia
}
