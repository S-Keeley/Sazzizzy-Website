import { createApp } from 'vue'
import './style.scss'
import App from './App.vue'
import router from './router'
import { projectSubdomain } from './siteConfig'

const app = createApp(App)
app.use(router)
app.mount('#app')

const projectIcons: Record<string, string> = {
  marisearch: '/favicon-marisearch.png',
  pipandlu: '/favicon-basamortuko.png',
  aslora: '/favicon-aslora.png',

}

const icon = document.querySelector<HTMLLinkElement>("link[rel~='icon']")
const iconPath = projectSubdomain ? projectIcons[projectSubdomain] : undefined

if (icon && iconPath) {
  icon.href = iconPath
  icon.removeAttribute('type')
}

