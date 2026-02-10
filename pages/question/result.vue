<template>
  <view class="result-container">
    <!-- 结果卡片 -->
    <view class="result-card">
      <view class="result-header">
        <text class="result-title">答题完成</text>
      </view>

      <view class="score-area">
        <view class="score-circle" :class="scoreClass">
          <text class="score-value">{{ accuracy }}%</text>
          <text class="score-label">正确率</text>
        </view>
      </view>

      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-value">{{ totalCount }}</text>
          <text class="stat-label">总题数</text>
        </view>
        <view class="stat-item">
          <text class="stat-value correct">{{ correctCount }}</text>
          <text class="stat-label">正确数</text>
        </view>
        <view class="stat-item">
          <text class="stat-value wrong">{{ totalCount - correctCount }}</text>
          <text class="stat-label">错误数</text>
        </view>
      </view>

      <view class="result-msg">
        <text class="msg-text">{{ resultMessage }}</text>
      </view>
    </view>

    <!-- 答题详情 -->
    <view class="detail-section">
      <view class="section-header">
        <text class="section-title">答题详情</text>
      </view>

      <view class="detail-list">
        <view
          class="detail-item"
          v-for="(item, index) in detailList"
          :key="index"
          @click="showQuestionDetail(item, index)"
        >
          <view class="detail-index">Q{{ index + 1 }}</view>
          <view class="detail-status" :class="item.isCorrect ? 'correct' : 'wrong'">
            <text class="status-icon">{{ item.isCorrect ? '✓' : '✗' }}</text>
          </view>
          <view class="detail-content">
            <text class="question-preview">{{ item.content.substring(0, 30) }}...</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-buttons">
      <button class="btn-retry" @click="retryPractice">
        <text>再练一次</text>
      </button>
      <button class="btn-review" @click="reviewQuestions">
        <text>查看解析</text>
      </button>
      <button class="btn-back" @click="goBack">
        <text>返回首页</text>
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      totalCount: 0,
      correctCount: 0,
      accuracy: 0,
      results: [],
      questions: []
    }
  },
  computed: {
    scoreClass() {
      if (this.accuracy >= 80) return 'excellent'
      if (this.accuracy >= 60) return 'good'
      return 'normal'
    },
    resultMessage() {
      if (this.accuracy >= 80) return '太棒了！继续保持！'
      if (this.accuracy >= 60) return '不错！继续加油！'
      return '需要多加练习哦！'
    },
    detailList() {
      return this.results.map((result, index) => ({
        ...result,
        content: this.questions[index]?.content || ''
      }))
    }
  },
  onLoad() {
    this.loadResult()
  },
  methods: {
    loadResult() {
      const result = uni.getStorageSync('practiceResult')
      if (result) {
        this.totalCount = result.totalCount
        this.correctCount = result.correctCount
        this.accuracy = result.accuracy
        this.results = result.results || []
        this.questions = result.questions || []
      } else {
        uni.showToast({
          title: '暂无答题结果',
          icon: 'none'
        })
        setTimeout(() => {
          uni.navigateBack()
        }, 1500)
      }
    },

    retryPractice() {
      uni.navigateBack()
    },

    reviewQuestions() {
      // 重新设置题目列表用于回顾
      this.$store.commit('setQuestionList', this.questions)
      uni.navigateTo({
        url: '/pages/question/practice?mode=review'
      })
    },

    showQuestionDetail(item, index) {
      const question = this.questions[index]
      uni.showModal({
        title: `第 ${index + 1} 题`,
        content: `题目：${question.content}\n\n你的答案：${item.userAnswer}\n正确答案：${question.correct_answer}\n\n解析：${question.analysis || '暂无'}`,
        showCancel: false
      })
    },

    goBack() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.result-container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20rpx;
}

.result-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 40rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.result-header {
  text-align: center;
  margin-bottom: 40rpx;
}

.result-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.score-area {
  display: flex;
  justify-content: center;
  margin-bottom: 40rpx;
}

.score-circle {
  width: 200rpx;
  height: 200rpx;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.score-circle.excellent {
  background: linear-gradient(135deg, #07C160 0%, #04B45C 100%);
}

.score-circle.good {
  background: linear-gradient(135deg, #FF9800 0%, #F57C00 100%);
}

.score-circle.normal {
  background: linear-gradient(135deg, #999 0%, #666 100%);
}

.score-value {
  font-size: 56rpx;
  color: #fff;
  font-weight: bold;
}

.score-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
}

.stats-row {
  display: flex;
  justify-content: space-around;
  margin-bottom: 30rpx;
}

.stat-item {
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

.stat-value.wrong {
  color: #F44336;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}

.result-msg {
  text-align: center;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.msg-text {
  font-size: 28rpx;
  color: #666;
}

.detail-section {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.detail-list {
  max-height: 600rpx;
  overflow-y: auto;
}

.detail-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-index {
  font-size: 26rpx;
  color: #999;
  width: 60rpx;
}

.detail-status {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 20rpx;
}

.detail-status.correct {
  background: #e8f5e9;
}

.detail-status.wrong {
  background: #ffebee;
}

.status-icon {
  font-size: 24rpx;
}

.detail-status.correct .status-icon {
  color: #07C160;
}

.detail-status.wrong .status-icon {
  color: #F44336;
}

.detail-content {
  flex: 1;
}

.question-preview {
  font-size: 26rpx;
  color: #333;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.btn-retry,
.btn-review,
.btn-back {
  width: 100%;
  height: 96rpx;
  border-radius: 12rpx;
  font-size: 32rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
}

.btn-retry {
  background: #07C160;
  color: #fff;
}

.btn-review {
  background: #FF9800;
  color: #fff;
}

.btn-back {
  background: #999;
  color: #fff;
}
</style>
