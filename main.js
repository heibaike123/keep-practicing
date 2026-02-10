import { createSSRApp } from 'vue'
import App from './App.vue'
import store from './store'
import { BASE_API_URL } from './utils/config'

export function createApp() {
  const app = createSSRApp(App)

  // 全局变量
  app.config.globalProperties.$apiUrl = BASE_API_URL

  // 状态管理
  app.use(store)

  // 请求拦截器（这里可以，后面建议拆出去）
  uni.addInterceptor('request', {
    invoke(args) {
      const token = uni.getStorageSync('token')
      if (token) {
        args.header = {
          ...args.header,
          Authorization: `Bearer ${token}`
        }
      }

      if (!args.url.startsWith('http')) {
        args.url = BASE_API_URL + args.url
      }

      return args
    }
  })

  return {
    app
  }
}
