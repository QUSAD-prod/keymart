import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import CatalogPage from './pages/CatalogPage.vue'
import ProductPage from './pages/ProductPage.vue'
import SalePage from './pages/SalePage.vue'
import CartPage from './pages/CartPage.vue'
import ProfilePage from './pages/ProfilePage.vue'
import InfoPage from './pages/InfoPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/catalog/:category?', component: CatalogPage },
    { path: '/product/:id', component: ProductPage },
    { path: '/sale', component: SalePage },
    { path: '/cart', component: CartPage },
    { path: '/profile', component: ProfilePage },
    { path: '/info/:slug', component: InfoPage },
    { path: '/:pathMatch(.*)*', component: NotFoundPage }
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 98 }
    return { top: 0 }
  }
})
