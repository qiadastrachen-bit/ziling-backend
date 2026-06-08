<script setup>
/**
 * TaskListPage.vue - 任务列表页
 * TODO: 对接 GET /api/tasks
 */
</script>

<template>
  <div class="task-list-page">
    <h2>任务列表（TODO）</h2>
    <p>对接 GET /api/tasks</p>
  </div>
</template>

<style scoped>
.task-list-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--zl-space-xl, 32px);
  min-height: 100vh;
  color: var(--zl-text-primary, #2D3436);
}
</style>
