# 字灵项目 —— 后端全流程架构与 Q&A 汇总

> 整理时间：2026-06-05
> 适用范围：项目复盘、答辩准备、新人交接、技术方案评审

---

## 一、项目全景概览

### 1.1 项目是什么

**字灵（ZiLing）**：一款智能开源硬件配套的数字宠物 APP，核心功能是：
- 用户管理（注册/登录/积分）
- 任务/日程管理（打卡/待办/逾期）
- AI 宠物陪伴（字灵——一只数字汉字精灵宠物）
- 宠物与用户对话（AI 驱动，三阶段交互）

### 1.2 项目本质

| 维度 | 说明 |
|------|------|
| **产品形态** | Web App（PWA，渐进式网页应用），非原生 APP |
| **访问方式** | 二维码 = 网址链接 → 扫码即用，无需下载安装 |
| **运行环境** | 手机/电脑浏览器内运行（可全屏、可添加到主屏幕） |
| **技术栈** | 前端 HTML/CSS/JS + 后端 Node.js/Express + 数据库 SQLite + AI DeepSeek |
| **后续迭代** | 可通过 Capacitor/Tauri 在 1~2 天内套壳为原生 APK/IPA |

---

## 二、团队分工与协作关系

### 2.1 三方关系图

```
┌─────────────────────────────────────────────────────┐
│                    用户（手机/电脑）                   │
│              扫码 / 浏览器打开网址                     │
└──────────────────────┬──────────────────────────────┘
                       │ HTTP 请求
                       ▼
┌─────────────────────────────────────────────────────┐
│               主 App 前端（WebView 容器）               │
│  职责：                                                │
│  • 页面展示（登录/任务列表/打卡/积分展示）                │
│  • 调用后端 /api/* 接口获取数据                         │
│  • 注入 window.ZILING_CONFIG 给宠物端                  │
│  • 作为"中间人"把数据转交给宠物端                        │
│                                                       │
│  状态：⏳ 等 UI 同学提供 Figma 设计稿                    │
│  技术：Figma/Veo 设计 → 导出 HTML/CSS/JS              │
└──────────┬──────────────────────────────┬─────────────┘
           │ postMessage / URL 参数       │ WebView 嵌入
           ▼                              ▼
┌──────────────────────┐    ┌──────────────────────────┐
│   宠物端（ziling_new） │    │     后端（你的代码）        │
│                       │    │                           │
│  职责：                 │    │  职责：                    │
│  • Canvas 渲染宠物动画  │◄───│  • 提供 REST API 接口      │
│  • 对话 UI 交互        │ 调用│  • 业务逻辑处理            │
│  • 巨字/颜文字展示     │    │  • 数据库读写              │
│  • 调用 /ziling/api/* │    │  • AI 对话接入             │
│                       │    │                           │
│  状态：✅ 已 clone 到本地│    │  状态：✅ 核心功能已实现     │
│  来源：github.com/     │    │  路径：后端/src/           │
│  Reaor/ziling_new     │    └───────────┬───────────────┘
└──────────────────────┘                │
                            ┌───────────┼───────────┐
                            ▼           ▼           ▼
                      ┌──────────┐ ┌────────┐ ┌──────────┐
                      │ SQLite   │ │DeepSeek│ │ JWT 认证  │
                      │ (数据库)  │ │ (AI)   │ │ (Token)  │
                      └──────────┘ └────────┘ └──────────┘
```

### 2.2 各角色职责

| 角色 | 负责部分 | 当前状态 | 产出物 |
|------|---------|---------|--------|
| **你（后端负责人）** | Node.js 后端 + API + 数据库 + AI 对接 | ✅ 4个宠物端接口已完成 | `src/routes/ziling.js`、`openapi.json`、`前后端对接说明.md` |
| **UI 同学（主App前端）** | 主 App 的页面设计与实现 | ⏳ 尚未开始对接 | Figma 设计稿（待给） |
| **宠物端同学** | 宠物端 Canvas 动画 + 交互 | ✅ 已独立交付 | `ziling_new` GitHub 仓库 |

