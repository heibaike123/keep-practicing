<template>
	<view class="practice-container">
		<!-- 顶部进度 -->
		<view class="progress-bar">
			<view class="progress-info">
				<text class="progress-text">第 {{ currentIndex + 1 }} / {{ totalCount }} 题</text>
				<text class="progress-percent">{{ progressPercent }}%</text>
			</view>
			<view class="progress-track">
				<view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
			</view>
		</view>

		<!-- 题目区域 -->
		<view class="question-area" v-if="currentQuestion">
			<view class="question-card">
				<view class="question-header">
					<view class="question-difficulty" :class="getDifficultyClass(currentQuestion.difficulty)">
						{{ getDifficultyText(currentQuestion.difficulty) }}
					</view>
					<text class="question-category"
						v-if="currentQuestion.category">{{ currentQuestion.category }}</text>
				</view>

				<view class="question-content">
					<text class="content-text">{{ currentQuestion.content }}</text>
				</view>

				<!-- 选项区域 -->
				<view class="options-area">
					<view class="option-item" v-for="opt in options" :key="opt.key" :class="getOptionClass(opt.key)"
						@click="selectOption(opt.key)">
						<view class="option-badge">{{ opt.key }}</view>
						<text class="option-text">{{ opt.text }}</text>
					</view>
				</view>

				<!-- 答案解析 -->
				<view class="analysis-area" v-if="showResult">
					<view class="analysis-header">
						<text class="analysis-icon">💡</text>
						<text class="analysis-title">答案解析</text>
					</view>
					<view class="analysis-content">
						<text class="analysis-text">正确答案：{{ currentQuestion.correctAnswer }}</text>
						<text class="analysis-detail">{{ currentQuestion.analysis || '暂无解析' }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 底部操作 -->
		<view class="bottom-action">
			<button class="btn-prev" @click="prevQuestion" :disabled="currentIndex === 0">
				<text>上一题</text>
			</button>

			<button class="btn-action" v-if="!selectedAnswer" disabled>
				<text>请选择答案</text>
			</button>
			<button class="btn-action" v-else-if="!showResult" @click="confirmAnswer">
				<text>确认答案</text>
			</button>
			<button class="btn-next" v-else-if="currentIndex < totalCount - 1" @click="nextQuestion">
				<text>下一题</text>
			</button>
			<button class="btn-finish" v-else @click="finishPractice">
				<text>完成答题</text>
			</button>
		</view>
	</view>
</template>

<script>
	import {
		answer
	} from '@/api'

	export default {
		data() {
			return {
				currentIndex: 0,
				selectedAnswer: [], // 多选用数组
				showResult: false,
				userInfo: {},
				results: [] // 答题结果
			}
		},
		computed: {
			questionList() {
				return this.$store.state.questionList
			},
			totalCount() {
				return this.questionList.length
			},
			currentQuestion() {
				return this.questionList[this.currentIndex]
			},
			progressPercent() {
				if (this.totalCount === 0) return 0
				return Math.round(((this.currentIndex + 1) / this.totalCount) * 100)
			},
			// ⭐ 动态选项
			options() {
				if (!this.currentQuestion) return []

				const map = {
					A: this.currentQuestion.optionA,
					B: this.currentQuestion.optionB,
					C: this.currentQuestion.optionC,
					D: this.currentQuestion.optionD,
					E: this.currentQuestion.optionE,
					F: this.currentQuestion.optionF
				}

				return Object.keys(map)
					.filter(key => map[key]) // 有值才显示
					.map(key => ({
						key,
						text: map[key]
					}))
			}
		},
		onLoad() {
			// 尝试从 Vuex 取
			if (this.questionList.length === 0) {
				// H5 或刷新时从本地读取
				const stored = uni.getStorageSync('questionList') || []
				this.$store.commit('setQuestionList', stored)
			}

			if (this.questionList.length === 0) {
				uni.showToast({
					title: '暂无题目',
					icon: 'none'
				})
				setTimeout(() => uni.navigateBack(), 1500)
			}

			this.userInfo = uni.getStorageSync('userInfo') || {}
		},
		methods: {

			getOptionClass(option) {
				if (!this.selectedAnswer.includes(option) && !this.showResult) return ''

				const correctAnswers = this.currentQuestion.correctAnswer
					.split(',')
					.map(a => a.trim().toUpperCase())

				return {
					selected: this.selectedAnswer.includes(option),
					correct: this.showResult && correctAnswers.includes(option),
					wrong: this.showResult &&
						this.selectedAnswer.includes(option) &&
						!correctAnswers.includes(option)
				}
			},


			selectOption(option) {
				if (this.showResult) return

				const index = this.selectedAnswer.indexOf(option)
				if (index > -1) {
					// 已选 → 取消
					this.selectedAnswer.splice(index, 1)
				} else {
					// 未选 → 选中
					this.selectedAnswer.push(option)
				}
			},

			async confirmAnswer() {
				if (this.selectedAnswer.length === 0) return

				this.showResult = true

				const userAnswer = [...this.selectedAnswer].sort().join(';')
				const correctAnswer = this.currentQuestion.correctAnswer
					.split(';')
					.map(a => a.trim().toUpperCase())
					.sort()
					.join(';')

				const isCorrect = userAnswer === correctAnswer

				this.results.push({
					questionId: this.currentQuestion.id,
					userAnswer,
					isCorrect
				})

				try {
					await answer.submitAnswer({
						userId: this.userInfo.id,
						questionId: this.currentQuestion.id,
						userAnswer
					})
				} catch (e) {
					console.error('提交答案失败', e)
				}
			},

			prevQuestion() {
				if (this.currentIndex > 0) {
					this.currentIndex--
					const record = this.results[this.currentIndex]
					this.selectedAnswer = record ? record.userAnswer.split(';') : []
					this.showResult = !!record
				}
			},

			nextQuestion() {
				if (this.currentIndex < this.totalCount - 1) {
					this.currentIndex++
					const record = this.results[this.currentIndex]
					this.selectedAnswer = record ? record.userAnswer.split(';') : []
					this.showResult = !!record
				}
			},

			finishPractice() {
				// 计算正确率
				const correctCount = this.results.filter(r => r.isCorrect).length
				const accuracy = this.totalCount > 0 ? Math.round((correctCount / this.totalCount) * 100) : 0

				// 保存结果到全局
				const practiceResult = {
					totalCount: this.totalCount,
					correctCount,
					accuracy,
					results: this.results,
					questions: this.questionList
				}
				uni.setStorageSync('practiceResult', practiceResult)

				// 跳转到结果页
				uni.redirectTo({
					url: '/pages/question/result'
				})
			},

			getDifficultyClass(difficulty) {
				const diff = Number(difficulty)
				const classes = {
					1: 'easy',
					2: 'medium',
					3: 'hard'
				}
				return classes[diff] || ''
			},

			getDifficultyText(difficulty) {
				const diff = Number(difficulty)
				const texts = {
					1: '简单',
					2: '中等',
					3: '困难'
				}
				return texts[diff] || ''
			}
		}
	}
</script>

<style lang="scss" scoped>
	.practice-container {
		min-height: 100vh;
		background: #f5f5f5;
		display: flex;
		flex-direction: column;
	}

	.progress-bar {
		background: #fff;
		padding: 20rpx 30rpx;
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.progress-info {
		display: flex;
		justify-content: space-between;
		margin-bottom: 16rpx;
	}

	.progress-text {
		font-size: 26rpx;
		color: #333;
	}

	.progress-percent {
		font-size: 26rpx;
		color: #007AFF;
		font-weight: bold;
	}

	.progress-track {
		height: 8rpx;
		background: #e5e5e5;
		border-radius: 4rpx;
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, #007AFF, #00C6FF);
		border-radius: 4rpx;
		transition: width 0.3s;
	}

	.question-area {
		flex: 1;
		padding: 20rpx;
	}

	.question-card {
		background: #fff;
		border-radius: 16rpx;
		padding: 30rpx;
		box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
	}

	.question-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;
	}

	.question-difficulty {
		padding: 8rpx 20rpx;
		border-radius: 8rpx;
		font-size: 24rpx;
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

	.question-category {
		font-size: 22rpx;
		color: #007AFF;
		background: #e3f2fd;
		padding: 6rpx 16rpx;
		border-radius: 6rpx;
	}

	.question-content {
		margin-bottom: 40rpx;
	}

	.content-text {
		font-size: 32rpx;
		color: #333;
		line-height: 1.8;
	}

	.options-area {
		display: flex;
		flex-direction: column;
		gap: 20rpx;
	}

	.option-item {
		display: flex;
		align-items: center;
		padding: 24rpx;
		border: 2rpx solid #e5e5e5;
		border-radius: 12rpx;
		transition: all 0.3s;
	}

	.option-item.selected {
		border-color: #007AFF;
		background: #f0f7ff;
	}

	.option-item.correct {
		border-color: #07C160;
		background: #e8f5e9;
	}

	.option-item.wrong {
		border-color: #F44336;
		background: #ffebee;
	}

	.option-badge {
		width: 56rpx;
		height: 56rpx;
		background: #f5f5f5;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
		margin-right: 20rpx;
	}

	.option-item.selected .option-badge {
		background: #007AFF;
		color: #fff;
	}

	.option-item.correct .option-badge {
		background: #07C160;
		color: #fff;
	}

	.option-item.wrong .option-badge {
		background: #F44336;
		color: #fff;
	}

	.option-text {
		flex: 1;
		font-size: 28rpx;
		color: #333;
	}

	.analysis-area {
		margin-top: 40rpx;
		padding: 24rpx;
		background: #fff9e6;
		border-radius: 12rpx;
		border: 1rpx solid #ffe58f;
	}

	.analysis-header {
		display: flex;
		align-items: center;
		margin-bottom: 16rpx;
	}

	.analysis-icon {
		font-size: 32rpx;
		margin-right: 10rpx;
	}

	.analysis-title {
		font-size: 28rpx;
		font-weight: bold;
		color: #d48806;
	}

	.analysis-content {
		display: flex;
		flex-direction: column;
		gap: 10rpx;
	}

	.analysis-text {
		font-size: 26rpx;
		color: #333;
		font-weight: 500;
	}

	.analysis-detail {
		font-size: 26rpx;
		color: #666;
		line-height: 1.6;
	}

	.bottom-action {
		background: #fff;
		padding: 20rpx 30rpx;
		display: flex;
		gap: 20rpx;
		border-top: 1rpx solid #f0f0f0;
	}

	.btn-prev,
	.btn-next,
	.btn-finish {
		flex: 1;
		height: 88rpx;
		border-radius: 12rpx;
		font-size: 30rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		border: none;
	}

	.btn-prev {
		background: #f5f5f5;
		color: #333;
	}

	.btn-next,
	.btn-finish {
		background: #007AFF;
		color: #fff;
	}

	.btn-action {
		flex: 2;
		height: 88rpx;
		background: #07C160;
		color: #fff;
		border-radius: 12rpx;
		font-size: 30rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		border: none;
	}

	.btn-action[disabled] {
		background: #99CCFF;
	}
</style>