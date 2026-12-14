import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {path: '/manager', name: 'manager', component: () => import('../views/manager/shouye.vue')},
  {path: '/admin', name: 'manager', component: () => import('../views/manager/Admin.vue'),
    // children:[
    //   {path: 'home', component: () => import('../views/manager/HomeView.vue')},
    //   {path: 'admin', component: () => import('../views/manager/Admin.vue')},
    //
    // ]
  },

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
