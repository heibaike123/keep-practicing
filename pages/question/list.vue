<template>
  <view class="question-list-container">
    <!-- 筛选栏 -->
    <view class="filter-bar">
      <view class="filter-item" @click="showDifficultyPicker = true">
        <text class="filter-label">难度</text>
        <text class="filter-value">{{ difficultyText }}</text>
        <text class="filter-arrow">▼</text>
      </view>
      <view class="filter-item" @click="showCategoryPicker = true">
        <text class="filter-label">分类</text>
        <text class="filter-value">{{ categoryText }}</text>
        <text class="filter-arrow">▼</text>
      </view>
      <view class="filter-item" @click="toggleSort">
        <text class="filter-label">排序</text>
        <text class="filter-value">{{ sortText }}</text>
        <text class="filter-arrow">▼</text>
      </view>
    </view>

    <!-- 题目列表 -->
    <view class="question-list">
      <view
        class="question-card"
        v-for="(item, index) in questionList"
        :key="item.id"
        @click="goToPractice(item)"
      >
        <view class="question-header">
          <view class="question-index">Q{{ index + 1 }}</view>
          <view class="question-difficulty" :class="getDifficultyClass(item.difficulty)">
            {{ getDifficultyText(item.difficulty) }}
          </view>
        </view>
        <view class="question-content">
          <text class="content-text">{{ item.content }}</text>
        </view>
        <view class="question-footer">
          <text class="question-category" v-if="item.category">{{ item.category }}</text>
          <text class="question-options">4个选项</text>
        </view>
      </view>

      <!-- 空状态 -->
      <view class="empty-state" v-if="questionList.length === 0 && !loading">
        <text class="empty-icon">📚</text>
        <text class="empty-text">暂无题目</text>
        <text class="empty-desc">请尝试其他筛选条件</text>
      </view>

      <!-- 加载状态 -->
      <view class="loading-state" v-if="loading">
        <text class="loading-text">加载中...</text>
      </view>
    </view>

    <!-- 难度选择器 -->
    <view class="picker-mask" v-if="showDifficultyPicker" @click="showDifficultyPicker = false"></view>
    <view class="picker-content" v-if="showDifficultyPicker">
      <view class="picker-header">
        <text class="picker-cancel" @click="showDifficultyPicker = false">取消</text>
        <text class="picker-title">选择难度</text>
        <text class="picker-confirm" @click="confirmDifficulty">确定</text>
      </view>
      <picker-view class="picker-view" :value="[difficultyIndex]" @change="onDifficultyChange">
        <picker-view-column>
          <view class="picker-item">全部</view>
          <view class="picker-item">简单</view>
          <view class="picker-item">中等</view>
          <view class="picker-item">困难</view>
        </picker-view-column>
      </picker-view>
    </view>

    <!-- 分类选择器 -->
    <view class="picker-mask" v-if="showCategoryPicker" @click="showCategoryPicker = false"></view>
    <view class="picker-content" v-if="showCategoryPicker">
      <view class="picker-header">
        <text class="picker-cancel" @click="showCategoryPicker = false">取消</text>
        <text class="picker-title">选择分类</text>
        <text class="picker-confirm" @click="confirmCategory">确定</text>
      </view>
      <picker-view class="picker-view" :value="[categoryIndex]" @change="onCategoryChange">
        <picker-view-column>
          <view class="picker-item" v-for="(cat, index) in categories" :key="index">
            {{ cat }}
          </view>
        </picker-view-column>
      </picker-view>
    </view>
  </view>
</template>

<script>
import { question } from '@/api'

