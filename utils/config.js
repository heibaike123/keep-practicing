// API基础地址配置
// 根据不同环境切换
const ENV = process.env.NODE_ENV

let BASE_API_URL = ''

if (ENV === 'development') {
  // 开发环境
 BASE_API_URL = 'http://192.168.3.8:8089'
 // BASE_API_URL = 'http://39.101.73.213:8080'
} else {
  // 生产环境
  BASE_API_URL = 'http://39.101.73.213:8080'
}

export {
  BASE_API_URL
}