---

## 三、后端全流程架构（四层详解）

### 3.1 架构总览

```
╔═══════════════════════════════════════════════════════════╗
║                    第一层：用户访问层                        ║
║  多用户并发访问（浏览器/手机扫码）                          ║
║  • 每个 HTTP 请求独立处理                                   ║
║  • 通过 JWT Token 区分用户身份                              ║
║  • 按 userId 隔离数据（互不干扰）                           ║
╚═══════════════════╤════════════════════════════════════════╝
                    │ HTTPS (HTTP/HTTPS)
                    ▼
╔═══════════════════════════════════════════════════════════╗
║                    第二层：网关层（Nginx）                   ║
║  • 反向代理：:80 → :3000（转发给 Node.js）                 ║
║  • 静态文件托管（HTML/CSS/JS 直接返回）                     ║
║  • SSL/HTTPS 终端（可选，生产环境推荐开启）                 ║
╚═══════════════════╤════════════════════════════════════════╝
                    │ localhost:3000
                    ▼
╔═══════════════════════════════════════════════════════════╗
║                 第三层：应用层（Node.js / Express）          ║
║                                                           ║
║  ┌─────────────────────────────────────────────────────┐  ║
║  │  中间件：auth.js — JWT Token 验证                     │  ║
║  │  • 从请求头取 Authorization: Bearer <token>           │  ║
║  │  • 解码 token → 拿到 userId → 查 User 表              │  ║
║  │  • 将用户信息挂载到 req.user                          │  ║
║  └─────────────────────────────────────────────────────┘  ║
║                                                           ║
║  ┌──────────┬───────────┬──────────────┬───────────────┐  ║
║  │ /api/auth│ /api/tasks│ /api/ai      │ /ziling/api/* │  ║
║  │ 登录注册  │ 任务管理   │ 主App AI对话  │ 宠物端4接口    │  ║
║  └──────────┴───────────┴──────────────┴───────────────┘  ║
╚═════════════════════╤══════════════════════════════════════╝
                    │ Sequelize ORM
                    ▼
╔═══════════════════════════════════════════════════════════╗
║                    第四层：数据层                           ║
║                                                           ║
║  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     ║
║  │  User表   │ │  Task表   │ │  Pet表    │ │PointLog表│     ║
║  │ id/name/  │ │id/userId/│ │ id/userId/│ │userId/   │     ║
║  │ password/ │ │title/     │ │ stage/    │ │points/  │     ║
║  │ points/   │ │status/    │ │ exp/      │ │reason/  │     ║
║  │ persona/  │ │dueDate/   │ │ name/     │ │createdAt│     ║
║  │ teamId    │ │checkedToday│            │          │     ║
║  └──────────┘ └──────────┘ └──────────┘ └──────────┘     ║
║                                                           ║
║  存储引擎：SQLite（文件数据库 data/*.db）                   ║
║  并发能力：5~10 人同时操作完全够用（答辩场景）              ║
║  后续可迁移：MySQL / PostgreSQL（高并发场景下）              ║
╚══════════════════╤════════════════════════════════════════╝
                     │
                     ▼ 外部服务调用
              ┌──────────────┐
              │ DeepSeek API  │
              │ AI 对话生成   │
              └──────────────┘
```

### 3.2 所有文件及其职责一览

