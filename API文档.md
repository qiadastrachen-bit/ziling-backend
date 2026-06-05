# 数字生命「Digital Life」后端 API 接口文档

> 版本：v1.0  
> 更新时间：2026-05-05  
> 后端地址：<http://localhost:3000>  
> 数据库：SQLite | 认证方式：JWT

---

## 目录

1. [通用说明](#1-通用说明)
2. [认证接口](#2-认证接口)
3. [任务接口](#3-任务接口)
4. [积分接口](#4-积分接口)
5. [宠物接口](#5-宠物接口)
6. [团队接口](#6-团队接口)
7. [AI 对话接口](#7-ai-对话接口)
8. [数据模型说明](#8-数据模型说明)
9. [前端对接注意事项](#9-前端对接注意事项)

---

## 1. 通用说明

### Base URL

```
http://localhost:3000/api
```

### 统一响应格式

**成功响应**

```json
{
  "code": 0,
  "message": "操作成功",
  "data": { ... }
}
```

**失败响应**

```json
{
  "code": 400,
  "message": "错误描述",
  "data": null
}
```

> `code = 0` 表示成功，非 0 均为失败。HTTP 状态码与 `code` 一致（成功 200，客户端错误 400/401/404，服务端错误 500）。

### 认证方式

登录后获取 `token`，所有需要登录的接口在请求 Header 中携带：

```
Authorization: Bearer <token>
```

> 无需登录的接口：`POST /api/auth/register`、`POST /api/auth/login`、`GET /api/health`

### 常用 HTTP 状态码

| 状态码 | 含义 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未登录 / token 无效 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 2. 认证接口

### 2.1 用户注册

`POST /api/auth/register`

**请求体**

```json
{
  "username": "string, 必填",
  "email": "string, 必填，唯一",
  "password": "string, 必填，至少6位"
}
```

**响应示例**

```json
{
  "code": 0,
  "message": "注册成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": 1,
      "username": "testuser",
      "email": "test@example.com",
      "totalPoints": 0,
      "teamId": null,
      "createdAt": "2026-05-05T00:00:00.000Z"
    }
  }
}
```

> ✅ 注册成功后**自动创建宠物**，无需单独初始化。

---

### 2.2 用户登录

`POST /api/auth/login`

**请求体**

```json
{
  "email": "string, 必填",
  "password": "string, 必填"
}
```

**响应示例**

```json
{
  "code": 0,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": { "id": 1, "username": "testuser", "email": "test@example.com", "totalPoints": 50, "teamId": 1 }
  }
}
```

---

### 2.3 获取当前用户信息

`GET /api/auth/me`

**请求 Header**

```
Authorization: Bearer <token>
```

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "totalPoints": 50,
    "teamId": 1,
    "createdAt": "2026-05-05T00:00:00.000Z"
  }
}
```

---

## 3. 任务接口

> 所有任务接口均需登录（`Authorization` Header）

### 3.1 获取任务列表

`GET /api/tasks`

**Query 参数（可选）**

| 参数 | 类型 | 说明 |
|------|------|------|
| status | string | 过滤状态：`active` / `completed` |

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1,
      "userId": 1,
      "title": "每天跑步30分钟",
      "description": "有氧锻炼",
      "category": "habit",
      "pointsReward": 15,
      "repeatType": "daily",
      "status": "active",
      "streakDays": 3,
      "checkedToday": false,
      "lastCheckedAt": "2026-05-04T10:00:00.000Z",
      "dueDate": null,
      "createdAt": "2026-05-01T08:00:00.000Z",
      "updatedAt": "2026-05-04T10:00:00.000Z"
    }
  ]
}
```

> ⚠️ `checkedToday` 字段：后端会根据 `lastCheckedAt` 自动判断是否为今天，**前端可直接使用此字段控制「已打卡/未打卡」按钮状态**。

---

### 3.2 创建任务

`POST /api/tasks`

**请求体**

```json
{
  "title": "string, 必填",
  "description": "string, 可选",
  "category": "habit | study | exercise | work | other，默认 habit",
  "pointsReward": "number, 可选，默认 10",
  "repeatType": "none | daily | weekly，默认 none",
  "dueDate": "ISO8601 字符串，可选"
}
```

**响应示例**

```json
{ "code": 0, "message": "任务创建成功", "data": { ...任务对象 }, "status": 201 }
```

---

### 3.3 获取单个任务

`GET /api/tasks/:id`

**响应示例**：同 3.1 中单个任务对象

---

### 3.4 更新任务

`PUT /api/tasks/:id`

**请求体**（只传需要修改的字段）

```json
{
  "title": "新标题",
  "pointsReward": 20,
  "status": "completed"
}
```

**可修改字段**：`title`、`description`、`category`、`pointsReward`、`repeatType`、`dueDate`、`status`

---

### 3.5 删除任务

`DELETE /api/tasks/:id`

**响应示例**

```json
{ "code": 0, "message": "任务已删除", "data": null }
```

---

### 3.6 ⭐ 打卡（核心功能）

`POST /api/tasks/:id/check`

> 这是最关键的一个接口！打卡后自动完成：积分发放 + 连击计算 + 宠物经验更新 + 升级判断

**响应示例（普通打卡）**

```json
{
  "code": 0,
  "message": "✅ 打卡成功！获得 20 积分",
  "data": {
    "task": { "id": 1, "checkedToday": true, "streakDays": 7, ... },
    "pointsEarned": 20,
    "streakBonus": 5,
    "streakDays": 7,
    "totalPoints": 65,
    "pet": {
      "id": 1, "name": "小守护", "level": 3, "stage": "child",
      "exp": 65, "mood": "happy", "colorTone": "vivid", ...
    },
    "levelUp": false
  }
}
```

**响应示例（宠物升级）**

```json
{
  "code": 0,
  "message": "🎉 打卡成功！宠物升级到 Lv3！",
  "data": {
    "task": { ... },
    "pointsEarned": 15,
    "streakDays": 5,
    "totalPoints": 45,
    "pet": { "level": 3, "stage": "child", ... },
    "levelUp": true
  }
}
```

**连击加成规则**

| 连续打卡天数 | 额外加分 |
|-------------|---------|
| < 7 天 | 0 |
| ≥ 7 天 | +5 分 |
| ≥ 14 天 | +10 分 |
| ≥ 21 天 | +15 分 |
| ≥ 28 天 | +20 分（封顶）|

> ⚠️ 若当天已打卡，返回 `400`：`"今日已打卡，明天再来！"`

---

## 4. 积分接口

### 4.1 获取当前积分余额

`GET /api/points/balance`

**响应示例**

```json
{ "code": 0, "message": "success", "data": { "totalPoints": 120 } }
```

---

### 4.2 获取积分流水记录

`GET /api/points/logs`

**Query 参数**

| 参数 | 类型 | 默认值 |
|------|------|--------|
| page | number | 1 |
| limit | number | 20 |

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "total": 15,
    "page": 1,
    "limit": 20,
    "logs": [
      {
        "id": 3,
        "userId": 1,
        "delta": 20,
        "balanceAfter": 65,
        "source": "task_check",
        "taskId": 1,
        "note": "完成任务「每天跑步30分钟」",
        "createdAt": "2026-05-05T08:30:00.000Z"
      }
    ]
  }
}
```

> `source` 字段说明：`task_check` = 打卡获得，`redeem` = 兑换消耗（待实现）

---

### 4.3 个人积分排行榜

`GET /api/points/leaderboard`

> 返回积分前 20 名用户

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": [
    { "id": 3, "username": "playerA", "totalPoints": 350 },
    { "id": 1, "username": "testuser", "totalPoints": 120 },
    { "id": 5, "username": "playerB", "totalPoints": 80 }
  ]
}
```

---

## 5. 宠物接口

### 5.1 查看我的宠物

`GET /api/pets/mine`

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1,
    "userId": 1,
    "name": "小守护",
    "level": 3,
    "exp": 65,
    "stage": "child",
    "mood": "happy",
    "colorTone": "vivid",
    "personality": " loyal",
    "lastInteractAt": "2026-05-05T08:30:00.000Z",
    "createdAt": "2026-05-01T08:00:00.000Z"
  }
}
```

**宠物阶段说明**

| stage | 中文名 | 等级范围 |
|-------|--------|---------|
| egg | 蛋形体 | Lv 1–4 |
| child | 幼体 | Lv 5–8 |
| teen | 成长体 | Lv 9–12 |
| adult | 成熟体 | Lv 13–16 |
| awakened | 觉醒体 | Lv 17–20 |

**情绪 mood**：`happy` / `neutral` / `sad` / `angry` / `focused`

**色调 colorTone**：`vivid`（连击≥7天）/ `normal`（其他）

---

### 5.2 重命名宠物

`PUT /api/pets/mine/name`

**请求体**

```json
{ "name": "新名字，最长30字" }
```

---

### 5.3 更新宠物情绪

`PUT /api/pets/mine/mood`

> 通常由 AI 对话模块自动调用，前端也可手动触发

**请求体**

```json
{ "mood": "happy | neutral | sad | angry | focused" }
```

---

### 5.4 查看指定用户的宠物

`GET /api/pets/:userId`

> 用于社交场景（查看队友的宠物）

**响应示例**：同 5.1，但只返回部分字段（`id`, `userId`, `name`, `level`, `stage`, `mood`, `colorTone`, `personality`）

---

## 6. 团队接口

### 6.1 创建队伍

`POST /api/teams`

**请求体**

```json
{
  "name": "string, 必填",
  "description": "string, 可选"
}
```

**响应示例**

```json
{
  "code": 0,
  "message": "队伍创建成功",
  "data": {
    "id": 1,
    "name": "星辰小队",
    "description": "一起养成习惯！",
    "leaderId": 1,
    "inviteCode": "A3B7K9",
    "maxMembers": 20,
    "totalPoints": 0,
    "createdAt": "2026-05-05T00:00:00.000Z"
  },
  "status": 201
}
```

> ✅ 创建后自动将队长加入队伍（`teamId` 已设置）

---

### 6.2 用邀请码加入队伍

`POST /api/teams/join`

**请求体**

```json
{ "inviteCode": "A3B7K9" }
```

**响应示例**

```json
{ "code": 0, "message": "加入队伍成功", "data": { "teamId": 1, "teamName": "星辰小队" } }
```

> ⚠️ 已满（`members.length >= maxMembers`）时返回 400

---

### 6.3 退出队伍

`POST /api/teams/leave`

> 若为队长：退出后**队伍自动解散**，所有成员 `teamId` 置空  
> 若为普通成员：仅自己退出

**响应示例**

```json
{ "code": 0, "message": "已退出队伍", "data": null }
// 或
{ "code": 0, "message": "队伍已解散", "data": null }
```

---

### 6.4 查看我的队伍详情

`GET /api/teams/mine`

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1,
    "name": "星辰小队",
    "description": "一起养成习惯！",
    "leaderId": 1,
    "inviteCode": "A3B7K9",
    "maxMembers": 20,
    "totalPoints": 500,
    "createdAt": "2026-05-05T00:00:00.000Z",
    "members": [
      { "id": 1, "username": "testuser", "totalPoints": 120 },
      { "id": 3, "username": "playerA", "totalPoints": 350 },
      { "id": 5, "username": "playerB", "totalPoints": 80 }
    ]
  }
}
```

---

### 6.5 查看指定队伍信息

`GET /api/teams/:id`

> 响应格式同 6.4

---

### 6.6 团队积分排行榜

`GET /api/teams/ranking`

> 按队伍总积分（成员积分之和）排序，取前 20 队

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": [
    { "rank": 1, "id": 2, "name": "学霸联盟", "totalPoints": 1200, "memberCount": 5, ... },
    { "rank": 2, "id": 1, "name": "星辰小队", "totalPoints": 500, "memberCount": 3, ... }
  ]
}
```

---

## 7. AI 对话接口

### 7.1 与宠物 AI 对话（SSE 流式）

`POST /api/ai/chat`

> 需要登录。响应为 **SSE（Server-Sent Events）流式**，不是普通 JSON！

**请求体**

```json
{ "message": "主人今天想说什么～" }
```

**SSE 响应格式**

```
Content-Type: text/event-stream

data: {"text": "主"}
data: {"text": "人"}
data: {"text": "你好"}
data: {"text": "！"}
data: [DONE]
```

**前端处理 SSE 示例（JavaScript）**

```javascript
const token = localStorage.getItem('token');
const evtSource = new EventSourcePolyfill('/api/ai/chat', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ message: '今天天气真好' })
});

