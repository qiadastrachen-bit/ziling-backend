/**
 * point.js - 积分相关 API
 * 查询积分余额、明细、赚取/消费积分
 */

import request from './request'

// 获取当前用户积分余额
export const getPoints = () => {
  return request.get('/points')
}

// 获取积分明细（带分页）
export const getPointHistory = (params) => {
  return request.get('/points/history', { params })
  // params: { page?, limit?, action? }
}

// 赚取积分（完成任务奖励）
export const earnPoints = (data) => {
  return request.post('/points/earn', data)
  // data: { amount, reason, task_id? }
}

// 消费积分（兑换奖励）
export const spendPoints = (data) => {
  return request.post('/points/spend', data)
  // data: { amount, reason, reward_id? }
}

// TODO: 后端暂未提供以下接口，如需实现需补充
// - 积分排行榜：GET /api/points/ranking
// - 积分兑换奖励：POST /api/points/exchange