| 层级 | 文件路径 | 干什么 | 技术栈 |
|------|---------|-------|--------|
| **入口** | `src/app.js` | 创建 Express 应用、注册路由、连接数据库、启动服务器 | Express |
| **配置** | `.env` | 环境变量（API Key/端口/数据库名等） | dotenv |
| **数据库连接** | `src/db/connection.js` | 初始化 Sequelize 连接 SQLite | Sequelize + sqlite3 |
| | | | |
| **路由：认证** | `src/routes/auth.js` | POST /login（登录）、POST /register（注册） | JWT 签发 |
| **路由：任务** | `src/routes/tasks.js` | CRUD 任务（创建/查询/更新/删除/打卡） | Task Model |
| **路由：AI** | `src/routes/ai.js` | POST /chat（主App的 SSE 流式对话） | DashScope |
| **路由：宠物端** | **`src/routes/ziling.js`** | **GET /ping、POST /schedule、POST /chat、POST /validate** | **DeepSeek** |
| | | | |
| **模型** | `src/models/User.js` | 用户表定义（username/password/points/persona/teamId） | Sequelize |
| | `src/models/Task.js` | 任务表定义（userId/title/status/dueDate/checkedToday） | Sequelize |
| | `src/models/Pet.js` | 宠物表定义（userId/stage/exp/name） | Sequelize |
| | `src/models/PointLog.js` | 积分流水表定义（userId/points/reason） | Sequelize |
| | `src/models/Team.js` | 团队表定义 | Sequelize |
| | `src/models/index.js` | 模型关联定义（User hasMany Task 等） | Sequelize |
| | | | |
| **中间件** | `src/middleware/auth.js` | JWT 验证中间件（每次请求解 token 拿 user） | jsonwebtoken |
| **控制器** | `src/controllers/aiController.js` | AI 对话业务逻辑（主App 用） | DashScope SDK |
| | | | |
| **外部** | `package.json` | 依赖声明（express/sequelize/jsonwebtoken/dotenv 等） | npm |
| **文档** | `API文档.md` | 主App 的接口文档 | Markdown |
| | **`openapi.json`** | **Apifox 可导入的完整接口文档** | OpenAPI 3.0 |
| | **`前后端对接说明.md`** | **发给 UI 同学的对接指南** | Markdown |

### 3.3 一次完整请求的生命周期

以「用户在宠物端发消息给字灵」为例：

```
步骤 1：用户操作
  用户在宠物端输入"今天好累啊"，点击发送按钮
  
步骤 2：前端发起请求（bridge.js）
  fetch('http://你的域名/ziling/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer <JWT Token>'    ← 登录时拿到的令牌
    },
    body: JSON.stringify({ message: '今天好累啊' })
  })

步骤 3：Nginx 反向代理
  收到 :80 端口的请求
  → 匹配路径 /ziling/api/*
  → 转发到 localhost:3000（Node.js 后端）

步骤 4：Express 路由匹配
  app.use('/ziling/api', require('./routes/ziling'))
  → 匹配到 POST /chat
  → 进入 ziling.js 的 router.post('/chat', ...) 处理函数

步骤 5：JWT 认证（auth 中间件）
  从请求头提取 Bearer Token
  → jwt.verify() 解码 → 得到 { id, username }
  → 查 User 表验证用户存在且有效
  → req.user = { id, username, points, ... }
  → 放行进入下一步

步骤 6：构建 System Prompt（ziling.js 内部）
  const sys = `你是「字灵」...`
  包含信息：
  - petName（宠物名字）
  - petStage（宠物阶段：幼体/成长体/成熟体...）
  - persona（用户设定的性格风格）
  - 今日日程参考（completed/pending/delayed 任务列表）
  - 输出格式约束（JSON 结构 + emoji 白名单）

步骤 7：调用 DeepSeek AI（callLLM 函数）
  POST https://api.deepseek.com/v1/chat/completions
  Headers: Authorization: Bearer sk-e0188e...
  Body: {
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: '<上面的 system prompt>' },
      { role: 'user', message: '今天好累啊' }
    ]
  }

步骤 8：接收 LLM 响应
  DeepSeek 返回：
  {
    "choices": [{
      "message": {
        "content": "{\"quickReply\":\"辛苦了主人\",\"megachar\":{...},\"stream\":[...]}"
      }
    }]
  }

步骤 9：解析 & 校验（ziling.js 内部）
  ① 提取 JSON（正则匹配 {} 块）
  ② JSON.parse() 解析为对象
  ③ 校验每个字段：
     - quickReply 是否存在？→ 不存在则用默认值
     - megachar.chars 数组是否为空？→ 默认 ["加", "油"]
     - stream[].emoji 是否在白名单中？→ safeEmoji() 强制校验
  ④ 如果任何步骤失败 → 返回安全默认值（不让前端崩溃）

步骤 10：返回响应给前端
  HTTP 200 OK
  Content-Type: application/json
  Body: {
    "quickReply": "辛苦了主人，抱抱～",
    "megachar": {
      "chars": ["加", "油"],
      "direction": "vertical",
      "rotateInterval": 0,
      "duration": 3000
    },
    "stream": [
      { "text": "累了就好好休息一下吧", "emoji": "T_T" },
      { "text": "你已经很棒了！", "emoji": "^_^" },
      { "text": "明天继续加油哦～", "emoji": "^o^" }
    ]
  }

步骤 11：前端渲染（Canvas）
  bridge.js 收到响应 → 回调触发
  ① 显示 quickReply（简洁回复文字）
  ② 巨字展示 megachar.chars（逐字旋转动画）
  ③ 轮播 stream[] 内容（每条显示 text + emoji 颜文字）
  
  全程无需刷新页面！异步 AJAX/Fetch 更新。
```

