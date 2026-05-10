import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import { replaceBrandText } from './commons/utils/replace-brand.js'
export function createApp() {
  const app = createSSRApp(App)
  app.config.globalProperties.replaceBrandText = replaceBrandText
  return {
    app
  }
}
// #endif