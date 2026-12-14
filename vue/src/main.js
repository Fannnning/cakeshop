import Vue from 'vue'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import App from './App.vue'
import '@/assets/global.css'
import '@/assets/manager.css'
import router from "../src/router";
import ManagerLayout from './views/managerLaout.vue'

import VueRouter from 'vue-router'


Vue.use(VueRouter)

Vue.config.productionTip = false
Vue.use(ElementUI);

Vue.component('ManagerLayout', ManagerLayout)

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