---

## 四、宠物端 4 个接口详解

### 4.1 接口总览

| # | 方法 | 路径 | 功能 | 复杂度 | 状态 |
|---|------|------|------|--------|------|
| 1 | GET | `/ziling/api/ping` | 健康检查 | ⭐ | ✅ 已完成 |
| 2 | POST | `/ziling/api/schedule` | 日程反馈（传今日完成/待办/逾期，返回陪伴语+颜文字） | ⭐⭐ | ✅ 已完成 |
| 3 | POST | `/ziling/api/chat` | **核心！** 三阶段 AI 对话（quickReply + megachar + stream[]） | ⭐⭐⭐⭐ | ✅ 已完成 |
| 4 | POST | `/ziling/api/validate` | 组词判定（游戏态兜底，本地词库 + LLM 判断是否为真词） | ⭐⭐ | ✅ 已完成 |

### 4.2 接口详细定义

#### 接口 1：GET /ziling/api/ping

```
请求：无参数

响应：
{
  "status": "ok"
}

用途：前端检测后端是否在线可用
```

#### 接口 2：POST /ziling/api/schedule

```
请求 Body：
{
  "completed": [                    // 今日已完成的日程
    { "title": "背单词", "time": "08:00" }
  ],
  "pending": [                     // 待办日程
    { "title": "复习六级", "deadline": "今天18:00" }
  ],
  "delayed": [                     // 逾期的日程
    { "title": "跑步计划", "delayedDays": 2 }
  ]
}

响应：
{
  "message": "今天完成了这么多任务，主人太厉害了！^_^",
  "emoji": "^_^"                    // 必须来自白名单
}

内部逻辑：
  ① 接收三组日程数据
  ② 构建 prompt（包含日程摘要）
  ③ 调用 DeepSeek 生成一句陪伴语 + 推荐颜文字
  ④ 校验 emoji 白名单
  ⑤ 返回结果
```

#### 接口 3：POST /ziling/api/chat （核心）

