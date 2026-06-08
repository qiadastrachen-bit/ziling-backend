/**
 * schedule.js - 日程任务 Store
 * 使用 localStorage 持久化（MVP 方案）
 * 与现有的 task.js（家长-孩子任务系统）独立
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  isSameDay,
  matchesRecurrence,
  formatLocalDate
} from '@/utils/date'

const STORAGE_KEY = 'ziling_schedule_tasks'

// 默认初始化数据
const DEFAULT_TASKS = [
  {
    id: 'task_1',
    title: '晨起',
    date: '2026-06-08',
    startTime: '07:20',
    endTime: null,
    note: '',
    location: '',
    alarmEnabled: true,
    completed: true,
    type: 'personal',
    createdAt: '2026-06-08T00:00:00Z',
    updatedAt: '2026-06-08T00:00:00Z'
  },
  {
    id: 'task_2',
    title: '背单词（备战六级）',
    date: '2026-06-08',
    startTime: '18:40',
    endTime: '19:00',
    note: '',
    location: '',
    alarmEnabled: false,
    completed: false,
    type: 'personal',
    createdAt: '2026-06-08T00:00:00Z',
    updatedAt: '2026-06-08T00:00:00Z'
  },
  {
    id: 'task_3',
    title: '午休',
    date: '2026-06-08',
    startTime: '12:00',
    endTime: '12:40',
    note: '',
    location: '',
    alarmEnabled: false,
    completed: false,
    type: 'personal',
    createdAt: '2026-06-08T00:00:00Z',
    updatedAt: '2026-06-08T00:00:00Z'
  },
  {
    id: 'task_4',
    title: '跑步锻炼',
    date: '2026-06-08',
    startTime: '19:30',
    endTime: '20:30',
    note: '记得带水杯',
    location: '操场',
    alarmEnabled: false,
    completed: false,
    type: 'personal',
    createdAt: '2026-06-08T00:00:00Z',
    updatedAt: '2026-06-08T00:00:00Z'
  },
  {
    id: 'task_5',
    title: '去洗衣房',
    date: '2026-06-10',
    recurrence: '每周周三',
    startTime: null,
    endTime: null,
    note: '',
    location: '',
    alarmEnabled: false,
    completed: false,
    type: 'personal',
    createdAt: '2026-06-08T00:00:00Z',
    updatedAt: '2026-06-08T00:00:00Z'
  },
  {
    id: 'task_6',
    title: '倒垃圾',
    date: '2026-06-11',
    recurrence: '每周三，周五',
    startTime: null,
    endTime: null,
    note: '',
    location: '',
    alarmEnabled: false,
    completed: false,
    type: 'personal',
    createdAt: '2026-06-08T00:00:00Z',
    updatedAt: '2026-06-08T00:00:00Z'
  }
]

// 从 localStorage 读取
function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return DEFAULT_TASKS
    return JSON.parse(data)
  } catch {
    return DEFAULT_TASKS
  }
}

// 保存到 localStorage
function saveToStorage(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export const useScheduleStore = defineStore('schedule', () => {
  // State
  const tasks = ref(loadFromStorage())
  const currentView = ref('personal') // 'personal' | 'team'
  const showForm = ref(false)
  const editingTask = ref(null)
  const showTimer = ref(false)
  const timerTask = ref(null)

  // 日历相关 State
  const currentCalendarMonth = ref({
    year: new Date().getFullYear(),
    month: new Date().getMonth() // 0-indexed
  })
  const selectedDate = ref(formatLocalDate(new Date()))

  // Getters
  const todayTasks = computed(() => {
    const today = new Date()
    return tasks.value.filter(task => {
      if (task.type !== 'personal') return false
      const taskDate = new Date(task.date)
      if (isSameDay(taskDate, today)) return true
      if (matchesRecurrence(task.recurrence, today)) return true
      return false
    })
  })

  // 日历用：根据 currentCalendarMonth 过滤该月任务
  const monthTasks = computed(() => {
    const { year, month } = currentCalendarMonth.value
    return tasks.value.filter(task => {
      if (task.type !== 'personal') return false
      if (!task.date) return false
      const taskDate = new Date(task.date)
      return taskDate.getFullYear() === year && taskDate.getMonth() === month
    })
  })

  // 日历用：选中日期的任务列表（包含重复任务）
  const tasksForSelectedDate = computed(() => {
    const dateStr = selectedDate.value
    return tasks.value.filter(task => {
      if (task.type !== 'personal') return false
      if (task.date === dateStr) return true
      if (task.recurrence) {
        const d = new Date(dateStr)
        return matchesRecurrence(task.recurrence, d)
      }
      return false
    })
  })

  // 日历相关 Actions
  function goToPrevMonth() {
    const { year, month } = currentCalendarMonth.value
    if (month === 0) {
      currentCalendarMonth.value = { year: year - 1, month: 11 }
    } else {
      currentCalendarMonth.value = { year, month: month - 1 }
    }
  }

  function goToNextMonth() {
    const { year, month } = currentCalendarMonth.value
    if (month === 11) {
      currentCalendarMonth.value = { year: year + 1, month: 0 }
    } else {
      currentCalendarMonth.value = { year, month: month + 1 }
    }
  }

  function goToToday() {
    const now = new Date()
    currentCalendarMonth.value = {
      year: now.getFullYear(),
      month: now.getMonth()
    }
    selectedDate.value = formatLocalDate(now)
  }

  function selectDate(dateStr) {
    selectedDate.value = dateStr
  }

  // Actions
  function addTask(taskData) {
    const newTask = {
      id: 'task_' + Date.now(),
      ...taskData,
      type: 'personal',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    tasks.value.unshift(newTask)
    saveToStorage(tasks.value)
    return newTask
  }

  function updateTask(taskId, updates) {
    const index = tasks.value.findIndex(t => t.id === taskId)
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
      saveToStorage(tasks.value)
    }
  }

  function deleteTask(taskId) {
    tasks.value = tasks.value.filter(t => t.id !== taskId)
    saveToStorage(tasks.value)
  }

  function toggleComplete(taskId) {
    const task = tasks.value.find(t => t.id === taskId)
    if (task) {
      task.completed = !task.completed
      task.updatedAt = new Date().toISOString()
      saveToStorage(tasks.value)
    }
  }

  function openForm(task = null) {
    editingTask.value = task
    showForm.value = true
  }

  function closeForm() {
    showForm.value = false
    editingTask.value = null
  }

  function openTimer(task) {
    timerTask.value = task
    showTimer.value = true
  }

  function closeTimer() {
    showTimer.value = false
    timerTask.value = null
  }

  return {
    tasks,
    currentView,
    showForm,
    editingTask,
    showTimer,
    timerTask,
    // 日历相关
    currentCalendarMonth,
    selectedDate,
    todayTasks,
    monthTasks,
    tasksForSelectedDate,
    // 日历方法
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    selectDate,
    // 任务 CRUD
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    openForm,
    closeForm,
    openTimer,
    closeTimer
  }
})
