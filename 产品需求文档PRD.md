# 英语学习工具产品需求文档 (PRD)

**版本**: v1.0  
**创建日期**: 2025-11-20  
**平台**: 网页端 + 微信小程序端

---

## 📋 目录
1. [项目概述](#项目概述)
2. [产品定位](#产品定位)
3. [目标用户](#目标用户)
4. [核心功能](#核心功能)
5. [用户故事](#用户故事)
6. [界面设计](#界面设计)
7. [技术架构](#技术架构)
8. [API 接口设计](#api-接口设计)
9. [数据库设计](#数据库设计)
10. [开发优先级](#开发优先级)
11. [测试计划](#测试计划)

---

## 🎯 项目概述

### 产品愿景
打造一款基于 AI 的智能英语学习工具,通过视觉化、互动化、趣味化的方式,帮助用户高效记忆和掌握英语词汇。

### 产品特色
- ✅ AI 生成词汇关联图片,增强视觉记忆
- ✅ 智能闪卡系统,科学复习机制
- ✅ 故事化学习,让单词在场景中活起来
- ✅ 多语言支持,一站式语言学习平台
- ✅ 跨平台使用,网页端 + 小程序无缝切换

### 角色设定
系统作为专业英语学习助手,能够提供:
- 词汇的深度解析和趣味学习方案
- 智能化的学习路径推荐
- 个性化的记忆辅助功能

---

## 👥 目标用户

### 主要用户群体
1. **学生群体**: 需要背单词应对考试(中考、高考、四六级、托福雅思等)
2. **职场人士**: 需要提升英语水平,阅读英文资料
3. **语言爱好者**: 自学多国语言,拓展知识面
4. **教育工作者**: 辅助教学,制作学习材料

### 用户痛点
- 单词记不住,容易遗忘
- 死记硬背枯燥无味
- 缺乏应用场景和语境
- 学习资料分散,效率低下

---

## 🚀 核心功能

### 1️⃣ 单词查询与解析模块 (Search)

#### 功能描述
用户输入英文单词或句子,系统提供全方位的语言学习信息。

#### 详细功能点

**📝 基础信息展示**
- **输入**: 英文单词或句子
- **输出内容**:
  - 📢 **发音**: 
    - 英式发音 (UK) + 音标
    - 美式发音 (US) + 音标
    - 点击播放语音
    - 支持句子朗读功能
  - 📖 **释义**:
    - 中文翻译
    - 词性标注 (n. v. adj. adv. 等)
    - 多义项分别列出
  - 💡 **语境化示例**:
    - 至少 3 条自然语句示例
    - 每条例句包含:
      - 完整的上下文场景
      - 中文翻译
      - 单词在句中的高亮显示

**🖼️ AI 图片生成**
- 自动生成与词汇相关联的视觉图片
- 图片风格: 简洁、美观、易于理解
- **交互功能**:
  - 🔄 重新生成 (如对结果不满意)
  - 💾 保存到本地 (单词 + 图片打包)
  - 📌 添加到词汇本

**💬 AI 智能对话**
- 点击"Ask about this word"功能
- 可以询问:
  - 词源溯源 (Etymology)
  - 词根词缀分析
  - 同义词/反义词
  - 使用场景建议
  - 相关文化背景知识
- 对话式交互,深度理解单词

---

### 2️⃣ 词汇本模块 (Notebook)

#### 功能描述
保存和管理用户查询过的单词,提供复习和创意学习功能。

#### 详细功能点

**📚 词汇管理**
- 自动收录查询过的单词
- 显示内容:
  - 单词 + 缩略图片
  - 简要释义
  - 添加时间
- 支持操作:
  - ✏️ 编辑笔记
  - 🗑️ 删除单词
  - 🔍 搜索过滤
  - 🏷️ 标签分类 (如: 四级、商务英语、日常用语等)

**✨ AI 故事生成器**
- 用户勾选多个单词 (建议 3-10 个)
- 点击"生成故事"按钮
- AI 生成一段连贯的小故事,包含所选单词
- 故事特点:
  - 情节自然流畅
  - 所选单词**加粗高亮**显示
  - 提供中文翻译
  - 帮助在场景中理解和记忆单词
- 支持:
  - 🔄 重新生成不同故事
  - 💾 保存故事到本地
  - 📤 分享故事

---

### 3️⃣ 闪卡学习模块 (Study)

#### 功能描述
将查询过的单词转化为智能闪卡,通过翻转记忆法进行高效复习。

#### 详细功能点

**🎴 闪卡设计**

**正面 (Front)**:
- 显示单词 (大字号,清晰可见)
- 显示 AI 生成的关联图片
- 简洁美观的卡片设计

**背面 (Back)**:
- 音标和发音
- 中文释义
- 词性
- 2-3 条精选例句 + 翻译
- 点击播放发音

**🎮 交互操作**
- **翻转卡片**: 点击卡片翻转查看答案
- **切换单词**: 
  - ⬅️ 左键: 上一个单词
  - ➡️ 右键: 下一个单词
  - 支持键盘快捷键 (← →)
  - 支持手势滑动 (移动端)
- **学习标记**:
  - ✅ 已掌握
  - ❓ 需复习
  - ❌ 不熟悉
- **进度追踪**:
  - 显示当前进度 (如: 5/20)
  - 显示学习统计数据

**🔁 智能复习算法**
- 基于艾宾浩斯遗忘曲线
- 标记为"不熟悉"的单词增加复习频率
- 已掌握的单词降低出现频率

---

### 4️⃣ 设置与多语言支持

#### 功能描述
通过右上角设置按钮,实现多语言学习和个性化配置。

#### 详细功能点

**🌍 多语言切换**
支持的语言:
- 🇬🇧 英语 (English)
- 🇯🇵 日语 (Japanese) - 参考图中 Deffie 应用
- 🇫🇷 法语 (French)
- 🇩🇪 德语 (German)
- 🇰🇷 韩语 (Korean)
- 🇪🇸 西班牙语 (Spanish)

**切换模式**:
- 学习语言 ⇄ 母语 互译
- 例如: 日语 → 中文 或 中文 → 日语

**⚙️ 其他设置**
- 界面语言
- 发音偏好 (英音/美音)
- 主题模式 (浅色/深色)
- 字体大小调整
- 每日学习目标设置
- 通知提醒设置

---

## 📖 用户故事

### 用户故事 1: 查询单词
**作为** 一名英语学习者  
**我想要** 快速查询单词的释义、发音和例句  
**以便于** 理解和学习新单词

**验收标准**:
- ✅ 输入单词后 2 秒内返回结果
- ✅ 显示音标、中文释义、词性
- ✅ 提供至少 3 条真实例句
- ✅ 支持点击播放发音
- ✅ 自动生成关联图片

**优先级**: 高 (P0)

---

### 用户故事 2: AI 图片生成
**作为** 一名视觉学习者  
**我想要** 为每个单词生成视觉化图片  
**以便于** 通过图像增强记忆效果

**验收标准**:
- ✅ 自动为单词生成相关图片
- ✅ 图片加载时间 < 5 秒
- ✅ 支持重新生成功能
- ✅ 支持保存图片到本地
- ✅ 图片质量清晰,与单词相关

**优先级**: 高 (P0)

---

### 用户故事 3: 保存到词汇本
**作为** 一名持续学习者  
**我想要** 保存查询过的单词到词汇本  
**以便于** 后续复习和管理

**验收标准**:
- ✅ 一键保存单词和图片
- ✅ 词汇本按时间倒序排列
- ✅ 支持搜索和过滤
- ✅ 支持标签分类
- ✅ 支持删除和编辑

**优先级**: 高 (P0)

---

### 用户故事 4: 闪卡学习
**作为** 一名备考学生  
**我想要** 通过闪卡方式复习单词  
**以便于** 快速记忆大量词汇

**验收标准**:
- ✅ 正面显示单词和图片
- ✅ 背面显示释义和例句
- ✅ 支持翻转动画
- ✅ 支持左右切换
- ✅ 显示学习进度

**优先级**: 高 (P0)

---

### 用户故事 5: AI 故事生成
**作为** 一名创意学习者  
**我想要** 用多个单词生成故事  
**以便于** 在场景中理解和记忆单词

**验收标准**:
- ✅ 选择 3-10 个单词
- ✅ 生成连贯的故事
- ✅ 单词在故事中高亮显示
- ✅ 提供中文翻译
- ✅ 支持重新生成

**优先级**: 中 (P1)

---

### 用户故事 6: AI 对话功能
**作为** 一名深度学习者  
**我想要** 与 AI 对话了解单词深层信息  
**以便于** 掌握词源、用法和文化背景

**验收标准**:
- ✅ 支持自然语言提问
- ✅ AI 提供详细解答
- ✅ 支持连续对话
- ✅ 回复时间 < 3 秒
- ✅ 答案准确且有帮助

**优先级**: 中 (P1)

---

### 用户故事 7: 多语言支持
**作为** 一名多语言学习者  
**我想要** 学习除英语外的其他语言  
**以便于** 使用同一工具学习多种语言

**验收标准**:
- ✅ 支持至少 6 种语言
- ✅ 切换语言方向 (中→英 / 英→中)
- ✅ 所有核心功能适用于各语言
- ✅ 界面语言可独立设置

**优先级**: 中 (P1)

---

## 🎨 界面设计

### 整体布局

```
┌─────────────────────────────────────────┐
│  Logo          [🔍 Search] [📚] [📖]  ⚙️│  ← 顶部导航栏
├─────────────────────────────────────────┤
│                                         │
│          [输入框: 输入单词或句子]        │  ← 搜索区域
│                                         │
├─────────────────────────────────────────┤
│                                         │
│    [单词卡片]                            │
│    ┌───────────────────┐                │
│    │   [AI 生成图片]    │                │  ← 中间展示区
│    │   单词 + 音标      │                │
│    │   释义 + 例句      │                │
│    └───────────────────┘                │
│    [💬 Ask AI]  [💾 Save]  [🔄 Regen]   │
│                                         │
├─────────────────────────────────────────┤
│  [🔍Search] [📚Notebook] [📖Study]      │  ← 底部导航
└─────────────────────────────────────────┘
```

### 设计风格参考
- **配色**: 清新、现代、护眼 (参考图中的蓝色/粉色渐变)
- **字体**: 
  - 中文: 思源黑体、苹方
  - 英文: Roboto、Open Sans
- **图标**: 简洁扁平化设计
- **动效**: 流畅的过渡动画,提升用户体验

### 响应式设计
- 网页端: 适配桌面、平板、手机
- 小程序端: 优化触摸操作体验

---

## 🏗️ 技术架构

### 整体架构图

```
┌─────────────────────────────────────────────────────┐
│                   客户端层                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Web 网页 │  │ 小程序端 │  │ 移动 App │          │
│  └──────────┘  └──────────┘  └──────────┘          │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│                   API 网关层                         │
│          (认证、限流、路由、负载均衡)                 │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│                  业务服务层                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ 用户服务 │  │ 词汇服务 │  │ 学习服务 │          │
│  └──────────┘  └──────────┘  └──────────┘          │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│                  第三方服务层                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ AI 对话  │  │ 图片生成 │  │ 词典 API │          │
│  │ (GPT)    │  │ (DALL-E) │  │          │          │
│  └──────────┘  └──────────┘  └──────────┘          │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│                   数据层                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ MySQL/   │  │  Redis   │  │ 云存储   │          │
│  │PostgreSQL│  │  缓存    │  │ (图片)   │          │
│  └──────────┘  └──────────┘  └──────────┘          │
└─────────────────────────────────────────────────────┘
```

### 技术选型

**前端技术栈**
- 框架: React 18+ / Vue 3+
- 状态管理: Redux Toolkit / Pinia
- UI 组件库: Ant Design / Element Plus
- 构建工具: Vite / Webpack
- 样式: Tailwind CSS / Sass
- 类型检查: TypeScript

**后端技术栈**
- 语言: Node.js (TypeScript) / Python 3.10+
- 框架: Express / NestJS / FastAPI
- ORM: TypeORM / Prisma / SQLAlchemy
- API 文档: Swagger / OpenAPI
- 日志: Winston / Python logging

**数据库**
- 主数据库: PostgreSQL 14+ (关系型数据)
- 缓存: Redis 7+ (会话、热点数据)
- 搜索: Elasticsearch (可选,全文搜索)

**第三方服务**
- AI 对话: OpenAI GPT-4 / Claude API
- 图片生成: DALL-E 3 / Stable Diffusion
- 词典 API: Cambridge Dictionary / 有道词典
- 语音合成: Azure TTS / Google TTS
- 云存储: AWS S3 / 阿里云 OSS
- CDN: Cloudflare / 腾讯云 CDN

---

## 💻 技术要求

### 前端技术栈

**网页端**:
- 框架: React / Vue.js
- UI 组件库: Ant Design / Material-UI
- 状态管理: Redux / Vuex
- 路由: React Router / Vue Router

**小程序端**:
- 微信小程序原生开发 / uni-app (跨平台)
- 组件库: Vant Weapp / ColorUI

### 后端技术栈
- 语言: Node.js / Python
- 框架: Express / FastAPI
- 数据库: MongoDB / PostgreSQL
- 缓存: Redis

### AI 功能集成
- **翻译与词典 API**: 
  - Google Translate API
  - 有道词典 API
  - Cambridge Dictionary API
- **AI 对话**:
  - OpenAI GPT API
  - Claude API
- **图片生成**:
  - DALL-E API
  - Stable Diffusion
  - Midjourney API

### 其他技术
- **语音合成**: Web Speech API / 百度 TTS
- **用户认证**: JWT / OAuth 2.0
- **云存储**: AWS S3 / 阿里云 OSS (存储图片)
- **CDN**: 加速图片和静态资源加载

---

## 🔌 API 接口设计

### 1. 用户相关接口

#### 1.1 用户注册
```
POST /api/v1/auth/register
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "password123",
  "username": "张三"
}

Response (200):
{
  "code": 0,
  "message": "注册成功",
  "data": {
    "userId": "uuid-xxx",
    "token": "jwt-token-xxx"
  }
}
```

#### 1.2 用户登录
```
POST /api/v1/auth/login
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "code": 0,
  "message": "登录成功",
  "data": {
    "userId": "uuid-xxx",
    "username": "张三",
    "token": "jwt-token-xxx",
    "expiresIn": 86400
  }
}
```

#### 1.3 获取用户信息
```
GET /api/v1/users/profile
Authorization: Bearer {token}

Response (200):
{
  "code": 0,
  "data": {
    "userId": "uuid-xxx",
    "username": "张三",
    "email": "user@example.com",
    "avatar": "https://cdn.example.com/avatar.jpg",
    "settings": {
      "learningLanguage": "en",
      "nativeLanguage": "zh",
      "pronunciation": "us",
      "theme": "light"
    },
    "stats": {
      "totalWords": 523,
      "studyDays": 45,
      "streak": 7
    }
  }
}
```

---

### 2. 单词查询接口

#### 2.1 查询单词
```
POST /api/v1/words/search
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "word": "hello",
  "language": "en",
  "targetLanguage": "zh"
}

Response (200):
{
  "code": 0,
  "data": {
    "word": "hello",
    "phonetic": {
      "uk": "/həˈləʊ/",
      "us": "/həˈloʊ/",
      "audioUk": "https://cdn.example.com/audio/uk/hello.mp3",
      "audioUs": "https://cdn.example.com/audio/us/hello.mp3"
    },
    "definitions": [
      {
        "partOfSpeech": "int.",
        "meaning": "你好; 哈喽",
        "examples": [
          {
            "sentence": "Hello, how are you today?",
            "translation": "你好,你今天怎么样?",
            "context": "日常问候"
          },
          {
            "sentence": "She said hello to everyone in the room.",
            "translation": "她向房间里的每个人打招呼。",
            "context": "社交场合"
          }
        ]
      }
    ],
    "imageUrl": null,
    "createdAt": "2025-11-20T10:30:00Z"
  }
}
```

#### 2.2 生成 AI 图片
```
POST /api/v1/words/generate-image
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "word": "hello",
  "style": "simple" // simple, cartoon, realistic
}

Response (200):
{
  "code": 0,
  "data": {
    "imageUrl": "https://cdn.example.com/images/hello-xxx.png",
    "taskId": "task-xxx"
  }
}
```

---

### 3. 词汇本接口

#### 3.1 保存单词到词汇本
```
POST /api/v1/vocabulary/words
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "word": "hello",
  "imageUrl": "https://cdn.example.com/images/hello.png",
  "tags": ["日常", "初级"]
}

Response (200):
{
  "code": 0,
  "message": "保存成功",
  "data": {
    "wordId": "word-uuid-xxx",
    "createdAt": "2025-11-20T10:30:00Z"
  }
}
```

#### 3.2 获取词汇本列表
```
GET /api/v1/vocabulary/words?page=1&limit=20&tag=日常
Authorization: Bearer {token}

Response (200):
{
  "code": 0,
  "data": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "words": [
      {
        "wordId": "word-uuid-xxx",
        "word": "hello",
        "meaning": "你好",
        "imageUrl": "https://cdn.example.com/images/hello.png",
        "tags": ["日常", "初级"],
        "addedAt": "2025-11-20T10:30:00Z",
        "reviewCount": 5,
        "mastery": 0.8
      }
    ]
  }
}
```

#### 3.3 删除单词
```
DELETE /api/v1/vocabulary/words/{wordId}
Authorization: Bearer {token}

Response (200):
{
  "code": 0,
  "message": "删除成功"
}
```

---

### 4. AI 功能接口

#### 4.1 AI 对话
```
POST /api/v1/ai/chat
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "word": "hello",
  "question": "这个单词的词源是什么?",
  "conversationId": "conv-xxx" // 可选,用于连续对话
}

Response (200):
{
  "code": 0,
  "data": {
    "answer": "\"Hello\" 源于古英语 \"hǽl\"...",
    "conversationId": "conv-xxx",
    "messageId": "msg-xxx"
  }
}
```

#### 4.2 生成故事
```
POST /api/v1/ai/generate-story
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "words": ["hello", "world", "beautiful"],
  "language": "en",
  "targetLanguage": "zh"
}

Response (200):
{
  "code": 0,
  "data": {
    "story": "In a **beautiful** **world**, people greet each other with a warm **hello**...",
    "translation": "在一个美丽的世界里，人们用温暖的问候互相打招呼...",
    "storyId": "story-xxx"
  }
}
```

---

### 5. 闪卡学习接口

#### 5.1 获取学习闪卡列表
```
GET /api/v1/study/flashcards?mode=review
Authorization: Bearer {token}

Response (200):
{
  "code": 0,
  "data": {
    "total": 20,
    "cards": [
      {
        "cardId": "card-xxx",
        "word": "hello",
        "imageUrl": "https://cdn.example.com/images/hello.png",
        "phonetic": "/həˈloʊ/",
        "meaning": "你好",
        "examples": ["..."],
        "nextReviewAt": "2025-11-21T10:00:00Z",
        "difficulty": 0.5
      }
    ]
  }
}
```

#### 5.2 提交学习结果
```
POST /api/v1/study/submit
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "cardId": "card-xxx",
  "result": "known" // known, uncertain, unknown
}

Response (200):
{
  "code": 0,
  "data": {
    "nextReviewAt": "2025-11-25T10:00:00Z",
    "newDifficulty": 0.3
  }
}
```

---

### 6. 设置接口

#### 6.1 更新用户设置
```
PUT /api/v1/users/settings
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "learningLanguage": "ja",
  "nativeLanguage": "zh",
  "pronunciation": "us",
  "theme": "dark"
}

Response (200):
{
  "code": 0,
  "message": "设置更新成功"
}
```

---

### API 通用规范

**请求头 (Request Headers)**
```
Authorization: Bearer {jwt-token}
Content-Type: application/json
Accept-Language: zh-CN
```

**响应格式 (Response Format)**
```json
{
  "code": 0,           // 0 表示成功,其他表示错误码
  "message": "成功",    // 提示信息
  "data": {},          // 响应数据
  "timestamp": 1700123456789
}
```

**错误码定义**
- `0`: 成功
- `400`: 参数错误
- `401`: 未授权
- `403`: 无权限
- `404`: 资源不存在
- `429`: 请求过于频繁
- `500`: 服务器错误
- `1001`: 用户不存在
- `1002`: 密码错误
- `2001`: 单词不存在
- `3001`: AI 调用失败

---

## 🗄️ 数据库设计

### 数据库表结构

#### 1. 用户表 (users)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  username VARCHAR(100) NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login_at TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  is_premium BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
```

#### 2. 用户设置表 (user_settings)
```sql
CREATE TABLE user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  learning_language VARCHAR(10) DEFAULT 'en',
  native_language VARCHAR(10) DEFAULT 'zh',
  pronunciation VARCHAR(10) DEFAULT 'us', -- us, uk
  theme VARCHAR(20) DEFAULT 'light', -- light, dark
  font_size INTEGER DEFAULT 16,
  daily_goal INTEGER DEFAULT 20,
  notification_enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

CREATE INDEX idx_user_settings_user_id ON user_settings(user_id);
```

#### 3. 单词表 (words)
```sql
CREATE TABLE words (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word VARCHAR(100) NOT NULL,
  language VARCHAR(10) NOT NULL,
  phonetic_uk VARCHAR(100),
  phonetic_us VARCHAR(100),
  audio_url_uk TEXT,
  audio_url_us TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(word, language)
);

CREATE INDEX idx_words_word ON words(word);
CREATE INDEX idx_words_language ON words(language);
```

#### 4. 单词释义表 (word_definitions)
```sql
CREATE TABLE word_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word_id UUID REFERENCES words(id) ON DELETE CASCADE,
  part_of_speech VARCHAR(50), -- n., v., adj., adv., etc.
  meaning TEXT NOT NULL,
  target_language VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_word_definitions_word_id ON word_definitions(word_id);
```

#### 5. 例句表 (word_examples)
```sql
CREATE TABLE word_examples (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  definition_id UUID REFERENCES word_definitions(id) ON DELETE CASCADE,
  sentence TEXT NOT NULL,
  translation TEXT NOT NULL,
  context VARCHAR(200),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_word_examples_definition_id ON word_examples(definition_id);
```

#### 6. 词汇本表 (user_vocabulary)
```sql
CREATE TABLE user_vocabulary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  word_id UUID REFERENCES words(id) ON DELETE CASCADE,
  image_url TEXT,
  notes TEXT,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  review_count INTEGER DEFAULT 0,
  mastery_level FLOAT DEFAULT 0.0, -- 0.0 到 1.0
  last_reviewed_at TIMESTAMP,
  next_review_at TIMESTAMP,
  UNIQUE(user_id, word_id)
);

CREATE INDEX idx_user_vocabulary_user_id ON user_vocabulary(user_id);
CREATE INDEX idx_user_vocabulary_word_id ON user_vocabulary(word_id);
CREATE INDEX idx_user_vocabulary_next_review ON user_vocabulary(next_review_at);
```

#### 7. 标签表 (tags)
```sql
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(50) NOT NULL,
  color VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, name)
);

CREATE INDEX idx_tags_user_id ON tags(user_id);
```

#### 8. 单词-标签关联表 (vocabulary_tags)
```sql
CREATE TABLE vocabulary_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vocabulary_id UUID REFERENCES user_vocabulary(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(vocabulary_id, tag_id)
);

CREATE INDEX idx_vocabulary_tags_vocabulary_id ON vocabulary_tags(vocabulary_id);
CREATE INDEX idx_vocabulary_tags_tag_id ON vocabulary_tags(tag_id);
```

#### 9. 学习记录表 (study_sessions)
```sql
CREATE TABLE study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ended_at TIMESTAMP,
  words_studied INTEGER DEFAULT 0,
  cards_reviewed INTEGER DEFAULT 0,
  correct_count INTEGER DEFAULT 0,
  duration_seconds INTEGER DEFAULT 0
);

CREATE INDEX idx_study_sessions_user_id ON study_sessions(user_id);
CREATE INDEX idx_study_sessions_started_at ON study_sessions(started_at);
```

#### 10. 闪卡学习记录表 (flashcard_reviews)
```sql
CREATE TABLE flashcard_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  vocabulary_id UUID REFERENCES user_vocabulary(id) ON DELETE CASCADE,
  result VARCHAR(20) NOT NULL, -- known, uncertain, unknown
  reviewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  response_time_ms INTEGER
);

CREATE INDEX idx_flashcard_reviews_user_id ON flashcard_reviews(user_id);
CREATE INDEX idx_flashcard_reviews_vocabulary_id ON flashcard_reviews(vocabulary_id);
CREATE INDEX idx_flashcard_reviews_reviewed_at ON flashcard_reviews(reviewed_at);
```

#### 11. AI 生成图片表 (ai_images)
```sql
CREATE TABLE ai_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word_id UUID REFERENCES words(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  prompt TEXT,
  style VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_ai_images_word_id ON ai_images(word_id);
```

#### 12. AI 对话记录表 (ai_conversations)
```sql
CREATE TABLE ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  word_id UUID REFERENCES words(id),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ai_conversations_user_id ON ai_conversations(user_id);
CREATE INDEX idx_ai_conversations_word_id ON ai_conversations(word_id);
```

#### 13. 故事表 (stories)
```sql
CREATE TABLE stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200),
  content TEXT NOT NULL,
  translation TEXT,
  words JSON, -- 包含的单词列表
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_stories_user_id ON stories(user_id);
```

---

### 数据库关系图 (ER 图)

```
users (用户) ──┬── user_settings (用户设置) [1:1]
               ├── user_vocabulary (词汇本) [1:N]
               ├── study_sessions (学习记录) [1:N]
               ├── tags (标签) [1:N]
               ├── ai_conversations (AI对话) [1:N]
               └── stories (故事) [1:N]

words (单词) ──┬── word_definitions (释义) [1:N]
               ├── user_vocabulary (词汇本) [1:N]
               └── ai_images (AI图片) [1:N]

word_definitions (释义) ── word_examples (例句) [1:N]

user_vocabulary (词汇本) ──┬── vocabulary_tags (标签关联) [1:N]
                          └── flashcard_reviews (闪卡记录) [1:N]

tags (标签) ── vocabulary_tags (标签关联) [1:N]
```

---

### Redis 缓存设计

**缓存 Key 设计**:

```
# 用户会话
session:{userId} -> {token, expiresAt}
TTL: 24小时

# 单词查询结果
word:{word}:{language} -> {wordData}
TTL: 7天

# 用户词汇本列表
vocabulary:{userId}:list -> [wordIds]
TTL: 1小时

# 热门单词
hot:words:{language} -> [wordList]
TTL: 24小时

# API 限流
ratelimit:{userId}:{endpoint} -> count
TTL: 1分钟
```

---

## 📅 开发优先级

### MVP (最小可行产品) - Phase 1
**核心功能**:
1. ✅ 单词查询与基础信息展示
2. ✅ AI 图片生成
3. ✅ 词汇本保存功能
4. ✅ 闪卡基础功能 (翻转、切换)
5. ✅ 网页端开发

**预计时间**: 4-6 周

### Phase 2 - 增强功能
1. ✅ AI 对话功能
2. ✅ 故事生成器
3. ✅ 智能复习算法
4. ✅ 多语言支持
5. ✅ 小程序端开发

**预计时间**: 4-6 周

### Phase 3 - 高级功能
1. ✅ 用户系统 (注册、登录、数据同步)
2. ✅ 学习数据分析和可视化
3. ✅ 社区功能 (分享学习成果)
4. ✅ 付费高级功能 (无限 AI 调用、更多语言等)

**预计时间**: 6-8 周

---

## 📊 成功指标

### 用户指标
- 日活跃用户 (DAU)
- 用户留存率 (次日、7日、30日)
- 平均使用时长

### 功能指标
- 单词查询量
- 闪卡学习完成率
- AI 功能使用率
- 词汇本保存数量

### 商业指标
- 用户增长率
- 付费转化率 (如有付费功能)
- 用户满意度 (NPS 评分)

---

## 🎯 总结

本英语学习工具致力于通过 AI 技术和创新的学习方法,让语言学习变得更加高效、有趣、直观。通过视觉化记忆、场景化学习、科学化复习三大核心,帮助用户真正掌握语言,而不仅仅是死记硬背。

---

## 🧪 测试计划

### 单元测试
**目标**: 覆盖率 > 80%

**测试内容**:
- 工具函数测试
- API 接口测试
- 数据库 CRUD 测试
- AI 服务调用测试

**工具**:
- 前端: Jest + React Testing Library
- 后端: Jest / Pytest
- 覆盖率: Istanbul / Coverage.py

---

### 集成测试
**测试场景**:
1. 用户注册 → 登录 → 查询单词 → 保存词汇本 → 学习闪卡
2. AI 图片生成 → 保存 → 重新生成
3. 多单词选择 → 生成故事 → 保存
4. AI 对话 → 连续提问 → 获取答案

**工具**: Supertest / Postman

---

### 端到端测试 (E2E)
**测试流程**:
1. 完整用户注册登录流程
2. 查询单词并验证结果展示
3. 保存到词汇本并分类
4. 闪卡学习完整流程
5. 跨页面导航测试

**工具**: Playwright / Cypress

---

### 性能测试
**指标**:
- API 响应时间 < 200ms (P95)
- 页面加载时间 < 2s
- AI 调用响应 < 5s
- 支持 1000 并发用户

**工具**: JMeter / K6

---

### 用户验收测试 (UAT)
**测试用户**: 10-20 名真实用户
**测试周期**: 1-2 周
**收集指标**:
- 功能可用性
- 用户体验评分
- Bug 反馈
- 功能改进建议

---

## 📦 部署方案

### 开发环境
- 本地开发 (localhost)
- 热更新
- Mock 数据

### 测试环境
- 独立服务器
- 测试数据库
- CI/CD 自动部署

### 生产环境
- 负载均衡
- 数据库主从复制
- Redis 集群
- CDN 加速
- 定时备份
- 监控告警

**部署工具**:
- Docker + Docker Compose
- Kubernetes (可选)
- GitHub Actions / GitLab CI

---

## 📊 监控与运维

### 应用监控
- 服务健康检查
- API 性能监控
- 错误日志收集
- 用户行为分析

**工具**: Sentry, DataDog, Google Analytics

### 告警机制
- 服务宕机告警
- API 错误率 > 5% 告警
- 数据库连接异常告警
- AI 调用失败告警

**通知渠道**: 邮件、短信、钉钉/企业微信

---

## 🎯 总结

本英语学习工具致力于通过 AI 技术和创新的学习方法,让语言学习变得更加高效、有趣、直观。通过视觉化记忆、场景化学习、科学化复习三大核心,帮助用户真正掌握语言,而不仅仅是死记硬背。

**下一步行动**:
1. ✅ 需求文档已完成 (API、数据库、用户故事)
2. 📐 开始 UI/UX 设计和原型制作
3. 🏗️ 搭建开发环境和技术架构
4. 💻 启动 MVP 开发 (4-6 周)
5. 🧪 进行全面测试
6. 🚀 上线 Beta 版本

---

**文档更新记录**:
- v1.0 (2025-11-20): 初始版本,包含完整需求、API、数据库设计
 