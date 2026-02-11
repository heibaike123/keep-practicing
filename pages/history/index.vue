<template>
  <view class="history-container">
    <!-- 统计概览 -->
    <view class="stats-bar">
      <view class="stat-item">
        <text class="stat-value">{{ totalCount }}</text>
        <text class="stat-label">总答题</text>
      </view>
      <view class="stat-item">
        <text class="stat-value correct">{{ correctCount }}</text>
        <text class="stat-label">正确</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">{{ accuracy }}</text>
        <text class="stat-label">正确率</text>
      </view>
    </view>

    <!-- 答题记录列表 -->
    <view class="history-list">
      <view
        class="history-item"
        v-for="(item, index) in historyList"
        :key="item.id || index"
        @click="showDetail(item)"
      >
        <view class="item-header">
          <text class="item-time">{{ formatTime(item.createTime) }}</text>
          <view class="item-status" :class="item.isCorrect ? 'correct' : 'wrong'">
            <text class="status-text">{{ item.isCorrect ? '正确' : '错误' }}</text>
          </view>
        </view>
        <view class="item-content">
          <text class="question-preview">{{ item.questionContent }}</text>
        </view>
        <view class="item-footer">
          <text class="answer-info">你的答案：{{ item.userAnswer }}</text>
          <text class="answer-info" v-if="item.isCorrect !== undefined">正确答案：{{ item.correctAnswer }}</text>
        </view>
      </view>

      <!-- 空状态 -->
      <view class="empty-state" v-if="historyList.length === 0 && !loading">
        <text class="empty-icon">📝</text>
        <text class="empty-text">暂无答题记录</text>
        <text class="empty-desc">去开始你的第一次练习吧</text>
      </view>

      <!-- 加载状态 -->
      <view class="loading-state" v-if="loading">
        <text class="loading-text">加载中...</text>
      </view>
    </view>
  </view>
</template>

<script>
import { answer } from '@/api'

export default {
  data() {
    return {
      userInfo: {},
      historyList: [],
      loading: false,
      totalCount: 0,
      correctCount: 0,
      accuracy: '0%'
    }
  },
  onShow() {
    this.userInfo = uni.getStorageSync('userInfo') || {}
    if (this.userInfo.id) {
      this.loadHistory()
      this.loadStatistics()
    }
  },
  onPullDownRefresh() {
    this.loadHistory()
    this.loadStatistics()
    uni.stopPullDownRefresh()
  },
  methods: {
    async loadHistory() {
      this.loading = true

      try {
        const res = await answer.getUserAnswers(this.userInfo.id)
        if (res.data.code === 200 && res.data) {
          this.historyList = res.data.data || []
        }
      } catch (error) {
        console.error('获取答题记录失败：', error)
      } finally {
        this.loading = false
      }
    },

    async loadStatistics() {
      try {
        const res = await answer.getUserStatistics(this.userInfo.id)
        if (res.code === 200 && res.data) {
          const data = res.data.data || {}
          this.totalCount = data.totalCount || 0
          this.correctCount = data.correctCount || 0
          this.accuracy = data.overallAccuracy || '0%'
        }
      } catch (error) {
        console.error('获取统计信息失败：', error)
      }
    },

    formatTime(timeStr) {
      if (!timeStr) return ''
      const date = new Date(timeStr)
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const day = date.getDate().toString().padStart(2, '0')
      const hours = date.getHours().toString().padStart(2, '0')
      const minutes = date.getMinutes().toString().padStart(2, '0')
      return `${month}-${day} ${hours}:${minutes}`
    },

    showDetail(item) {
      uni.showModal({
        title: '答题详情',
        content: `你的答案：${item.userAnswer}\n正确答案：${item.correctAnswer || 'A'}`,
        showCancel: false
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.history-container {
  min-height: 100vh;
  background: #f5f5f5;
}

.stats-bar {
  background: #fff;
  display: flex;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
}

.stat-value.correct {
  color: #07C160;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}

.history-list {
  padding: 20rpx;
}

.history-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.item-time {
  font-size: 24rpx;
  color: #999;
}

.item-status {
  padding: 6rpx 16rpx;
  border-radius: 6rpx;
  font-size: 22rpx;
}

.item-status.correct {
  background: #e8f5e9;
  color: #07C160;
}

.item-status.wrong {
  background: #ffebee;
  color: #F44336;
}

.item-content {
  margin-bottom: 16rpx;
}

.question-preview {
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.item-footer {
  display: flex;
  gap: 30rpx;
}

.answer-info {
  font-size: 24rpx;
  color: #999;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-size: 100rpx;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 10rpx;
}

.empty-desc {
  font-size: 26rpx;
  color: #999;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 40rpx;
}

.loading-text {
  font-size: 28rpx;
  color: #999;
}
</style>
