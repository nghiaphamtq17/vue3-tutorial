import { createApp } from 'vue'
import App from './App.vue'
import router from '@app/router'
import { installPinia } from '@app/plugins/pinia'
import { installElementPlus } from '@app/plugins/elementPlus'
import './style.css'

const app = createApp(App)
installPinia(app)
installElementPlus(app)
app.use(router)
app.mount('#app')
