/**
 * task.js - 任务 Store
 * 管理任务列表、筛选、操作
 */

import { defineStore } from 'pinia'
import { getTasks, getTaskById, createTask, updateTask, deleteTask, startTask, completeTask, verifyTask } from '@/api/task'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [],
    currentTask: null,
    loading: false,
    error: null,
    filters: {
      status: '',
      type: '',
      page: 1,
      limit: 20
    }
  }),

  getters: {
    // 按状态筛选任务
    pendingTasks: (state) => state.tasks.filter(t => t.status === 'pending'),
    inProgressTasks: (state) => state.tasks.filter(t => t.status === 'in_progress'),
    completedTasks: (state) => state.tasks.filter(t => t.status === 'completed' || t.status === 'verified'),
    overdueTasks: (state) => state.tasks.filter(t => t.status === 'overdue'),

    // 任务统计
    taskStats: (state) => ({
      total: state.tasks.length,
      pending: state.tasks.filter(t => t.status === 'pending').length,
      inProgress: state.tasks.filter(t => t.status === 'in_progress').length,
      completed: state.tasks.filter(t => t.status === 'completed' || t.status === 'verified').length,
      overdue: state.tasks.filter(t => t.status === 'overdue').length
    })
  },

  actions: {
    // 获取任务列表
    async fetchTasks(params = {}) {
      this.loading = true
      this.error = null
      try {
        const filters = { ...this.filters, ...params }
        const tasks = await getTasks(filters)
        this.tasks = tasks
        return tasks
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    // 获取单个任务详情
    async fetchTaskById(taskId) {
      this.loading = true
      try {
        const task = await getTaskById(taskId)
        this.currentTask = task
        return task
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    // 创建任务（家长）
    async createTask(data) {
      try {
        const task = await createTask(data)
        this.tasks.unshift(task)
        return task
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 更新任务
    async updateTask(taskId, data) {
      try {
        const updated = await updateTask(taskId, data)
        const index = this.tasks.findIndex(t => t.id === taskId)
        if (index!== -1) {
          this.tasks[index] = updated
        }
        return updated
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 删除任务
    async deleteTask(taskId) {
      try {
        await deleteTask(taskId)
        this.tasks = this.tasks.filter(t => t.id!== taskId)
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 开始任务（孩子）
    async startTask(taskId) {
      try {
        const updated = await startTask(taskId)
        const index = this.tasks.findIndex(t => t.id === taskId)
        if (index!== -1) {
          this.tasks[index] = updated
        }
        return updated
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 完成任务（孩子提交）
    async completeTask(taskId, proof) {
      try {
        const updated = await completeTask(taskId, { proof })
        const index = this.tasks.findIndex(t => t.id === taskId)
        if (index!== -1) {
          this.tasks[index] = updated
        }
        return updated
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 验证任务（家长审核）
    async verifyTask(taskId, approved, feedback) {
      try {
        const updated = await verifyTask(taskId, { approved, feedback })
        const index = this.tasks.findIndex(t => t.id === taskId)
        if (index!== -1) {
          this.tasks[index] = updated
        }
        return updated
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // 设置筛选条件
    setFilters(filters) {
      this.filters = { ...this.filters, ...filters }
    },

    // 清除当前任务
    clearCurrentTask() {
      this.currentTask = null
    }
  }
})
