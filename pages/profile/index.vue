<template>
  <view class="profile-container">
    <!-- 用户信息 -->
    <view class="user-section">
      <view class="user-card">
        <view class="user-avatar">
          <text class="avatar-text">{{ userInfo.nickname ? userInfo.nickname.charAt(0).toUpperCase() : 'U' }}</text>
        </view>
        <view class="user-details">
          <text class="user-name">{{ userInfo.nickname || '用户' + userInfo.id }}</text>
          <text class="user-username">@{{ userInfo.username }}</text>
        </view>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="menu-section">
      <view class="menu-item" @click="goToStatistics">
        <view class="menu-left">
          <text class="menu-icon">📊</text>
          <text class="menu-text">学习统计</text>
        </view>
        <text class="menu-arrow">></text>
      </view>

      <view class="menu-item" @click="goToHistory">
        <view class="menu-left">
          <text class="menu-icon">📝</text>
          <text class="menu-text">答题记录</text>
        </view>
        <text class="menu-arrow">></text>
      </view>

      <view class="menu-item" @click="goToQuestionList">
        <view class="menu-left">
          <text class="menu-icon">📚</text>
          <text class="menu-text">题库浏览</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 关于 -->
    <view class="menu-section">
      <view class="menu-item">
        <view class="menu-left">
          <text class="menu-icon">ℹ️</text>
          <text class="menu-text">关于刷题小程序</text>
        </view>
        <text class="menu-arrow">></text>
      </view>

      <view class="menu-item">
        <view class="menu-left">
          <text class="menu-icon">📧</text>
          <text class="menu-text">联系我们</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-section">
      <button class="btn-logout" @click="handleLogout">
        <text>退出登录</text>
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      userInfo: {}
    }
  },
  onShow() {
    this.loadUserInfo()
  },
  methods: {
    loadUserInfo() {
      const userData = uni.getStorageSync('userInfo')
      if (userData) {
        this.userInfo = userData
      }
    },

    goToStatistics() {
      uni.navigateTo({
        url: '/pages/statistics/index'
      })
    },

    goToHistory() {
      uni.navigateTo({
        url: '/pages/history/index'
      })
    },

    goToQuestionList() {
      uni.navigateTo({
        url: '/pages/question/list'
      })
    },

    handleLogout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            uni.removeStorageSync('token')
            uni.removeStorageSync('userInfo')
            uni.removeStorageSync('practiceResult')
            uni.reLaunch({
              url: '/pages/login/index'
            })
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.profile-container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 40rpx;
}

.user-section {
  background: linear-gradient(135deg, #007AFF 0%, #00C6FF 100%);
  padding: 40rpx 30rpx;
}

.user-card {
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 120rpx;
  height: 120rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 30rpx;
}

.avatar-text {
  font-size: 48rpx;
  color: #fff;
  font-weight: bold;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 40rpx;
  color: #fff;
  font-weight: bold;
}

.user-username {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 8rpx;
}

.menu-section {
  background: #fff;
  margin-top: 20rpx;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-left {
  display: flex;
  align-items: center;
}

.menu-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.menu-text {
  font-size: 30rpx;
  color: #333;
}

.menu-arrow {
  font-size: 28rpx;
  color: #ccc;
}

.logout-section {
  margin-top: 60rpx;
  padding: 0 30rpx;
}

.btn-logout {
  width: 100%;
  height: 96rpx;
  background: #fff;
  color: #F44336;
  border-radius: 12rpx;
  font-size: 32rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
}

.btn-logout:active {
  background: #f5f5f5;
}
</style>
