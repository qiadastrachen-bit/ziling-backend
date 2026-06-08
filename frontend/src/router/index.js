/**
 * index.js - 路由配置
 * 定义所有页面路由、懒加载、元数据
 */

import { createRouter, createWebHistory } from 'vue-router'

// 布局组件
import AppLayout from '@/layout/AppLayout.vue'
import AuthLayout from '@/layout/AuthLayout.vue'
import SplashLayout from '@/layout/SplashLayout.vue'

// 路由定义
const routes = [
  {
    path: '/splash',
    name: 'Splash',
    component: SplashLayout,
    meta: { requiresAuth: false },
    children: [
      {
        path: '',
        name: 'SplashPage',
        component: () => import('@/pages/auth/SplashPage.vue'),
        meta: { requiresAuth: false }
      }
    ]
  },
  {
    path: '/auth',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/pages/auth/LoginPage.vue'),
        meta: { requiresAuth: false, title: '登录' }
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/pages/auth/RegisterPage.vue'),
        meta: { requiresAuth: false, title: '注册' }
      }
    ]
  },
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/home'
      },
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/pages/home/PetHomePage.vue'),
        meta: { title: '首页', showTabBar: true }
      },
      {
        path: 'interact',
        name: 'Interact',
        component: () => import('@/pages/interact/InteractPage.vue'),
        meta: { title: '互动', showTabBar: true }
      },
      {
        path: 'add',
        name: 'Add',
        component: () => import('@/pages/tasks/TaskCreatePage.vue'),
        meta: { title: '添加', showTabBar: true }
      },
      {
        path: 'calendar',
        name: 'Calendar',
        component: () => import('@/pages/tasks/CalendarPage.vue'),
        meta: { title: '日历', showTabBar: true }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/pages/profile/ProfilePage.vue'),
        meta: { title: '个人', showTabBar: true }
      },
      // 任务相关
      {
        path: 'tasks',
        name: 'TaskList',
        component: () => import('@/pages/tasks/TaskListPage.vue'),
        meta: { title: '任务列表' }
      },
      {
        path: 'tasks/:id',
        name: 'TaskDetail',
        component: () => import('@/pages/tasks/TaskDetailPage.vue'),
        meta: { title: '任务详情' }
      },
      // 团队相关
      {
        path: 'teams',
        name: 'TeamList',
        component: () => import('@/pages/team/TeamListPage.vue'),
        meta: { title: '团队' }
      },
      {
        path: 'teams/:id',
        name: 'TeamDetail',
        component: () => import('@/pages/team/TeamDetailPage.vue'),
        meta: { title: '团队详情' }
      },
      {
        path: 'teams/ranking',
        name: 'TeamRanking',
        component: () => import('@/pages/team/TeamRankingPage.vue'),
        meta: { title: '排行榜' }
      },
      // 个人相关
      {
        path: 'profile/edit',
        name: 'ProfileEdit',
        component: () => import('@/pages/profile/ProfileEditPage.vue'),
        meta: { title: '编辑资料' }
      },
      {
        path: 'achievements',
        name: 'Achievements',
        component: () => import('@/pages/profile/AchievementsPage.vue'),
        meta: { title: '成就' }
      },
      {
        path: 'dialogue-history',
        name: 'DialogueHistory',
        component: () => import('@/pages/profile/DialogueHistoryPage.vue'),
        meta: { title: '对话历史' }
      }
    ]
  },
  // 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home'
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 全局前置守卫
router.beforeEach((to, from) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 字灵`
  } else {
    document.title = '字灵'
  }

  const token = localStorage.getItem('zl_token')

  // 需要登录但未登录 → 跳转登录页
  if (to.meta.requiresAuth && !token) {
    return '/auth/login'
  }

  // 不需要登录但已登录（访问登录/开屏页）→ 跳转首页
  if (to.meta.requiresAuth === false && token) {
    return '/home'
  }

  // 继续导航
  return true
})

// 全局后置钩子
router.afterEach((to, from) => {
  // 可以在这里添加页面访问统计等
  console.log(`[Router] ${from.path} → ${to.path}`)
})

export default router
