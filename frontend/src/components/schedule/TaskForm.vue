<template>
  <div class="task-form-overlay" @click.self="$emit('close')">
    <div class="task-form-modal">
      <!-- 标题栏：× | 标题 | 删除 + 复选框 -->
      <div class="form-header">
        <button class="header-btn close-btn" @click="$emit('close')">
          <XIcon :size="24" />
        </button>
        <h3 class="form-title">{{ form.title || '新建任务' }}</h3>
        <div class="header-actions">
          <span v-if="isEditing" class="delete-text" @click="$emit('delete', form.id)">删除</span>
          <div v-if="isEditing" class="header-checkbox" :class="{ checked: form.completed }" @click="toggleComplete">
            <CheckIcon v-if="form.completed" :size="14" />
          </div>
        </div>
      </div>

      <!-- 表单内容 -->
      <div class="form-body">
        <!-- 日期 -->
        <div class="form-field">
          <CalendarIcon :size="20" class="field-icon" />
          <input
            type="date"
            v-model="form.date"
            class="field-input"
          />
        </div>

        <!-- 时间（并排） -->
        <div class="form-row">
          <div class="form-field">
            <ClockIcon :size="20" class="field-icon" />
            <input
              type="time"
              v-model="form.startTime"
              class="field-input"
            />
          </div>
          <div class="form-field">
            <ClockIcon :size="20" class="field-icon" />
            <input
              type="time"
              v-model="form.endTime"
              class="field-input"
            />
          </div>
        </div>

        <!-- 备注 -->
        <div class="form-field">
          <FileTextIcon :size="20" class="field-icon" />
          <input
            type="text"
            v-model="form.note"
            placeholder="添加备注"
            class="field-input"
          />
        </div>

        <!-- 地点 -->
        <div class="form-field">
          <MapPinIcon :size="20" class="field-icon" />
          <input
            type="text"
            v-model="form.location"
            placeholder="添加地点"
            class="field-input"
          />
        </div>

        <!-- 闹铃 -->
        <div class="form-field alarm-field">
          <div class="alarm-left">
            <BellIcon :size="20" class="field-icon" />
            <span class="field-label">闹铃</span>
          </div>
          <ToggleSwitch v-model="form.alarmEnabled" />
        </div>
      </div>

      <!-- 底部按钮 -->
      <div class="form-footer">
        <button
          v-if="isEditing && !form.completed"
          class="zl-btn zl-btn--lg zl-btn--primary"
          style="width: 100%;"
          @click="$emit('checkin', form)"
        >
          前往打卡
        </button>
        <button
          v-else
          class="zl-btn zl-btn--lg zl-btn--primary"
          style="width: 100%;"
          @click="handleSubmit"
        >
          {{ isEditing ? '保存' : '确认' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'
import { X, Check, Calendar, Clock, FileText, MapPin, Bell } from 'lucide-vue-next'
import ToggleSwitch from './ToggleSwitch.vue'

const props = defineProps({
  task: { type: Object, default: null }
})

const emit = defineEmits(['close', 'submit', 'delete', 'checkin'])

const isEditing = computed(() => !!props.task)

const form = reactive({
  id: '',
  title: '',
  date: '',
  startTime: '',
  endTime: '',
  note: '',
  location: '',
  alarmEnabled: false,
  completed: false
})

watch(() => props.task, (newTask) => {
  if (newTask) {
    Object.assign(form, {
      id: newTask.id || '',
      title: newTask.title || '',
      date: newTask.date || '',
      startTime: newTask.startTime || '',
      endTime: newTask.endTime || '',
      note: newTask.note || '',
      location: newTask.location || '',
      alarmEnabled: newTask.alarmEnabled || false,
      completed: newTask.completed || false
    })
  } else {
    Object.assign(form, {
      id: '',
      title: '',
      date: '',
      startTime: '',
      endTime: '',
      note: '',
      location: '',
      alarmEnabled: false,
      completed: false
    })
  }
}, { immediate: true })

function toggleComplete() {
  form.completed = !form.completed
}

function handleSubmit() {
  const data = {
    title: form.title || '未命名任务',
    date: form.date,
    startTime: form.startTime,
    endTime: form.endTime,
    note: form.note,
    location: form.location,
    alarmEnabled: form.alarmEnabled,
    completed: form.completed
  }

  if (isEditing.value) {
    data.id = form.id
  }

  emit('submit', data)
}

const XIcon = X
const CheckIcon = Check
const CalendarIcon = Calendar
const ClockIcon = Clock
const FileTextIcon = FileText
const MapPinIcon = MapPin
const BellIcon = Bell
</script>

<style scoped>
.task-form-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--zl-space-4);
}

.task-form-modal {
  background: var(--zl-bg);
  border-radius: var(--zl-radius-lg);
  width: 100%;
  max-width: 400px;
  max-height: 90vh;
  overflow-y: auto;
}

.form-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--zl-space-4) var(--zl-space-4) var(--zl-space-3);
}

.header-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: var(--zl-text-secondary);
  cursor: pointer;
  border-radius: var(--zl-radius-full);
  transition: background var(--zl-transition-fast);
}

.header-btn:active {
  background: var(--zl-border);
}

.form-title {
  font-size: var(--zl-font-lg);
  font-weight: var(--zl-weight-medium);
  color: var(--zl-text-primary);
  flex: 1;
  text-align: center;
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--zl-space-2);
  min-width: 44px;
  justify-content: flex-end;
}

.delete-text {
  font-size: var(--zl-font-sm);
  color: var(--zl-error);
  cursor: pointer;
}

.header-checkbox {
  width: 22px;
  height: 22px;
  border: 2px solid var(--zl-border);
  border-radius: var(--zl-radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  color: white;
  transition: all var(--zl-transition-fast);
}

.header-checkbox.checked {
  background: var(--zl-brand);
  border-color: var(--zl-brand);
}

.form-body {
  padding: var(--zl-space-3) var(--zl-space-4);
  display: flex;
  flex-direction: column;
  gap: var(--zl-space-3);
}

.form-row {
  display: flex;
  gap: var(--zl-space-3);
}

.form-row .form-field {
  flex: 1;
}

.form-field {
  display: flex;
  align-items: center;
  gap: var(--zl-space-2);
  padding: 0 var(--zl-space-3);
  height: var(--zl-input-height-lg);
  background: var(--zl-surface);
  border-radius: var(--zl-radius-md);
  border: 1px solid var(--zl-border);
  transition: border-color var(--zl-transition-fast);
}

.form-field:focus-within {
  border-color: var(--zl-brand);
}

.field-icon {
  color: var(--zl-text-hint);
  flex-shrink: 0;
}

.field-input {
  flex: 1;
  border: none;
  background: none;
  font-size: var(--zl-font-base);
  color: var(--zl-text-primary);
  outline: none;
  height: 100%;
  width: 100%;
}

.field-input::placeholder {
  color: var(--zl-text-hint);
}

.alarm-field {
  justify-content: space-between;
  border: none;
  background: transparent;
  padding: 0;
  height: auto;
}

.alarm-left {
  display: flex;
  align-items: center;
  gap: var(--zl-space-2);
}

.field-label {
  font-size: var(--zl-font-base);
  color: var(--zl-text-primary);
}

.form-footer {
  padding: var(--zl-space-4);
  display: flex;
  justify-content: center;
}
</style>
