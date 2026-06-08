/**
 * teams.js - 团队管理 Store
 * 使用 localStorage 持久化
 * 与个人任务 Store 独立
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useScheduleStore } from './schedule.js'

const TEAMS_STORAGE_KEY = 'ziling_teams'
const TEAMS_USER_KEY = 'ziling_teams_user'  // 记录上次访问的用户名

// 获取当前用户名（从正确的 localStorage key 读取）
function getCurrentUser() {
  try {
    const data = localStorage.getItem('zl_user')
    if (!data) return 'guest'
    const user = JSON.parse(data)
    return user.username || 'guest'
  } catch {
    return 'guest'
  }
}

// 动态获取默认团队（每次调用都重新计算当前用户名）
function getDefaultTeams() {
  return getCurrentUser() === '我恨UI' ? [
    {
      id: 'team_demo',
      name: '王之故乡',
      description: '智能开源硬件基础',
      slogan: '分别各自为主，合同天下无双',
      inviteCode: '123456',
      members: [
        { id: 'm1', name: '我恨UI', role: '组长+后端' },
        { id: 'm2', name: '郭定夺', role: '宠物' },
        { id: 'm3', name: '甘乐乐', role: 'UI' },
        { id: 'm4', name: '孙子儒', role: '硬件' },
        { id: 'm5', name: '杨舒惠', role: '统筹' }
      ],
      tasks: [],
      createdAt: new Date().toISOString()
    }
  ] : []
}

// 从 localStorage 读取
function loadFromStorage() {
  try {
    const savedUser = localStorage.getItem(TEAMS_USER_KEY)
    const currentUser = getCurrentUser()

    // 用户名变了，清空旧数据，重新走 DEFAULT_TEAMS 逻辑
    if (savedUser && savedUser !== currentUser) {
      localStorage.removeItem(TEAMS_STORAGE_KEY)
      return getDefaultTeams()
    }

    const data = localStorage.getItem(TEAMS_STORAGE_KEY)
    if (!data) return getDefaultTeams()
    return JSON.parse(data)
  } catch {
    return getDefaultTeams()
  }
}

// 保存到 localStorage
function saveToStorage(teams) {
  localStorage.setItem(TEAMS_STORAGE_KEY, JSON.stringify(teams))
  // 同时存当前用户名，用于检测用户变化
  localStorage.setItem(TEAMS_USER_KEY, getCurrentUser())
}

export const useTeamsStore = defineStore('teams', () => {
  // State
  const teams = ref(loadFromStorage())
  const showCreateForm = ref(false)
  const showJoinForm = ref(false)
  const currentTeam = ref(null)
  const currentView = ref('list') // 'list' | 'detail' | 'members' | 'tasks'

  // Getters
  const teamCount = computed(() => teams.value.length)

  const currentTeamTasks = computed(() => {
    if (!currentTeam.value) return []
    return currentTeam.value.tasks || []
  })

  // Actions
  function createTeam(formData) {
    // 生成6位数字邀请码
    const inviteCode = String(Math.floor(100000 + Math.random() * 900000))

    const newTeam = {
      id: 'team_' + Date.now(),
      ...formData,
      inviteCode: inviteCode,
      members: formData.members || [
        { id: 'm_' + Date.now(), name: getCurrentUser(), role: '组长' }
      ],
      tasks: [],
      createdAt: new Date().toISOString()
    }
    teams.value.unshift(newTeam)
    saveToStorage(teams.value)
    return newTeam
  }

  function updateTeam(teamId, updates) {
    const index = teams.value.findIndex(t => t.id === teamId)
    if (index !== -1) {
      teams.value[index] = {
        ...teams.value[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
      saveToStorage(teams.value)
    }
  }

  function deleteTeam(teamId) {
    teams.value = teams.value.filter(t => t.id !== teamId)
    saveToStorage(teams.value)
  }

  function findTeamByInviteCode(code) {
    return teams.value.find(t => t.inviteCode === code)
  }

  function joinTeam(teamId) {
    const team = teams.value.find(t => t.id === teamId)
    if (team) {
      const currentUser = getCurrentUser()
      const alreadyMember = team.members.find(m => m.name === currentUser)
      if (!alreadyMember) {
        team.members.push({
          id: 'm_' + Date.now(),
          name: currentUser,
          role: '成员'
        })
        saveToStorage(teams.value)
      }
    }
  }

  function addTeamTask(teamId, taskData) {
    const team = teams.value.find(t => t.id === teamId)
    if (team) {
      const newTask = {
        id: 'team_task_' + Date.now(),
        ...taskData,
        completed: false,
        createdAt: new Date().toISOString()
      }
      team.tasks.push(newTask)
      saveToStorage(teams.value)
      return newTask
    }
  }

  function syncTaskToPersonal(taskData) {
    const scheduleStore = useScheduleStore()
    scheduleStore.addTask({
      ...taskData,
      type: 'personal',
      fromTeam: currentTeam.value?.name || ''
    })
  }

  function openTeam(team) {
    currentTeam.value = team
    currentView.value = 'detail'
  }

  function closeTeam() {
    currentTeam.value = null
    currentView.value = 'list'
  }

  function openMembers() {
    currentView.value = 'members'
  }

  function openTasks() {
    currentView.value = 'tasks'
  }

  function closeDetail() {
    currentView.value = 'list'
    currentTeam.value = null
  }

  function copyInviteCode(code) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code)
      alert('邀请码已复制：' + code)
    } else {
      prompt('邀请码（长按复制）', code)
    }
  }

  return {
    teams,
    currentTeam,
    currentView,
    showCreateForm,
    showJoinForm,
    teamCount,
    currentTeamTasks,
    createTeam,
    updateTeam,
    deleteTeam,
    findTeamByInviteCode,
    joinTeam,
    addTeamTask,
    syncTaskToPersonal,
    openTeam,
    closeTeam,
    openMembers,
    openTasks,
    closeDetail,
    copyInviteCode
  }
})