```
请求 Body：
{
  "message": "你好呀小宠物！"        // 用户消息
}
请求 Header：
  Authorization: Bearer <JWT Token>  // 可选，有则携带用户上下文

响应：
{
  "quickReply": "你好彤彤主人！今天也要元气满满哦～",
                                    // ≤20字的简洁回复，立即显示

  "megachar": {
    "chars": ["开", "心"],           // 1~4个汉字，用于巨字展示
    "direction": "vertical",         // vertical(≤2字) 或 horizontal(≥3字)
    "rotateInterval": 0,
    "duration": 3000
  },

  "stream": [                       // 3~5段轮播内容
    { "text": "主人好呀～",         "emoji": "^_^" },
    { "text": "今天有什么计划吗？",  "emoji": "≥▽≤" },
    { "text": "一起加油吧！",       "emoji": "^o^" }
  ]
}

内部逻辑：
  ① 从 JWT Token 取出用户信息（username/points/petStage/persona）
  ② 构建 system prompt（宠物名 + 性格 + 日程 + 输出格式约束）
  ③ 调用 DeepSeek API（messages = [system, history..., userMessage]）
  ④ 解析 LLM 返回的 JSON
  ⑤ 校验所有字段（emoji 白名单、字段完整性）
  ⑥ 安全兜底：解析失败时返回默认值，不让前端报错
```

#### 接口 4：POST /ziling/api/validate

```
请求 Body：
{
  "word": "开心"                    // 用户组合的字词
}

响应：
{
  "valid": true,                    // true=合法词汇  false=不合法或生造词
  "meaning": "心情愉快"              // valid=true 时给出释义（LLM 生成）
}

内部逻辑：
  ① 先查本地常用词库（快速判断已知词汇）
  ② 本地未命中 → 调用 DeepSeek 判断是否为真实汉语词汇
  ③ 返回 valid + meaning
```

### 4.3 与已有 /api/* 接口的关系

```
你的后端有两套独立接口体系：

体系 A：/api/*              （主App 前端用）
  ├── /api/auth/login       登录（JWT 签发）
  ├── /api/auth/register    注册
  ├── /api/tasks            任务 CRUD
  ├── /api/tasks/:id/check  打卡
  ├── /api/pets             宠物信息
  ├── /api/points           积分查询
  ├── /api/teams            团队
  ├── /api/ai/chat          AI 对话（SSE 流式格式）
  └── /api/memory           记忆/笔记

体系 B：/ziling/api/*       （宠物端专用，你新写的）
  ├── /ziling/api/ping      健康检查
  ├── /ziling/api/schedule  日程反馈
  ├── /ziling/api/chat      AI 对话（JSON 格式，不是 SSE！）
  └── /ziling/api/validate  组词判定

关键区别：
  • /api/ai/chat  → SSE 逐 token 流式返回（主App 前端用）
  • /ziling/api/chat → 一次性 JSON 返回（宠物端用）
  • 两者调用的都是同一个 LLM（DeepSeek），但输出包装格式不同
  • 数据互通：schedule 的日程数据从 tasks 表读取
```

---

## 五、七问七答（完整版）

---

### Q1：作为后端需要什么？需要前端对接的东西是什么？

**答：** 分析了宠物端仓库（github.com/Reaor/ziling_new）后，确认后端需要实现 **4 个接口**（路径前缀 `/ziling/api/*`），这和已有的 `/api/*` 是两套独立体系。

**你需要从前端获得的：**

| 来源 | 需要什么 | 说明 |
|------|---------|------|
| **宠物端同学** | ✅ 已经不需要额外沟通了 | 他的「后端对接文档.md」写得非常清楚，4 个接口定义完整 |
| **主App UI 同学** | Figma 设计稿链接 | 你需要看每个页面对应哪个 API 字段 |
| **主App UI 同学** | 确认联调时间 | 安排开发节奏 |
| **主App UI 同学** | ZILING_CONFIG 注入方式确认 | 这是主前端和宠物端之间的桥梁 |

**最关键的对接点：** 主 App 前端负责在 WebView 里注入全局配置 `window.ZILING_CONFIG = { apiBase: 'http://你的地址/ziling' }`，让宠物端知道后端在哪。

---

### Q2：和前端对接，需要前端给我提供什么？

**答：** 分两个前端说清楚：

#### 主App 前端（UI 同学做的）

