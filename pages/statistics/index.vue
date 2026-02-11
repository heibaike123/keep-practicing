<template>
  <view class="statistics-container">
    <!-- 总体统计 -->
    <view class="overview-card">
      <view class="overview-header">
        <text class="overview-title">总体统计</text>
      </view>
      <view class="overview-stats">
        <view class="stat-box">
          <view class="stat-circle total">
            <text class="stat-value">{{ statistics.totalCount || 0 }}</text>
          </view>
          <text class="stat-label">答题总数</text>
        </view>
        <view class="stat-box">
          <view class="stat-circle correct">
            <text class="stat-value">{{ statistics.correctCount || 0 }}</text>
          </view>
          <text class="stat-label">正确数</text>
        </view>
        <view class="stat-box">
          <view class="stat-circle accuracy">
            <text class="stat-value">{{ statistics.overallAccuracy || '0%' }}</text>
          </view>
          <text class="stat-label">正确率</text>
        </view>
      </view>
    </view>

    <!-- 难度统计 -->
    <view class="difficulty-section">
      <view class="section-header">
        <text class="section-title">各难度正确率</text>
      </view>
      <view class="difficulty-list">
        <view class="difficulty-item" v-for="(rate, level) in difficultyStats" :key="level">
          <view class="diff-info">
            <view class="diff-badge" :class="getDifficultyClass(level)">
              {{ getDifficultyText(level) }}
            </view>
            <text class="diff-rate">{{ rate }}</text>
          </view>
          <view class="progress-bar">
            <view class="progress-fill" :class="getDifficultyClass(level)" :style="{ width: rate }"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 学习建议 -->
    <view class="suggest-section">
      <view class="section-header">
        <text class="section-title">学习建议</text>
      </view>
      <view class="suggest-card">
        <text class="suggest-icon">💡</text>
        <text class="suggest-text">{{ suggestion }}</text>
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
      statistics: {},
      difficultyStats: {},
      suggestion: '继续加油，多多练习！'
    }
  },
  onShow() {
    this.userInfo = uni.getStorageSync('userInfo') || {}
    if (this.userInfo.id) {
      this.loadStatistics()
    }
  },
  methods: {
    async loadStatistics() {
      try {
        const res = await answer.getUserStatistics(this.userInfo.id)
        if (res.data.code === 200 && res.data) {
          const data = res.data.data || {}
          this.statistics = {
            totalCount: data.totalCount || 0,
            correctCount: data.correctCount || 0,
            overallAccuracy: data.overallAccuracy || '0%'
          }
          this.difficultyStats = data.difficultyStats || {}
          this.generateSuggestion()
        }
      } catch (error) {
        console.error('获取统计信息失败：', error)
      }
    },

    generateSuggestion() {
      const accuracy = parseFloat(this.statistics.overallAccuracy) || 0
      const totalCount = this.statistics.totalCount || 0

      if (totalCount === 0) {
        this.suggestion = '还没有答题记录，开始你的第一次练习吧！'
      } else if (accuracy >= 80) {
        this.suggestion = '太棒了！你的正确率很高，可以尝试更高难度的题目来挑战自己！'
      } else if (accuracy >= 60) {
        this.suggestion = '不错的成绩！继续保持，多多练习可以进一步提高！'
      } else {
        this.suggestion = '需要多多努力哦！建议先从简单题目开始，巩固基础知识后再挑战更高难度！'
      }
    },

    getDifficultyClass(level) {
      const levelMap = {
        '简单': 'easy',
        '中等': 'medium',
        '困难': 'hard'
      }
      return levelMap[level] || ''
    },

    getDifficultyText(level) {
      return level
    }
  }
}
</script>

<style lang="scss" scoped>
.statistics-container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20rpx;
}

.overview-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.overview-header {
  margin-bottom: 30rpx;
}

.overview-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.overview-stats {
  display: flex;
  justify-content: space-around;
}

.stat-box {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-circle {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 16rpx;
}

.stat-circle.total {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-circle.correct {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.stat-circle.accuracy {
  background: linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%);
}

.stat-value {
  font-size: 40rpx;
  color: #fff;
  font-weight: bold;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
}

.difficulty-section,
.suggest-section {
  background: #fff;
  border-radius: 24rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-header {
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.difficulty-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.difficulty-item {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.diff-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.diff-badge {
  padding: 8rpx 20rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  font-weight: 500;
}

.diff-badge.easy {
  background: #e8f5e9;
  color: #07C160;
}

.diff-badge.medium {
  background: #fff3e0;
  color: #FF9800;
}

.diff-badge.hard {
  background: #ffebee;
  color: #F44336;
}

.diff-rate {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.progress-bar {
  height: 16rpx;
  background: #e5e5e5;
  border-radius: 8rpx;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 8rpx;
  transition: width 0.5s;
}

.progress-fill.easy {
  background: #07C160;
}

.progress-fill.medium {
  background: #FF9800;
}

.progress-fill.hard {
  background: #F44336;
}

.suggest-card {
  background: #fff9e6;
  border-radius: 12rpx;
  padding: 24rpx;
  display: flex;
  align-items: flex-start;
}

.suggest-icon {
  font-size: 40rpx;
  margin-right: 16rpx;
}

.suggest-text {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
}
</style>
