# 🌍 AI 英语学习工具

基于 AI 的智能语言学习平台,通过视觉化、互动化、趣味化的方式帮助用户高效学习英语。

## 📦 项目结构

```
language-learning-app/
├── frontend/          # React 前端项目
├── backend/           # Python FastAPI 后端项目
├── database/          # 数据库初始化脚本
├── docs/              # 项目文档
├── docker-compose.yml # Docker 编排配置
└── README.md          # 项目说明
```

## 🚀 技术栈

### 前端
- **框架**: React 18+ (TypeScript)
- **状态管理**: Redux Toolkit
- **UI 组件**: Ant Design
- **路由**: React Router v6
- **样式**: Tailwind CSS
- **构建工具**: Vite
- **HTTP 客户端**: Axios

### 后端
- **语言**: Python 3.10+
- **框架**: FastAPI
- **ORM**: SQLAlchemy
- **数据验证**: Pydantic
- **认证**: JWT
- **API 文档**: Swagger/OpenAPI

### 数据库
- **主数据库**: PostgreSQL 14+
- **缓存**: Redis 7+

### AI 服务
- **对话**: OpenAI GPT-4
- **图片生成**: DALL-E 3
- **词典**: Cambridge Dictionary API

## 📋 功能特性

- ✅ 单词查询与 AI 图片生成
- ✅ 智能词汇本管理
- ✅ 闪卡学习系统
- ✅ AI 对话深度学习
- ✅ 故事生成器
- ✅ 多语言支持

## 🛠️ 开发环境要求

### 必需
- Node.js >= 18.0.0
- Python >= 3.10
- PostgreSQL >= 14
- Redis >= 7

### 推荐
- Docker & Docker Compose
- VS Code / Cursor

## 🚦 快速开始

### 1. 克隆项目
```bash
git clone <repository-url>
cd language-learning-app
```

### 2. 使用 Docker (推荐)
```bash
# 启动所有服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

访问:
- 前端: http://localhost:3000
- 后端 API: http://localhost:8000
- API 文档: http://localhost:8000/docs

### 3. 本地开发

#### 前端
```bash
cd frontend
npm install
npm run dev
```

#### 后端
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## 📝 环境变量配置

### 前端 (.env)
```
VITE_API_URL=http://localhost:8000
```

### 后端 (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/language_learning
REDIS_URL=redis://localhost:6379/0
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=your-openai-api-key
```

## 📚 文档

- [产品需求文档 (PRD)](../产品需求文档PRD.md)
- [UI/UX 设计文档](../UI-UX设计文档.md)
- [功能扩展规划](../功能扩展规划.md)
- [API 文档](http://localhost:8000/docs) (启动后端后访问)

## 🧪 测试

### 前端测试
```bash
cd frontend
npm run test
```

### 后端测试
```bash
cd backend
pytest
```

## 📦 部署

### 生产环境部署
```bash
# 构建并部署
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 License

MIT License

## 👥 团队

- 产品经理: [Your Name]
- 开发: [Your Name]

## 📞 联系方式

如有问题,请提交 Issue 或联系: your-email@example.com

---

**开发版本**: v1.0.0-alpha  
**最后更新**: 2025-11-20
