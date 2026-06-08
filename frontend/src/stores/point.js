/**
 * point.js - 积分 Store
 * 管理积分余额、明细
 */

import { defineStore } from 'pinia'
import { getPoints, getPointHistory, earnPoints, spendPoints } from '@/api/point'

export const usePointStore = defineStore('point', {
  state: () => ({
    balance: 0,
    history: [],
    loading: false,
    error: null
  }),

  getters: {
    // 总赚取
    totalEarned: (state) => {
      return state.history
        .filter(h => h.action === 'earn' || h.action === 'reward')
        .reduce((sum, h) => sum + h.amount, 0)
    },

    // 总消费
    totalSpent: (state) => {
      return state.history
        .filter(h => h.action === 'spend')
        .reduce((sum, h) => sum + h.amount, 0)
    }
  },

  actions: {
    // 获取积分余额
    async fetchPoints() {
      this.loading = true
      this.error = null
      try {
        const data = await getPoints()
        this.balance = data.balance || 0
        return data
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    // 获取积分明细
    async fetchHistory(params = {}) {
      this.loading = true
      try {
        const history = await getPointHistory(params)
        this.history = history
        return history
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    // 赚取积分
    async earn(amount, reason, taskId = null) {
      try {
        const data = await earnPoints({ amount, reason, task_id: taskId })
        this.balance = data.balance || this.balance + amount
        // 刷新明细
        await this.fetchHistory()
        return data
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 消费积分
    async spend(amount, reason, rewardId = null) {
      try {
        const data = await spendPoints({ amount, reason, reward_id: rewardId })
        this.balance = data.balance || this.balance - amount
        // 刷新明细
        await this.fetchHistory()
        return data
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 清除积分数据（登出时）
    clearPoints() {
      this.balance = 0
      this.history = []
    }
  }
})
