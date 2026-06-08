<template>
  <div class="empty-state">
    <div class="empty-emoji">(·∀·)(·∇·)(·▿·*)</div>
    <p class="empty-text">{{ message }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  message: { type: String, default: '暂无数据' }
})
</script>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--zl-space-xxl) var(--zl-space-md);
}

.empty-emoji {
  font-size: 32px;
  margin-bottom: var(--zl-space-md);
  color: var(--zl-brand);
}

.empty-text {
  font-size: var(--zl-font-base);
  color: var(--zl-text-hint);
}
</style>
