import { createApp } from 'vue'
import App from '@/App.vue'
import router from './router'
import { copy } from './copy'
import { setCopy } from '@/i18n'
import '@/style.css'

setCopy(copy)
createApp(App).use(router).mount('#app')