| 序号 | 需要她给的 | 为什么需要 | 怎么用 |
|------|-----------|-----------|--------|
| 1 | **Figma 设计稿链接** | 看每个页面显示什么数据 | 对应到你的 API 字段 |
| 2 | **确认登录方式** | 她用什么方式存 token？localStorage / 全局状态？ | 决定你要不要改 auth 逻辑 |
| 3 | **联调时间** | 什么时候开始对接口？ | 安排开发节奏 |

> **实操建议：** 把 `API文档.md` 或 `openapi.json` 发给她，让她导入 Apifox 直接调试你的接口。

#### 宠物端前端（ziling_new）

| 序号 | 需要什么 | 说明 |
|------|---------|------|
| 1 | `window.ZILING_CONFIG` 注入时机 | 主App前端负责在 WebView 里注入这个配置（apiBase 地址 + 初始日程） |
| 2 | 日程数据的格式和来源 | 宠物端需要 completed/pending/delayed 三组日程，从哪来？ |
| 3 | 人设(persona)字段怎么传 | 用户设置的 AI 风格，怎么同步给宠物端？ |

> **三方关系：** 你的后端 ←→ 主App前端(WebView容器) ←→ 宠物端(ziling_new)。主前端是中间人。

---

### Q3：Git Clone 是什么意思？

**答：** **Clone = 把整个远程仓库的所有代码文件下载到你的电脑上。**

类比说明：

| Git 操作 | 生活类比 | 说明 |
|----------|---------|------|
| **clone** | 把网盘文件夹整个**下载**到电脑 | 得到所有代码文件，可以看、改、跑 |
| **pull** | 网盘更新了，点**同步** | 把别人的新提交拉到你本地 |
| **push** | 自己改的文件**上传**到网盘 | 把改动提交到远程仓库 |

**具体操作：**
```bash
git clone -b v1.0.0 https://github.com/Reaor/ziling_new.git
```
含义：从 GitHub 下载 ziling_new 项目的 v1.0.0 版本所有文件到当前目录。

**你实际执行后的效果：**
```
G:\陈锦彤2026上\智能开源硬件\
  └── ziling_new\          ← 多出来的这个文件夹
      ├── index.html       ← 打开就能看前端
      ├── js/ai/bridge.js  ← 调后端的逻辑
      ├── 后端对接文档.md
      └── ...
```

**是否必须 clone？** 不一定。看接口文档可以直接在 GitHub 网页上读。但如果要**本地运行前端自测**，就必须 clone。

---

### Q4：能不能单独给后端开一个 GitHub 仓库？

**答：现在没必要。原因：**

| 因素 | 说明 |
|------|------|
| 宠物端已经有独立仓库了 | github.com/Reaor/ziling_new |
| 你的后端如果也独立 | 对接时路径配置更麻烦 |
| 等接口写完、联调通了 | 再考虑要不要单独建仓库也不迟 |

**建议节奏：先专注写代码和测试，仓库整理的事以后再说。**

---

### Q5：最终是前端调整还是后端调整？我想自己掌控 demo。

**答：谁的问题谁改。**

| 出现的问题 | 谁来改 | 示例 |
|-----------|--------|------|
| 前端调不通你的 API（404/500 错误） | **你改后端** | 路由写错、返回格式不对 |
| 前端页面展示有问题（数据到了但显示不对） | **前端改** | API 返回正常，但前端解析错了 |
| 接口文档有遗漏（双方理解不一致） | **双方商量** | 补充文档、对齐预期 |

**关于你想掌控 demo 这件事：**

你已经可以做到了！因为：
- ✅ 后端代码你自己写的（完全可控）
- ✅ 宠物端已经 clone 到本地（你可以跑起来看效果）
- ✅ DeepSeek AI 已接通（真实对话可用）
- ✅ 如果 UI 同学一直没给 Figma → 我可以帮你写简易测试前端页面（30~50 行 HTML），答辩够用

---

