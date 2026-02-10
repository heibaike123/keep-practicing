/**
 * 存储工具类
 */

const Storage = {
  // 设置
  set(key, value) {
    try {
      uni.setStorageSync(key, JSON.stringify(value))
    } catch (e) {
      console.error('存储失败：', e)
    }
  },

  // 获取
  get(key, defaultValue = null) {
    try {
      const value = uni.getStorageSync(key)
      if (value) {
        return JSON.parse(value)
      }
      return defaultValue
    } catch (e) {
      console.error('读取失败：', e)
      return defaultValue
    }
  },

  // 删除
  remove(key) {
    try {
      uni.removeStorageSync(key)
    } catch (e) {
      console.error('删除失败：', e)
    }
  },

  // 清空
  clear() {
    try {
      uni.clearStorageSync()
    } catch (e) {
      console.error('清空失败：', e)
    }
  }
}

export default Storage
