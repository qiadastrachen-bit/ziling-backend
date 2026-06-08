<template>
  <div class="interact-page">
    <!-- 状态栏占位 -->
    <div class="status-bar-placeholder" style="height: 44px;"></div>

    <!-- 游戏标题 -->
    <div class="game-title">
      <span class="title-icon">🐾</span>
      <span class="title-text">汉字消消乐</span>
    </div>

    <!-- 分数/时间信息栏 -->
    <div class="game-info">
      <div class="info-item">
        <span class="info-label">分数</span>
        <span class="info-value">{{ score }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">时间</span>
        <span class="info-value">{{ formatTime(time) }}</span>
      </div>
    </div>

    <!-- 游戏网格 -->
    <GameBoard
      :size="8"
      ref="gameBoardRef"
      @score-change="onScoreChange"
      @game-complete="onGameComplete"
    />

    <!-- 通关弹窗（可选） -->
    <GameComplete
      v-if="showComplete"
      :score="score"
      :time="time"
      @restart="restartGame"
    />

    <!-- 底部留白（给 TabBar + 输入区） -->
    <div style="height: 120px;"></div>
  </div>
</template>

<!-- 单独设置组件名（供 keep-alive 识别） -->
<script>
export default {
  name: 'InteractPage'
}
</script>

<script setup>
import { ref, onMounted, onUnmounted, onActivated, onDeactivated } from 'vue';
import GameBoard from '@/components/game/GameBoard.vue';
import GameComplete from '@/components/game/GameComplete.vue';

const score = ref(0);
const time = ref(0);
const showComplete = ref(false);
const gameBoardRef = ref(null);
let timer = null;

function onScoreChange(newScore) {
  score.value = newScore;
}

function onGameComplete(finalScore, finalTime) {
  showComplete.value = true;
  stopTimer();
}

function restartGame() {
  score.value = 0;
  time.value = 0;
  showComplete.value = false;
  
  // ⚠️ 调用 GameBoard 的 restart 方法
  if (gameBoardRef.value) {
    gameBoardRef.value.restart();
  }
  
  startTimer();
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function startTimer() {
  timer = setInterval(() => { time.value++; }, 1000);
}

function stopTimer() {
  if (timer) { clearInterval(timer); timer = null; }
}

onMounted(() => {
  startTimer();
});

onUnmounted(() => {
  stopTimer();
});

// ⚠️ 生命周期：组件被缓存时会触发 onDeactivated（不是 onUnmounted）
onDeactivated(() => {
  // 可选：暂停计时器（如果希望切换页面时暂停计时）
  // stopTimer();
});

// ⚠️ 生命周期：组件重新激活时触发 onActivated
onActivated(() => {
  // 可选：恢复计时器
  // if (!timer) startTimer();
});
</script>

<style scoped>
.interact-page {
  min-height: 100vh;
  background: var(--zl-bg, #FFFAF1);
  padding: var(--zl-space-md, 16px);
}

.game-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--zl-space-sm, 8px);
  margin-bottom: var(--zl-space-md, 16px);
}

.title-icon {
  font-size: 28px;
}

.title-text {
  font-size: var(--zl-font-size-lg, 18px);
  font-weight: 500;
  color: var(--zl-text-primary, #000000);
}

.game-info {
  display: flex;
  justify-content: center;
  gap: var(--zl-space-lg, 32px);
  margin-bottom: var(--zl-space-md, 16px);
  padding: var(--zl-space-sm, 8px) var(--zl-space-md, 16px);
  background: var(--zl-game-score-bg, rgba(127,127,127,0.12));
  border-radius: var(--zl-radius-md, 12px);
}

.info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.info-label {
  font-size: var(--zl-font-size-sm, 14px);
  color: var(--zl-text-secondary, #636E72);
}

.info-value {
  font-size: var(--zl-font-size-lg, 18px);
  font-weight: 500;
  color: var(--zl-brand, #87C8B4);
}
</style>
