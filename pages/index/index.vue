<template>
	<view class="home-container">
		<!-- 用户信息卡片 -->
		<view class="user-card" @click="goToProfile">
			<view class="user-avatar">
				<text
					class="avatar-text">{{ userInfo.nickname ? userInfo.nickname.charAt(0).toUpperCase() : 'U' }}</text>
			</view>
			<view class="user-info">
				<text class="user-name">{{ userInfo.nickname || '用户' + userInfo.id }}</text>
				<text class="user-motto">每天进步一点点</text>
			</view>
			<view class="arrow-icon">
				<text class="arrow">></text>
			</view>
		</view>

		<!-- 统计卡片 -->
		<view class="stats-card">
			<view class="stats-title">学习统计</view>
			<view class="stats-grid">
				<view class="stats-item" @click="goToStatistics">
					<text class="stats-value">{{ statistics.totalCount || 0 }}</text>
					<text class="stats-label">答题总数</text>
				</view>
				<view class="stats-item" @click="goToStatistics">
					<text class="stats-value">{{ statistics.correctCount || 0 }}</text>
					<text class="stats-label">正确数量</text>
				</view>
				<view class="stats-item" @click="goToStatistics">
					<text class="stats-value">{{ statistics.overallAccuracy || '0%' }}</text>
					<text class="stats-label">正确率</text>
				</view>
			</view>
		</view>

		<!-- 快速开始 -->
		<view class="section-title">快速开始</view>

		<view class="quick-actions">
			<view class="action-card" @click="startRandomPractice">
				<view class="action-icon random">
					<text class="icon-text">随机</text>
				</view>
				<view class="action-content">
					<text class="action-title">随机练习</text>
					<text class="action-desc">随机抽取题目进行练习</text>
				</view>
			</view>

			<view class="action-card" @click="startWrongPractice">
				<view class="action-icon wrong">
					<text class="icon-text">错题</text>
				</view>
				<view class="action-content">
					<text class="action-title">错题练习</text>
					<text class="action-desc">练习之前答错的题目</text>
				</view>
			</view>

			<view class="action-card" @click="goToQuestionList">
				<view class="action-icon list">
					<text class="icon-text">题库</text>
				</view>
				<view class="action-content">
					<text class="action-title">题库浏览</text>
					<text class="action-desc">查看所有题目</text>
				</view>
			</view>

			<view class="action-card" @click="goToHistory">
				<view class="action-icon history">
					<text class="icon-text">记录</text>
				</view>
				<view class="action-content">
					<text class="action-title">答题记录</text>
					<text class="action-desc">查看历史答题情况</text>
				</view>
			</view>
		</view>

		<!-- 难度选择 -->
		<view class="section-title">按难度练习</view>

		<view class="difficulty-list">
			<view class="difficulty-item" @click="startPractice(1)">
				<view class="diff-left">
					<view class="diff-badge easy">简单</view>
					<text class="diff-desc">适合入门学习</text>
				</view>
				<view class="diff-arrow">></view>
			</view>

			<view class="difficulty-item" @click="startPractice(2)">
				<view class="diff-left">
					<view class="diff-badge medium">中等</view>
					<text class="diff-desc">巩固基础知识</text>
				</view>
				<view class="diff-arrow">></view>
			</view>

			<view class="difficulty-item" @click="startPractice(3)">
				<view class="diff-left">
					<view class="diff-badge hard">困难</view>
					<text class="diff-desc">挑战高难度题目</text>
				</view>
				<view class="diff-arrow">></view>
			</view>
		</view>
	</view>
</template>

<script>
import {answer} from '@/api'

