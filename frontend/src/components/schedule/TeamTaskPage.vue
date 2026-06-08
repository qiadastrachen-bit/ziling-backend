<template>
  <div class="team-task-page">
    <!-- 顶部导航 -->
    <div class="page-header">
      <button class="back-btn" @click="$emit('close')">
        <ChevronLeftIcon :size="24" />
      </button>
      <h3 class="page-title">团队任务</h3>
      <div class="header-spacer"></div>
    </div>
    
    <!-- 分区标题：今日任务 -->
    <div class="section-title">今日任务</div>
    <TaskCard
      v-for="task in todayTasks"
      :key="task.id"
      :task="task"
      @checkin="handleCheckIn(task)"
      @delete="handleDelete(task)"
      @sync="handleSync(task)"
    />
    <EmptyState v-if="!todayTasks.length" message="暂无今日任务" />
    
    <!-- 分区标题：本周任务 -->
    <div class="section-title">本周任务</div>
    <TaskCard
      v-for="task in weekTasks"
      :key="task.id"
      :task="task"
      @checkin="handleCheckIn(task)"
      @delete="handleDelete(task)"
      @sync="handleSync(task)"
    />
    <EmptyState v-if="!weekTasks.length" message="暂无本周任务" />
    
    <!-- 打卡弹窗 -->
    <CheckInTimer
      v-if="activeTask"
      :task="activeTask"
      @close="activeTask = null"
      @complete="handleComplete"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ChevronLeft } from 'lucide-vue-next'
import { useTeamsStore } from '@/stores/teams.js'
import TaskCard from './TaskCard.vue'
import CheckInTimer from './CheckInTimer.vue'
import EmptyState from './EmptyState.vue'

const ChevronLeftIcon = ChevronLeft

const props = defineProps({
  team: { type: Object, required: true }
})

const emit = defineEmits(['close'])
const store = useTeamsStore()
const activeTask = ref(null)

const todayTasks = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return props.team.tasks?.filter(t => t.date === today) || []
})

const weekTasks = computed(() => {
  const today = new Date()
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - today.getDay())
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 7)
  
  return props.team.tasks?.filter(t => {
    const taskDate = new Date(t.date)
    return taskDate >= weekStart && taskDate < weekEnd && !todayTasks.value.includes(t)
  }) || []
})

function handleCheckIn(task) {
  activeTask.value = task
}

function handleDelete(task) {
  const index = props.team.tasks.findIndex(t => t.id === task.id)
  if (index !== -1) {
    props.team.tasks.splice(index, 1)
    store.updateTeam(props.team.id, { tasks: props.team.tasks })
  }
}

function handleSync(task) {
  store.syncTaskToPersonal(task)
}

function handleComplete(task) {
  task.completed = true
  store.updateTeam(props.team.id, { tasks: props.team.tasks })
  activeTask.value = null
}
</script>

<style scoped>
.team-task-page {
  padding: var(--zl-space-md);
  min-height: 100vh;
  background: var(--zl-bg);
}

.page-header {
  display: flex;
  align-items: center;
  padding: var(--zl-space-md) 0;
  margin-bottom: var(--zl-space-lg);
}

.back-btn {
  width: 44px;
  height: 44px;
  border: none;
  background: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--zl-text-primary);
  border-radius: var(--zl-radius-full);
  transition: background var(--zl-transition-fast);
}

.back-btn:active {
  background: var(--zl-border);
}

.page-title {
  flex: 1;
  text-align: center;
  font-size: var(--zl-font-lg);
  font-weight: 600;
  color: var(--zl-text-primary);
  margin: 0;
}

.header-spacer {
  width: 32px;
}

.section-title {
  font-size: var(--zl-font-base);
  font-weight: 600;
  color: var(--zl-text-primary);
  margin: var(--zl-space-lg) 0 var(--zl-space-md);
}
</style>
