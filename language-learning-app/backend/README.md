# Language Learning Backend

FastAPI 后端服务

## 🚀 快速开始

### 1. 创建虚拟环境
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

### 2. 安装依赖
```bash
pip install -r requirements.txt
```

### 3. 配置环境变量
```bash
cp .env.example .env
# 编辑 .env 文件,填入你的配置
```

### 4. 初始化数据库
```bash
# 创建迁移
alembic revision --autogenerate -m "Initial migration"

# 执行迁移
alembic upgrade head
```

### 5. 启动服务
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

访问: http://localhost:8000/docs

## 📁 项目结构

```
backend/
├── app/
│   ├── api/           # API 路由
│   ├── core/          # 核心配置
│   ├── db/            # 数据库配置
│   ├── models/        # 数据库模型
│   ├── schemas/       # Pydantic 模型
│   ├── services/      # 业务逻辑
│   └── main.py        # 应用入口
├── alembic/           # 数据库迁移
├── requirements.txt   # 依赖
└── .env              # 环境变量
```

## 🔑 API 认证

使用 JWT Token 进行认证:

```bash
# 获取 Token
curl -X POST "http://localhost:8000/api/v1/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password"}'

# 使用 Token
curl -X GET "http://localhost:8000/api/v1/words/search" \
  -H "Authorization: Bearer {your-token}"
```

## 📊 数据库

使用 PostgreSQL 作为主数据库,Redis 作为缓存。

确保已安装并启动这两个服务。
