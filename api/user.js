/**
 * 用户相关API
 */

/**
 * 用户登录
 */
export const login = (data) => {
  return uni.request({
    url: '/api/user/login',
    method: 'POST',
    data
  })
}

/**
 * 用户注册
 */
export const register = (data) => {
  return uni.request({
    url: '/api/user/register',
    method: 'POST',
    data
  })
}

/**
 * 获取用户信息
 */
export const getUserInfo = (id) => {
  return uni.request({
    url: `/api/user/${id}`,
    method: 'GET'
  })
}

/**
 * 更新用户信息
 */
export const updateUserInfo = (id, data) => {
  return uni.request({
    url: `/api/user/${id}`,
    method: 'PUT',
    data
  })
}
