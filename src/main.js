import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import useContactStore from './stores/contactStore'
import useAuthStore from "./stores/authStore"
import router from "./router"
import { createPinia } from "pinia"

const app = createApp(App)

const pinia = createPinia()
app.use(router)
app.use(pinia)

app.mount('#app')

useContactStore().load();
useAuthStore().load();
