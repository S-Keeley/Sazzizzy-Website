import { createRouter, createWebHistory } from 'vue-router'
import { projectSubdomain } from '../siteConfig.ts'
import Homepage from "../views/Homepage.vue"
// import CommissionsPage from '../views/CommissionsPage.vue'
// import ProjectsPage from '../views/ProjectsPage.vue'
// import AboutMePage from '../views/AboutMePage.vue'
import Blog_UpdatesPage from '../views/Blog_UpdatesPage.vue'
import NotFoundPage from '../views/NotFoundPage.vue'
import Marisearch from '../views/Project Pages/Marisearch/Marisearch.vue'
import Aslora from '../views/Project Pages/Aslora/Aslora.vue'
import Basamortuko from '../views/Project Pages/Basamortuko/Basamortuko.vue'
import ProjectsPage from '../views/ProjectsPage.vue'



const homePages = {
  marisearch: Marisearch,
  aslora: Aslora,
  pipandlu: Basamortuko,
}
const projectRedirects = ['marisearch', 'aslora', 'pipandlu'].map(name => ({
  path: `/projects/${name}/:rest(.*)?`,
  component: NotFoundPage,
  beforeEnter: (to: any) => {
    window.location.href = `https://${name}.sazzizzy.com/${to.params.rest ?? ''}`
    return false
  },
}))
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [     
    ...projectRedirects,
    { path: '/', name: 'home', component: projectSubdomain ? homePages[projectSubdomain] : Homepage },    { path: '/commission-info', name: 'commission-info', component: NotFoundPage },
    { path: '/projects', name: 'projects', component: ProjectsPage },
    { path: '/about', name: 'about', component: NotFoundPage },
    // { path: '/blog', name: 'blog', component: NotFoundPage },
    { path: '/NotFound', name: 'NotFound', component: NotFoundPage },

    // { path: '/commission-info', name: 'commission-info', component: CommissionsPage },
    // { path: '/projects', name: 'projects', component: ProjectsPage },
    // { path: '/about', name: 'about', component: AboutMePage },
    { path: '/blog', name: 'blog', component: Blog_UpdatesPage },
    { path: '/blog/:id', name: 'blog-post', component: Blog_UpdatesPage }
    // {path: '/projects/marisearch', name: 'Marisearch', component: Marisearch}
    // { path: '/NotFound', name: 'NotFound', component: NotFoundPage },
  ],
})

export default router