export default {
		data() {
			return {
				userInfo: {},
				statistics: {
					totalCount: 0,
					correctCount: 0,
					overallAccuracy: '0%'
				},
				questionCount: 0
			}
		},
		onShow() {
			this.loadUserInfo()
			this.loadStatistics()
			this.loadQuestionCount()
		},
		onPullDownRefresh() {
			this.loadStatistics()
			this.loadQuestionCount()
			uni.stopPullDownRefresh()
		},
		methods: {
			loadUserInfo() {
				const userData = uni.getStorageSync('userInfo')
				if (userData) {
					this.userInfo = userData
				}
			},

			async loadStatistics() {
				if (!this.userInfo.id) return

				try {
					const res = await answer.getUserStatistics(this.userInfo.id)
					// 优化思路：逐层空值校验 + 逻辑简化 + 语义化
					if (res?.data?.code === 200) {
						// 确保 statistics 始终是对象类型，避免赋值为 undefined/null
						this.statistics = res.data.data ?? {};
					}
				} catch (error) {
					console.error('获取统计信息失败：', error)
				}
			},

			async loadQuestionCount() {
				try {
					const res = await uni.request({
						url: '/api/question/count',
						method: 'GET'
					})
					if (res?.data?.code === 200) {
						this.questionCount = res.data.data || 0
					}
				} catch (error) {
					console.error('获取题目数量失败：', error)
				}
			},

			goToProfile() {
				uni.switchTab({
					url: '/pages/profile/index'
				})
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
				uni.switchTab({
					url: '/pages/question/list'
				})
			},

			async startRandomPractice() {
				uni.showLoading({
					title: '加载中...'
				})

				try {
					const res = await answer.getPracticeQuestions(10)
					if (res?.data?.code === 200) {
						const questions = res.data.data || []
						if (questions.length === 0) {
							uni.showToast({
								title: '暂无可练习的题目',
								icon: 'none'
							})
							return
						}
						// 保存到全局状态
						this.$store.commit('setQuestionList', questions)
						this.$store.commit('clearPractice')

						// H5 下持久化到本地
						uni.setStorageSync('questionList', questions)

						uni.hideLoading()
						uni.navigateTo({
							url: '/pages/question/practice'
						})
					}
				} catch (error) {
					uni.hideLoading()
					console.error('获取随机题目失败：', error)
					uni.showToast({
						title: '获取题目失败',
						icon: 'none'
					})
				}
			},

			async startWrongPractice() {
				if (!this.userInfo.id) {
					uni.showToast({
						title: '请先登录',
						icon: 'none'
					})
					return
				}

				uni.showLoading({
					title: '加载中...'
				})

				try {
					const res = await answer.getWrongQuestions(this.userInfo.id, 10)
					if (res?.data?.code === 200) {
						const questions = res.data.data || []
						if (questions.length === 0) {
							uni.showToast({
								title: '暂无错题,继续加油!',
								icon: 'none'
							})
							return
						}
						// 保存到全局状态
						this.$store.commit('clearPractice')
						this.$store.commit('setQuestionList', questions)

						// H5 下持久化到本地
						uni.setStorageSync('questionList', questions)

						uni.hideLoading()
						uni.navigateTo({
							url: '/pages/question/practice'
						})
					}
				} catch (error) {
					uni.hideLoading()
					console.error('获取错题失败：', error)
					uni.showToast({
						title: '获取错题失败',
						icon: 'none'
					})
				}
			},

			async startPractice(difficulty) {
				uni.showLoading({
					title: '加载中...'
				})

				try {
					const res = await answer.getPracticeQuestionsByFilter({
						difficulty,
						limit: 10
					})
					if (res?.data?.code === 200) {
						const questions = res.data.data || []
						if (questions.length === 0) {
							uni.showToast({
								title: '该难度暂无题目',
								icon: 'none'
							})
							return
						}
						// 保存到全局状态
						this.$store.commit('clearPractice')
            this.$store.commit('setQuestionList', questions)

						uni.hideLoading()
						uni.navigateTo({
							url: '/pages/question/practice'
						})
					}
				} catch (error) {
					uni.hideLoading()
					console.error('获取题目失败：', error)
					uni.showToast({
						title: '获取题目失败',
						icon: 'none'
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.home-container {
		padding: 20rpx;
	}

	.user-card {
		background: linear-gradient(135deg, #007AFF 0%, #00C6FF 100%);
		border-radius: 24rpx;
		padding: 40rpx;
		display: flex;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.user-avatar {
		width: 100rpx;
		height: 100rpx;
		background: rgba(255, 255, 255, 0.2);
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		margin-right: 24rpx;
	}

	.avatar-text {
		font-size: 40rpx;
		color: #fff;
		font-weight: bold;
	}

	.user-info {
		flex: 1;
	}

	.user-name {
		font-size: 36rpx;
		color: #fff;
		font-weight: bold;
		display: block;
	}

	.user-motto {
		font-size: 24rpx;
		color: rgba(255, 255, 255, 0.8);
		margin-top: 8rpx;
		display: block;
	}

	.arrow {
		color: rgba(255, 255, 255, 0.6);
		font-size: 32rpx;
	}

	.stats-card {
		background: #fff;
		border-radius: 24rpx;
		padding: 30rpx;
		margin-bottom: 30rpx;
		box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
	}

	.stats-title {
		font-size: 30rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 30rpx;
	}

	.stats-grid {
		display: flex;
		justify-content: space-around;
	}

	.stats-item {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.stats-value {
		font-size: 48rpx;
		font-weight: bold;
		color: #007AFF;
	}

	.stats-label {
		font-size: 24rpx;
		color: #999;
		margin-top: 8rpx;
	}

	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		margin: 30rpx 0 20rpx;
	}

	.quick-actions {
		display: flex;
		flex-direction: column;
		gap: 20rpx;
	}

	.action-card {
		background: #fff;
		border-radius: 16rpx;
		padding: 30rpx;
		display: flex;
		align-items: center;
		box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
	}

	.action-icon {
		width: 80rpx;
		height: 80rpx;
		border-radius: 16rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		margin-right: 24rpx;
	}

	.action-icon.random {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}

	.action-icon.wrong {
		background: linear-gradient(135deg, #f5576c 0%, #f093fb 100%);
	}

	.action-icon.list {
		background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
	}

	.action-icon.history {
		background: linear-gradient(135deg, #fc4a1a 0%, #f7b733 100%);
	}

	.icon-text {
		font-size: 24rpx;
		color: #fff;
		font-weight: bold;
	}

	.action-content {
		flex: 1;
	}

	.action-title {
		font-size: 30rpx;
		color: #333;
		font-weight: 500;
		display: block;
	}

	.action-desc {
		font-size: 24rpx;
		color: #999;
		margin-top: 6rpx;
		display: block;
	}

	.difficulty-list {
		background: #fff;
		border-radius: 16rpx;
		overflow: hidden;
	}

	.difficulty-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.difficulty-item:last-child {
		border-bottom: none;
	}

	.diff-left {
		display: flex;
		align-items: center;
	}

	.diff-badge {
		padding: 8rpx 20rpx;
		border-radius: 8rpx;
		font-size: 26rpx;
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

	.diff-desc {
		font-size: 26rpx;
		color: #999;
		margin-left: 20rpx;
	}

	.diff-arrow {
		color: #ccc;
		font-size: 28rpx;
	}
</style>