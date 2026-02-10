/**
 * 题目相关API
 */

/**
 * 获取所有题目
 */
export const getQuestionList = () => {
  return uni.request({
    url: '/api/question/list',
    method: 'GET'
  })
}

/**
 * 根据ID获取题目
 */
export const getQuestionById = (id) => {
  return uni.request({
    url: `/api/question/${id}`,
    method: 'GET'
  })
}

/**
 * 根据难度获取题目
 */
export const getQuestionsByDifficulty = (difficulty) => {
  return uni.request({
    url: `/api/question/difficulty/${difficulty}`,
    method: 'GET'
  })
}

/**
 * 根据分类获取题目
 */
export const getQuestionsByCategory = (category) => {
  return uni.request({
    url: `/api/question/category/${category}`,
    method: 'GET'
  })
}

/**
 * 随机获取题目（刷题练习）
 */
export const getRandomQuestions = (limit = 10) => {
  return uni.request({
    url: `/api/question/random?limit=${limit}`,
    method: 'GET'
  })
}

/**
 * 根据条件随机获取题目
 */
export const getRandomQuestionsByFilter = (params) => {
  const { difficulty, category, limit = 10 } = params
  let url = `/api/question/random/filter?limit=${limit}`
  if (difficulty) url += `&difficulty=${difficulty}`
  if (category) url += `&category=${encodeURIComponent(category)}`

  return uni.request({
    url,
    method: 'GET'
  })
}

/**
 * 获取题目总数
 */
export const getQuestionCount = () => {
  return uni.request({
    url: '/api/question/count',
    method: 'GET'
  })
}

/**
 * 添加题目
 */
export const addQuestion = (data) => {
  return uni.request({
    url: '/api/question',
    method: 'POST',
    data
  })
}

/**
 * 更新题目
 */
export const updateQuestion = (id, data) => {
  return uni.request({
    url: `/api/question/${id}`,
    method: 'PUT',
    data
  })
}

/**
 * 删除题目
 */
export const deleteQuestion = (id) => {
  return uni.request({
    url: `/api/question/${id}`,
    method: 'DELETE'
  })
}
