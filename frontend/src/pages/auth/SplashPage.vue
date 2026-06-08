<script setup>
/**
 * SplashPage.vue - 开屏动画页
 * 加载 ziling-splash 动画，播放完成后跳转到登录页
 */
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  // 动态加载 splash CSS
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = '/splash/ziling-splash.css'
  document.head.appendChild(link)

  // 动态加载 splash JS
  const script = document.createElement('script')
  script.src = '/splash/ziling-splash.js'
  script.onload = () => {
    // JS 加载完成后，监听动画结束事件
    const splashEl = document.getElementById('zilingSplash')
    if (splashEl) {
      splashEl.addEventListener('zilingSplashFinished', () => {
        // 动画结束，跳转到登录页
        router.replace('/auth/login')
      })
    }
  }
  document.head.appendChild(script)
})
</script>

<template>
  <div class="splash-page">
    <div id="zilingSplash" data-ziling-splash></div>
  </div>
</template>

<style scoped>
.splash-page {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: #FFFAF1;
}
</style>
