<script setup>
/**
 * PetAvatar.vue - 宠物头像组件
 * 显示宠物头像，首次进入显示 logo_clear.png
 */
import { computed } from 'vue'
import { usePetStore } from '@/stores/pet'

const petStore = usePetStore()

// 宠物头像路径（优先使用宠物自定义头像，否则使用默认 logo）
const avatarSrc = computed(() => {
  if (petStore.pet?.avatar) {
    return petStore.pet.avatar
  }
  return new URL('@/assets/logo_clear.png', import.meta.url).href
})

// 宠物名称
const petName = computed(() => petStore.petName)
</script>

<template>
  <div class="pet-avatar-container">
    <!-- 宠物头像 -->
    <div class="pet-avatar">
      <img :src="avatarSrc" :alt="petName" class="avatar-image" />
    </div>

    <!-- 宠物名称（可选） -->
    <p v-if="petName" class="pet-name">{{ petName }}</p>
  </div>
</template>

<style scoped>
.pet-avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--zl-space-xl) 0;
}

.pet-avatar {
  width: 120px;
  height: 120px;
  border-radius: var(--zl-radius-full);
  background: var(--zl-bg-warm);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--zl-shadow-md);
  overflow: hidden;
  transition: transform var(--zl-transition-base);
}

.pet-avatar:hover {
  transform: scale(1.05);
}

.avatar-image {
  width: 80%;
  height: 80%;
  object-fit: contain;
}

.pet-name {
  margin-top: var(--zl-space-sm);
  font-size: var(--zl-font-md);
  font-weight: 500;
  color: var(--zl-text-primary);
}
</style>