export default {
  data() {
    return {
      questionList: [],
      loading: false,
      showDifficultyPicker: false,
      showCategoryPicker: false,
      difficulty: null,
      difficultyIndex: 0,
      category: null,
      categoryIndex: 0,
      sortBy: 'random',
      categories: ['全部', 'Java基础', 'Spring Boot', 'MyBatis', 'MySQL', 'RESTful', '安全']
    }
  },
  computed: {
    difficultyText() {
      const texts = ['全部', '简单', '中等', '困难']
      return texts[this.difficultyIndex] || '全部'
    },
    categoryText() {
      return this.categories[this.categoryIndex] || '全部'
    },
    sortText() {
      return '随机'
    }
  },
  onLoad() {
    this.loadQuestions()
  },
  onPullDownRefresh() {
    this.loadQuestions()
    uni.stopPullDownRefresh()
  },
  methods: {
    async loadQuestions() {
      this.loading = true

      try {
        let res
        if (this.difficulty && this.category && this.category !== '全部') {
          res = await question.getRandomQuestionsByFilter({
            difficulty: this.difficulty,
            category: this.category,
            limit: 50
          })
        } else if (this.difficulty) {
          res = await question.getQuestionsByDifficulty(this.difficulty)
        } else if (this.category && this.category !== '全部') {
          res = await question.getQuestionsByCategory(this.category)
        } else {
          res = await question.getQuestionList()
        }

        if (res.data.code === 200 && res.data) {
          this.questionList = res.data.data || []
        }
      } catch (error) {
        console.error('获取题目列表失败：', error)
        uni.showToast({
          title: '获取题目失败',
          icon: 'none'
        })
      } finally {
        this.loading = false
      }
    },

    onDifficultyChange(e) {
      this.difficultyIndex = e.detail.value[0]
    },

    confirmDifficulty() {
      if (this.difficultyIndex === 0) {
        this.difficulty = null
      } else {
        this.difficulty = this.difficultyIndex
      }
      this.showDifficultyPicker = false
      this.loadQuestions()
    },

    onCategoryChange(e) {
      this.categoryIndex = e.detail.value[0]
    },

    confirmCategory() {
      if (this.categoryIndex === 0) {
        this.category = null
      } else {
        this.category = this.categories[this.categoryIndex]
      }
      this.showCategoryPicker = false
      this.loadQuestions()
    },

    toggleSort() {
      this.loadQuestions()
    },

    getDifficultyClass(difficulty) {
      const classes = {
        1: 'easy',
        2: 'medium',
        3: 'hard'
      }
      return classes[difficulty] || ''
    },

    getDifficultyText(difficulty) {
      const texts = {
        1: '简单',
        2: '中等',
        3: '困难'
      }
      return texts[difficulty] || ''
    },

    goToPractice(item) {
      // 单题练习
      this.$store.commit('setQuestionList', [item])
      this.$store.commit('clearPractice')
      uni.navigateTo({
        url: '/pages/question/practice'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.question-list-container {
  min-height: 100vh;
  background: #f5f5f5;
}

.filter-bar {
  background: #fff;
  display: flex;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.filter-item {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10rpx 0;
}

.filter-label {
  font-size: 26rpx;
  color: #999;
  margin-right: 8rpx;
}

.filter-value {
  font-size: 26rpx;
  color: #333;
  font-weight: 500;
}

.filter-arrow {
  font-size: 20rpx;
  color: #999;
  margin-left: 8rpx;
}

.question-list {
  padding: 20rpx;
}

.question-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.question-index {
  font-size: 24rpx;
  color: #999;
}

.question-difficulty {
  padding: 6rpx 16rpx;
  border-radius: 6rpx;
  font-size: 22rpx;
  font-weight: 500;
}

.question-difficulty.easy {
  background: #e8f5e9;
  color: #07C160;
}

.question-difficulty.medium {
  background: #fff3e0;
  color: #FF9800;
}

.question-difficulty.hard {
  background: #ffebee;
  color: #F44336;
}

.question-content {
  margin-bottom: 20rpx;
}

.content-text {
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.question-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.question-category {
  font-size: 22rpx;
  color: #007AFF;
  background: #e3f2fd;
  padding: 4rpx 12rpx;
  border-radius: 4rpx;
}

.question-options {
  font-size: 22rpx;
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

.picker-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.picker-content {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  border-radius: 24rpx 24rpx 0 0;
  z-index: 1001;
}

.picker-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.picker-cancel {
  font-size: 28rpx;
  color: #999;
}

.picker-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.picker-confirm {
  font-size: 28rpx;
  color: #007AFF;
}

.picker-view {
  height: 400rpx;
}

.picker-item {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  color: #333;
}
</style>
