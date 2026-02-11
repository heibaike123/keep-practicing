/**
 * 答题记录相关API
 */

/**
 * 提交答题
 */
export const submitAnswer = (data) => {
  return uni.request({
    url: '/api/answer/submit',
    method: 'POST',
    data
  })
}

/**
 * 获取用户的答题记录
 */
export const getUserAnswers = (userId) => {
  return uni.request({
    url: `/api/answer/user/${userId}`,
    method: 'GET'
  })
}

/**
 * 获取用户答题统计
 */
export const getUserStatistics = (userId) => {
  return uni.request({
    url: `/api/answer/user/${userId}/statistics`,
    method: 'GET'
  })
}

/**
 * 获取用户特定难度的正确率
 */
export const getUserAccuracy = (userId, difficulty) => {
  return uni.request({
    url: `/api/answer/user/${userId}/accuracy/${difficulty}`,
    method: 'GET'
  })
}

/**
 * 随机练习题目（不记录答题）
 */
export const getPracticeQuestions = (limit = 10) => {
  return uni.request({
    url: `/api/answer/practice/random?limit=${limit}`,
    method: 'GET'
  })
}

/**
 * 根据条件随机练习题目
 */
export const getPracticeQuestionsByFilter = (params) => {
  const { difficulty, category, limit = 10 } = params
  let url = `/api/answer/practice/filter?limit=${limit}`
  if (difficulty) url += `&difficulty=${difficulty}`
  if (category) url += `&category=${encodeURIComponent(category)}`

  return uni.request({
    url,
    method: 'GET'
  })
}

/**
 * 获取错题练习题目
 */
export const getWrongQuestions = (userId, limit = 10) => {
  return uni.request({
    url: `/api/answer/practice/wrong/${userId}?limit=${limit}`,
    method: 'GET'
  })
}

/**
 * 获取错题练习题目
 */
export const getWrongQuestions = (userId, limit = 10) => {
  return uni.request({
    url: `/api/answer/practice/wrong/${userId}?limit=${limit}`,
    method: 'GET'
  })
}