// 注意：EventSource 不支持 POST，推荐用 fetch + ReadableStream
// 见下方推荐实现

// ✅ 推荐实现（fetch + ReadableStream）
async function chatWithPet(message) {
  const response = await fetch('http://localhost:3000/api/ai/chat', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message })
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();
    for (const line of lines) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data === '[DONE]') { onDone(); return; }
        const json = JSON.parse(data);
        onChunk(json.text); // 逐步显示文字
      }
    }
  }
}
```

> ⚠️ 若未配置 `DASHSCOPE_API_KEY`，自动进入 **Mock 模式**，返回预设回复（用于答辩演示）。

---

### 7.2 存入宠物记忆

`POST /api/ai/memory`

> 手动向 RAG 记忆库存入信息（通常由 AI 模块自动调用，也支持手动）

**请求体**

```json
{
  "content": "主人喜欢在早上学习",
  "tags": ["习惯", "学习时间"],
  "importance": 3
}
```

- `importance`：1–5，数值越高记忆越重要（默认 3）

**响应示例**

```json
{ "code": 0, "message": "记忆已存入", "data": { "id": 1, "content": "...", ... }, "status": 201 }
```

---

### 7.3 查看宠物记忆列表

`GET /api/ai/memory`

**响应示例**

```json
{
  "code": 0,
  "message": "success",
  "data": [
    { "id": 1, "content": "主人喜欢在早上学习", "tags": ["习惯"], "importance": 3, "createdAt": "..." }
  ]
}
```

---

## 8. 数据模型说明

### User（用户）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 主键 |
| username | string | 用户名，唯一 |
| email | string | 邮箱，唯一 |
| passwordHash | string | 密码哈希（不返回给前端） |
| totalPoints | number | 总积分，默认 0 |
| teamId | number | 所属队伍 ID，可为 null |

---

### Task（任务）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 主键 |
| userId | number | 所属用户 |
| title | string | 任务标题 |
| description | string | 任务描述 |
| category | enum | `habit`/`study`/`exercise`/`work`/`other` |
| pointsReward | number | 完成获得的积分，默认 10 |
| repeatType | enum | `none`/`daily`/`weekly` |
| status | enum | `active`/`completed` |
| streakDays | number | 连续打卡天数 |
| checkedToday | boolean | 今天是否已打卡 |
| lastCheckedAt | datetime | 上次打卡时间 |
| dueDate | date | 截止日期（可选） |

---

### Pet（宠物）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 主键 |
| userId | number | 所属用户（唯一） |
| name | string | 宠物名字 |
| level | number | 等级 1–20 |
| exp | number | 当前经验值 |
| stage | enum | `egg`/`child`/`teen`/`adult`/`awakened` |
| mood | enum | `happy`/`neutral`/`sad`/`angry`/`focused` |
| colorTone | enum | `normal`/`vivid` |
| personality | string | 性格标签 |
| lastInteractAt | datetime | 上次互动时间 |

**升级经验阈值**

```
Lv1→2: 50    Lv2→3: 70    Lv3→4: 90
Lv4→5: 110   Lv5→6: 130   Lv6→7: 150  ...
（公式：(level-1+5)^2 * 2，封顶 Lv20）
```

---

### Team（队伍）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 主键 |
| name | string | 队伍名称 |
| description | string | 队伍描述 |
| leaderId | number | 队长用户 ID |
| inviteCode | string | 6 位邀请码，唯一 |
| maxMembers | number | 最大人数，默认 20 |

---

### PointLog（积分流水）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | number | 主键 |
| userId | number | 所属用户 |
| delta | number | 积分变动（正=获得，负=消耗） |
| balanceAfter | number | 变动后余额 |
| source | string | 来源：`task_check`/`redeem`/`other` |
| taskId | number | 关联任务 ID（可选） |
| note | string | 备注 |

---

## 9. 前端对接注意事项

### 9.1 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 启动后端（默认 3000 端口）
node src/app.js

# 3. 测试健康检查
curl <http://localhost:3000/api/health>
```

