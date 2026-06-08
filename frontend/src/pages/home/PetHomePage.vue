<script setup>
/**
 * PetHomePage.vue - 字灵首页
 * 展示宠物、对话交互、输入消息
 */
import { ref, computed, onMounted } from 'vue'
import { usePetStore } from '@/stores/pet'
import { useUserStore } from '@/stores/user'
import { chatWithPet } from '@/api/ziling'
import PetAvatar from '@/components/pet/PetAvatar.vue'
import MegacharDisplay from '@/components/pet/MegacharDisplay.vue'
import QuickReplyBubble from '@/components/pet/QuickReplyBubble.vue'
import StreamMessage from '@/components/pet/StreamMessage.vue'

const petStore = usePetStore()
const userStore = useUserStore()

// 用户输入的消息
const userInput = ref('')

// 对话状态
const isLoading = ref(false)
const errorMessage = ref('')

// 字灵回复数据
const quickReply = ref('你好呀～我是字灵！有什么想聊的吗？') // 首次进入固定文案
const megacharData = ref(null)
const streamMessages = ref([])

// 对话历史（传给后端）
const conversationHistory = ref([])

// 是否已开始对话（控制是否显示 Megachar 和 Stream）
const hasStartedChat = ref(false)

// 发送消息
const sendMessage = async () => {
  if (!userInput.value.trim() || isLoading.value) return

  const message = userInput.value.trim()
  userInput.value = ''
  isLoading.value = true
  errorMessage.value = ''

  try {
    // 构造请求数据
    const requestData = {
      message,
      history: conversationHistory.value,
      persona: petStore.petPersonality
    }

    // 可选：添加日程状态
    // requestData.schedule = { completed: 0, pending: 0, overdue: 0 }

    // 调用 API
    const response = await chatWithPet(requestData)

    // 更新回复数据
    quickReply.value = response.quickReply
    megacharData.value = response.megachar
    streamMessages.value = response.stream

    // 更新对话历史
    conversationHistory.value.push(
      { role: 'user', content: message },
      { role: 'assistant', content: response.quickReply }
    )

    // 标记已开始对话
    hasStartedChat.value = true
  } catch (error) {
    console.error('[PetHome] 发送消息失败', error)
    errorMessage.value = '发送失败，请重试'
  } finally {
    isLoading.value = false
  }
}

// 处理输入框按键（回车发送）
const handleKeydown = (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    sendMessage()
  }
}

// 页面加载时获取宠物信息
onMounted(async () => {
  if (userStore.isLoggedIn && !petStore.hasPet) {
    try {
      await petStore.fetchMyPet()
    } catch (error) {
      console.error('[PetHome] 获取宠物信息失败', error)
    }
  }
})
</script>

<template>
  <div class="pet-home-page bg-warm">
    <!-- 顶部宠物展示区域 -->
    <div class="pet-display-area">
      <PetAvatar />

      <!-- 大字灵展示（对话开始后显示） -->
      <MegacharDisplay
        v-if="hasStartedChat && megacharData"
        :chars="megacharData.chars"
        :direction="megacharData.direction"
        :duration="megacharData.duration"
        :rotateInterval="megacharData.rotateInterval"
      />
    </div>

    <!-- 对话展示区域 -->
    <div class="conversation-area">
      <!-- 快速回复气泡 -->
      <QuickReplyBubble :text="quickReply" />

      <!-- 流式消息展示（对话开始后显示） -->
      <StreamMessage
        v-if="hasStartedChat && streamMessages.length"
        :messages="streamMessages"
        :autoPlay="true"
      />
    </div>

    <!-- 错误信息 -->
    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </div>

    <!-- 底部输入区域（固定定位） -->
    <div class="input-area">
      <div class="input-wrapper">
        <input
          v-model="userInput"
          type="text"
          class="message-input"
          placeholder="和字灵聊聊天吧～"
          @keydown="handleKeydown"
          :disabled="isLoading"
        />
        <button
          class="send-btn"
          @click="sendMessage"
          :disabled="!userInput.trim() || isLoading"
        >
          <span v-if="isLoading" class="loading-spinner"></span>
          <span v-else>发送</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pet-home-page {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: var(--zl-content-padding);
}

.pet-display-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--zl-space-xl) var(--zl-space-lg);
  min-height: 200px;
}

.conversation-area {
  flex: 1;
  padding: var(--zl-space-md) var(--zl-space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--zl-space-md);
  overflow-y: auto;
}

.error-message {
  text-align: center;
  color: var(--zl-danger);
  font-size: var(--zl-font-sm);
  padding: var(--zl-space-sm);
}

/* 底部输入区域 */
.input-area {
  position: fixed;
  bottom: var(--zl-tabbar-height);
  left: 0;
  right: 0;
  height: var(--zl-input-area-height);
  background: var(--zl-bg);
  border-top: 1px solid var(--zl-border);
  z-index: 101;
  display: flex;
  align-items: center;
  padding: 0 var(--zl-space-md);
  max-width: 430px;
  margin: 0 auto;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: var(--zl-space-sm);
  width: 100%;
  background: var(--zl-bg-cool);
  border-radius: var(--zl-radius-lg);
  padding: var(--zl-space-sm) var(--zl-space-md);
}

.message-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: var(--zl-font-base);
  color: var(--zl-text-primary);
  outline: none;
}

.message-input::placeholder {
  color: var(--zl-text-hint);
}

.send-btn {
  background: var(--zl-brand);
  color: #FFFFFF;
  border: none;
  border-radius: var(--zl-radius-md);
  padding: var(--zl-space-sm) var(--zl-space-md);
  font-size: var(--zl-font-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--zl-transition-fast);
  min-width: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-btn:hover:not(:disabled) {
  background: var(--zl-brand-dark);
  transform: scale(1.05);
}

.send-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid #FFFFFF;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
