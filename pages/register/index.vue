<template>
  <view class="register-container">
    <view class="header">
      <text class="header-title">用户注册</text>
    </view>

    <view class="form-area">
      <view class="input-group">
        <text class="input-label">用户名</text>
        <input
          class="input-field"
          type="text"
          v-model="form.username"
          placeholder="请输入用户名（2-20位）"
          maxlength="20"
        />
      </view>

      <view class="input-group">
        <text class="input-label">密码</text>
        <input
          class="input-field"
          type="password"
          v-model="form.password"
          placeholder="请输入密码（6-20位）"
          maxlength="20"
        />
      </view>

      <view class="input-group">
        <text class="input-label">确认密码</text>
        <input
          class="input-field"
          type="password"
          v-model="confirmPassword"
          placeholder="请再次输入密码"
          maxlength="20"
        />
      </view>

      <view class="input-group">
        <text class="input-label">昵称</text>
        <input
          class="input-field"
          type="text"
          v-model="form.nickname"
          placeholder="请输入昵称（选填）"
          maxlength="20"
        />
      </view>

      <button class="btn-register" @click="handleRegister" :disabled="loading">
        <text v-if="loading">注册中...</text>
        <text v-else>注册</text>
      </button>

      <view class="link-area">
        <text class="link-text" @click="goToLogin">已有账号？去登录</text>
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
        password: '',
        nickname: ''
      },
      confirmPassword: '',
      loading: false
    }
  },
  methods: {
    async handleRegister() {
      // 表单验证
      if (!this.form.username || this.form.username.length < 2) {
        uni.showToast({
          title: '请输入正确的用户名',
          icon: 'none'
        })
        return
      }

      if (!this.form.password || this.form.password.length < 6) {
        uni.showToast({
          title: '密码至少6位',
          icon: 'none'
        })
        return
      }

      if (this.form.password !== this.confirmPassword) {
        uni.showToast({
          title: '两次密码不一致',
          icon: 'none'
        })
        return
      }

      this.loading = true

      try {
        const res = await user.register(this.form)

        if (res.code === 200 && res.data) {
          uni.showToast({
            title: '注册成功',
            icon: 'success'
          })

          setTimeout(() => {
            uni.navigateBack()
          }, 1500)
        } else {
          uni.showToast({
            title: res.data.message || '注册失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('注册错误：', error)
        uni.showToast({
          title: '注册失败，请重试',
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },

    goToLogin() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.register-container {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: #fff;
  padding: 40rpx;
  text-align: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.header-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.form-area {
  padding: 40rpx 30rpx;
}

.input-group {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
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
}

.input-field:focus {
  border-color: #007AFF;
  background: #fff;
}

.btn-register {
  width: 100%;
  height: 96rpx;
  background: #007AFF;
  color: #fff;
  border-radius: 12rpx;
  font-size: 34rpx;
  font-weight: 500;
  border: none;
  margin-top: 40rpx;
}

.btn-register:active {
  opacity: 0.8;
}

.btn-register[disabled] {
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
