/**
 * pet.js - 宠物相关 API
 * 获取/创建/更新宠物信息
 */

import request from './request'

// 获取当前用户的宠物
export const getMyPet = () => {
  return request.get('/pets/mine')
}

// 获取指定用户的宠物（查看他人宠物）
export const getPetByUserId = (userId) => {
  return request.get(`/pets/${userId}`)
}

// 创建/初始化宠物
export const createPet = (data) => {
  return request.post('/pets', data)
  // data: { name, type?, personality? }
}

// 更新宠物信息
export const updatePet = (petId, data) => {
  return request.put(`/pets/${petId}`, data)
  // data: { name?, personality?, level?, exp? }
}

// 喂养宠物（增加亲密值）
export const feedPet = (petId) => {
  return request.post(`/pets/${petId}/feed`)
}

// 获取宠物等级进度
export const getPetProgress = (petId) => {
  return request.get(`/pets/${petId}/progress`)
}