### Q6：字灵和用户对话时该如何称呼用户？后端怎么把这个功能实装？

**答：** 目前代码里字灵固定叫所有人"主人"。如果要个性化，有三种方案：

| 方案 | 效果 | 实现方式 | 工作量 |
|------|------|---------|--------|
| **A. 叫 username** | 字灵叫"锦彤"或"锦彤主人" | 从 JWT Token 里取 username，注入 system prompt | 最简单，30 分钟 |
| **B. 自定义昵称 nickname** | 用户自己起名"彤彤""小学霸" | User 表加 nickname 字段 + 一个设置接口 | 中等，体验最好 |
| **C. 前端传 userName 参数** | 前端决定叫什么 | 请求体加一个 `"userName": "锦彤"` 字段 | 最灵活，不改库 |

**当前代码中相关位置：** `src/routes/ziling.js` 第 ~186 行，system prompt 里有这句：
```
称对方"主人"
```
改为动态读取用户名即可实现个性化称呼。

---

### Q7（含 4 个子问题）：关于产品化方向的问题

#### Q7.1：PWA 方便迭代到原生 APP 吗？

**答：非常方便。** 你们现在的技术栈（HTML/CSS/JS + REST API）天然适合迁移。

**迁移路线：**
```
当前：PWA（网页应用）
  ↓  用 Capacitor / Tauri 套壳（1~2 天工作量）
原生 APP（APK / IPA）
```

**Capacitor 套壳过程：**
```bash
npm install @capacitor/core @capacitor/cli
npx cap init "字灵" com.ziling.app
npx cap add android    # 生成 Android 工程
# Android Studio 打开 → 点 Run → 出 APK
```

**什么需要改？** 调硬件（相机/推送通知）→ 加插件
**什么不用改？** 后端 API、数据库、AI 对接、前端逻辑 → **零改动**

#### Q7.2：页面迭代更新时后端怎么更新？

**答：取决于改的是什么：**

| 改动类型 | 后端需要做什么 | 操作 |
|---------|--------------|------|
| 只改前端 UI（颜色/布局/动画） | **什么都不用做** | 前端替换静态文件即可 |
| 接口格式变了（新增字段） | 改对应路由代码 + 更新 openapi.json | 重启 Node 服务 |
| 加全新功能模块 | 写新路由/新模型 + 注册到 app.js | 重启 Node 服务 |

**标准更新流程：**
```
你（后端）：改代码 → 测试通过 → 更新 API 文档 → 部署到服务器 → 重启
前端同学：收到新版文档 → 更新前端代码 → 自测 → 联调确认
```

#### Q7.3：代码都在本地跑？会不会和其他项目混掉？

**答：不会混。各项目各自独立文件夹：**
```
G:\陈锦彤2026上\智能开源硬件\
  ├── 后端\          ← 后端代码（端口 3000）
  ├── ziling_new\    ← 宠物端前端（端口 8080）
  ├── docs\          ← 文档
  └── deploy\        ← 以后部署用
```

| 风险点 | 状态 |
|--------|------|
| 端口冲突 | ✅ 已避免（不同端口） |
| node_modules 混乱 | ✅ 各自独立 |
| 数据库文件 | ✅ 在后端/data/目录下，独立 |

**部署后就不在本地了：** 本地变成开发机，云服务器才是生产环境给别人用的。

#### Q7.4：需要了解后端开发的具体知识吗？

**答：不需要成为专家，但需要掌握 4 个核心概念：**

| 必须懂的概念 | 一句话解释 | 为什么 |
|-------------|---------|--------|
| **API 接口** | 后端提供给前端的"服务窗口"，输入请求返回数据 | 前后端交互的唯一方式 |
| **请求/响应** | 前端发 HTTP 请求(GET/POST)，后端返回 JSON | 理解数据传输机制 |
| **数据库** | 存数据的仓库（你们用的是 SQLite），像 Excel 一样按表存 | 知道数据在哪、怎么取 |
| **Token/认证** | 登录后的"身份证"(JWT)，每次请求带着证明身份 | 安全基础 |

