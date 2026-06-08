/**
 * task.js - 任务相关 API
 * 任务的增删改查、完成/验证
 */

import request from './request'

// 获取任务列表
export const getTasks = (params) => {
  return request.get('/tasks', { params })
  // params: { status?, type?, page?, limit? }
}

// 获取单个任务详情
export const getTaskById = (taskId) => {
  return request.get(`/tasks/${taskId}`)
}

// 创建任务（家长）
export const createTask = (data) => {
  return request.post('/tasks', data)
  // data: { title, description?, type, due_date?, points?, child_id? }
}

// 更新任务
export const updateTask = (taskId, data) => {
  return request.put(`/tasks/${taskId}`, data)
}

// 删除任务
export const deleteTask = (taskId) => {
  return request.delete(`/tasks/${taskId}`)
}

// 开始任务（孩子）
export const startTask = (taskId) => {
  return request.post(`/tasks/${taskId}/start`)
}

// 完成任务（孩子提交完成）
export const completeTask = (taskId, data) => {
  return request.post(`/tasks/${taskId}/complete`, data)
  // data: { proof? } - 完成证明（图片URL等）
}

// 验证任务（家长审核）
export const verifyTask = (taskId, data) => {
  return request.post(`/tasks/${taskId}/verify`, data)
  // data: { approved: boolean, feedback? }
}

// 获取孩子的任务统计
export const getTaskStats = (childId) => {
  return request.get(`/tasks/stats`, { params: { child_id: childId } })
}
