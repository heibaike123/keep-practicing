const needLoginPages = [
  '/pages/index/index',
  '/pages/question/list',
  '/pages/profile/index',
  '/pages/statistics/index',
  '/pages/history/index'
]

export function checkLogin() {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const path = '/' + currentPage.route

  const token = uni.getStorageSync('token')

  if (needLoginPages.includes(path) && !token) {
    uni.showModal({
      title: '提示',
      content: '请先登录',
      confirmText: '去登录',
      success(res) {
        if (res.confirm) {
          uni.redirectTo({
            url: '/pages/login/index'
          })
        }
      }
    })
    return false
  }

  return true
}