**我可以帮你搞定的（你不需要手写）：**
- 具体代码实现 ✅
- 数据库设计 ✅
- AI 对接 ✅
- 服务器部署指导 ✅
- Bug 排查修复 ✅

**你的角色定位：** 产品需求负责人 + 后端实现者。需要能说清需求、看懂报错、串起前后端——这些在合作中自然就会了。

---

## 六、当前完成度清单

### 6.1 已完成 ✅

| # | 事项 | 产出物 | 日期 |
|---|------|--------|------|
| 1 | 分析宠物端对接需求 | 确认 4 个接口 | 06-04 |
| 2 | 编写 `src/routes/ziling.js` | 4 个接口全部实现 | 06-04 |
| 3 | 注册路由到 `src/app.js` | `/ziling/api/*` 生效 | 06-04 |
| 4 | 配置 DeepSeek API Key | `.env` 已写入 | 06-04 |
| 5 | 修复 LLM 不生效问题 | 重写 callLLM + system prompt | 06-04 |
| 6 | chat 接口真实 AI 对话测试通过 | quickReply + megachar + stream 正常 | 06-04 |
| 7 | schedule 接口测试通过 | 陪伴语 + 颜文字正常 | 06-04 |
| 8 | Clone 宠物端到本地 | `ziling_new/` 目录 | 06-04 |
| 9 | 配置宠物端连接后端 | `index.html` 注入 ZILING_CONFIG | 06-04 |
| 10 | 生成 Apifox 接口文档 | `openapi.json`（OpenAPI 3.0） | 06-04 |
| 11 | 生成前后端对接说明 | `前后端对接说明.md` | 06-04 |
| 12 | 云部署架构设计 | 四层架构 + 多用户方案 | 06-05 |

### 6.2 进行中 🔄

| # | 事项 | 说明 |
|---|------|------|
| 13 | 等 UI 同学提供 Figma 设计稿 | 已发对接说明，等待回复 |
| 14 | schedule 接口接真实 tasks 表 | 当前还是 Mock 数据模式 |

### 6.3 待做 📋

| # | 事项 | 优先级 | 依赖 |
|---|------|--------|------|
| 15 | 完善 schedule 接口（tasks 表数据） | 🔴 高 | 无依赖，随时可做 |
| 16 | 加 JWT 认证到 /ziling/api/* 路由 | 🔴 高 | 无依赖 |
| 17 | CORS 跨域配置 | 🔴 高 | 无依赖 |
| 18 | 双浏览器多用户实测 | 🟡 中 | 后端需重启 |
| 19 | 买云服务器 + 部署 | 🟡 中 | 等前端基本就绪 |
| 20 | 域名申请 + HTTPS 配置 | 🟢 低 | 部署后 |
| 21 | 二维码生成 | 🟢 低 | 有域名后 |
| 22 | PWA → APP 套壳（Capacitor） | 🟢 低 | 功能稳定后 |

---

## 七、一次请求经过的每一层（速查版）

```
用户点击发送
  → bridge.js 发 POST /ziling/api/chat（带 JWT Token）
  → Nginx 反向代理（:80 → :3000）
  → Express 路由匹配（ziling.js 的 /chat）
  → auth 中间件（JWT 解码 → 拿到 userId/username）
  → 构建 system prompt（宠物名+人设+日程+输出格式）
  → 调用 DeepSeek API（HTTPS 远程调用）
  → 接收 LLM 文本回复
  → JSON 解析 + 字段校验 + emoji 白名单
  → 安全兜底（解析失败返回默认值）
  → 返回 JSON 给前端
  → Canvas 渲染（quickReply → 巨字 megachar → 轮播 stream）
```

---

> **本文档随项目进展持续更新。最后更新：2026-06-05**
