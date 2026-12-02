import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import router from './router';
import App from './App.vue'

import './style.css'

import { i18nConfig } from './locales/config.ts'

const i18n = createI18n(i18nConfig)
const pinia = createPinia()
const app = createApp(App)

app.use(router);
app.use(i18n)
app.use(pinia)
app.mount('#app')
