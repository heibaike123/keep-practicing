import { createStore } from 'vuex'

export default createStore({
  state: {
    token: uni.getStorageSync('token') || '',
    userInfo: uni.getStorageSync('userInfo') || null,
    questionList: [], // 答题列表
    currentQuestionIndex: 0, // 当前题目索引
    practiceAnswers: {} // 练习答案
  },
  mutations: {
    setToken(state, token) {
      state.token = token
      uni.setStorageSync('token', token)
    },
    setUserInfo(state, userInfo) {
      state.userInfo = userInfo
      uni.setStorageSync('userInfo', userInfo)
    },
    logout(state) {
      state.token = ''
      state.userInfo = null
      uni.removeStorageSync('token')
      uni.removeStorageSync('userInfo')
    },
    setQuestionList(state, list) {
      state.questionList = list
    },
    setCurrentQuestionIndex(state, index) {
      state.currentQuestionIndex = index
    },
    setPracticeAnswer(state, { index, answer }) {
      state.practiceAnswers[index] = answer
    },
    clearPractice(state) {
      state.questionList = []
      state.currentQuestionIndex = 0
      state.practiceAnswers = {}
    }
  },
  getters: {
    isLoggedIn: state => !!state.token,
    user: state => state.userInfo,
    currentQuestion: state => state.questionList[state.currentQuestionIndex],
    answeredCount: state => Object.keys(state.practiceAnswers).length,
    totalCount: state => state.questionList.length
  },
  actions: {
    async login({ commit }, { username, password }) {
      try {
        const res = await uni.request({
          url: '/api/user/login',
          method: 'POST',
          data: { username, password }
        })
        if (res.code === 200 && res.data) {
          commit('setToken', res.data.data.token || 'logged_in')
          commit('setUserInfo', res.data.data)
          return { success: true }
        }
        return { success: false, message: res.data.message }
      } catch (error) {
        return { success: false, message: '登录失败' }
      }
    },
    async register({ commit }, userData) {
      try {
        const res = await uni.request({
          url: '/api/user/register',
          method: 'POST',
          data: userData
        })
        if (res.code === 200 && res.data) {
          return { success: true, data: res.data.data }
        }
        return { success: false, message: res.data.message }
      } catch (error) {
        return { success: false, message: '注册失败' }
      }
    },
    logout({ commit }) {
      commit('logout')
      uni.reLaunch({
        url: '/pages/login/index'
      })
    }
  }
})
