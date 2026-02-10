<template>
  <view class="login-container">
    <view class="logo-area">
      <view class="logo">
        <text class="logo-text">刷题</text>
        <text class="logo-sub">小程序</text>
      </view>
      <text class="slogan">跨端刷题，随时随地学习</text>
    </view>

    <view class="form-area">
      <view class="input-group">
        <text class="input-label">用户名</text>
        <input
          class="input-field"
          type="text"
          v-model="form.username"
          placeholder="请输入用户名"
          maxlength="20"
        />
      </view>

      <view class="input-group">
        <text class="input-label">密码</text>
        <input
          class="input-field"
          type="password"
          v-model="form.password"
          placeholder="请输入密码"
          maxlength="20"
        />
      </view>

      <button class="btn-login" @click="handleLogin" :disabled="loading">
        <text v-if="loading">登录中...</text>
        <text v-else>登录</text>
      </button>

      <view class="link-area">
        <text class="link-text" @click="goToRegister">还没有账号？去注册</text>
      </view>
    </view>
  </view>
</template>

<script>
import { user } from '@/api'

export default {
  data() {
    return {
      form: {
        username: '',
        password: ''
      },
      loading: false
    }
  },
  methods: {
    async handleLogin() {
      if (!this.form.username) {
        uni.showToast({
          title: '请输入用户名',
          icon: 'none'
        })
        return
      }

      if (!this.form.password) {
        uni.showToast({
          title: '请输入密码',
          icon: 'none'
        })
        return
      }

      this.loading = true

      try {
        const res = await user.login(this.form)

        if (res.data.code === 200 && res.data) {
          const userData = res.data.data
          // 保存登录信息
          uni.setStorageSync('token', userData.id)
          uni.setStorageSync('userInfo', userData)

          uni.showToast({
            title: '登录成功',
            icon: 'success'
          })
			console.log('登录成功')
          setTimeout(() => {
			console.log('准备跳转首页')
            uni.switchTab({
              url: '/pages/index/index'
            })
          }, 1500)
        } else {
          uni.showToast({
            title: res.data.message || '登录失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('登录错误：', error)
        uni.showToast({
          title: '登录失败，请重试',
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },

    goToRegister() {
      uni.navigateTo({
        url: '/pages/register/index'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #007AFF 0%, #f5f5f5 100%);
  display: flex;
  flex-direction: column;
  padding: 100rpx 60rpx 60rpx;
}

.logo-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 80rpx;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  background: #fff;
  border-radius: 32rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0 8rpx 32rpx rgba(0, 122, 255, 0.3);
}

.logo-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #007AFF;
}

.logo-sub {
  font-size: 24rpx;
  color: #007AFF;
  margin-top: 8rpx;
}

.slogan {
  margin-top: 30rpx;
  font-size: 28rpx;
  color: #fff;
}

.form-area {
  background: #fff;
  border-radius: 24rpx;
  padding: 50rpx 40rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
}

.input-group {
  margin-bottom: 40rpx;
}

.input-label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
  font-weight: 500;
}

.input-field {
  width: 100%;
  height: 88rpx;
  border: 2rpx solid #e5e5e5;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 30rpx;
  background: #f9f9f9;
  transition: border-color 0.3s;
}

.input-field:focus {
  border-color: #007AFF;
  background: #fff;
}

.btn-login {
  width: 100%;
  height: 96rpx;
  background: #007AFF;
  color: #fff;
  border-radius: 12rpx;
  font-size: 34rpx;
  font-weight: 500;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
}

.btn-login:active {
  opacity: 0.8;
}

.btn-login[disabled] {
  background: #99CCFF;
}

.link-area {
  margin-top: 40rpx;
  text-align: center;
}

.link-text {
  font-size: 28rpx;
  color: #007AFF;
}
</style>