---

### 9.2 Token 存储建议

```javascript
// 登录成功后保存 token
localStorage.setItem('token', data.token);

// 请求时带上 Authorization Header
fetch('http://localhost:3000/api/tasks', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json',
  }
});
```

---

### 9.3 打卡按钮状态控制

```javascript
// checkedToday === true → 按钮置灰，显示「今日已打卡」
// checkedToday === false → 按钮可点击，显示「打卡」
const isCheckedToday = task.checkedToday;
```

---

### 9.4 SSE 流式对话的完整前端示例

```javascript
// 使用 fetch + ReadableStream（推荐使用）
async function sendMessage(message) {
  const response = await fetch('http://localhost:3000/api/ai/chat', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message })
  });

  if (!response.ok) {
    const err = await response.json();
    alert(err.message);
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let aiReply = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();
    for (const line of lines) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data === '[DONE]') {
          console.log('对话结束', aiReply);
          return;
        }
        try {
          const json = JSON.parse(data);
          aiReply += json.text;
          // 实时更新 UI 显示
          updateChatUI(json.text);
        } catch (e) {}
      }
    }
  }
}
```

---

### 9.5 常见错误码

| code | message | 处理方式 |
|------|---------|---------|
| 400 | 今日已打卡 | 禁用打卡按钮 |
| 401 | 邮箱或密码错误 | 跳转登录页 |
| 404 | 任务不存在 | 刷新任务列表 |
| 400 | 邀请码无效 | 提示用户检查输入 |

---

### 9.6 期中演示建议

- **Mock 模式**：无需配置 API Key，AI 接口返回随机预设回复，可直接演示对话流程
- **数据库**：SQLite 文件在 `data/digital_life.db`，可以直接发给评委查看数据
- **接口测试**：推荐使用 Apifox / Postman 导入本文档进行联调

---

*如有疑问，联系后端负责人：陈锦彤*
