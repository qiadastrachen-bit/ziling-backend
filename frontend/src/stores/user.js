/**
 * user.js - 用户 Store
 * 管理用户信息、登录状态、Token
 */

import { defineStore } from 'pinia'
import { login as apiLogin, register as apiRegister, getCurrentUser } from '@/api/auth'
import { STORAGE_KEYS } from '@/config/constants'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem(STORAGE_KEYS.TOKEN) || '',
    user: JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null'),
    isLoggedIn: !!localStorage.getItem(STORAGE_KEYS.TOKEN)
  }),

  getters: {
    userId: (state) => state.user?.id || null,
    username: (state) => state.user?.username || '',
    userRole: (state) => state.user?.role || 'child',
    isParent: (state) => state.user?.role === 'parent',
    isChild: (state) => state.user?.role === 'child'
  },

  actions: {
    // 登录
    async login(username, password) {
      try {
        // 后端 login API 要求字段名为 email，不是 username
        const data = await apiLogin({ email: username, password })
        this.token = data.token
        this.user = data.user
        this.isLoggedIn = true

        // 持久化
        localStorage.setItem(STORAGE_KEYS.TOKEN, data.token)
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data.user))

        return data
      } catch (error) {
        throw error
      }
    },

    // 注册
    async register(username, password, role = 'child') {
      try {
        const data = await apiRegister({ username, password, role })
        this.token = data.token
        this.user = data.user
        this.isLoggedIn = true

        // 持久化
        localStorage.setItem(STORAGE_KEYS.TOKEN, data.token)
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data.user))

        return data
      } catch (error) {
        throw error
      }
    },

    // 登出
    logout() {
      this.token = ''
      this.user = null
      this.isLoggedIn = false

      // 清除持久化
      localStorage.removeItem(STORAGE_KEYS.TOKEN)
      localStorage.removeItem(STORAGE_KEYS.USER)
    },

    // 获取当前用户信息
    async fetchCurrentUser() {
      try {
        const user = await getCurrentUser()
        this.user = user
        this.isLoggedIn = true
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
        return user
      } catch (error) {
        this.logout()
        throw error
      }
    }
  }
})
