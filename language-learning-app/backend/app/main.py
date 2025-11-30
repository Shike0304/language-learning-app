from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

# 创建 FastAPI 应用
app = FastAPI(
    title="Language Learning API",
    description="AI-powered language learning platform API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# 配置 CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 根路由
@app.get("/")
async def root():
    return {
        "message": "Welcome to Language Learning API",
        "version": "1.0.0",
        "docs": "/docs",
    }

# 健康检查
@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# 导入路由 (稍后添加)
# from app.api.v1 import auth, words, vocabulary, study
# app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
# app.include_router(words.router, prefix="/api/v1/words", tags=["words"])
# app.include_router(vocabulary.router, prefix="/api/v1/vocabulary", tags=["vocabulary"])
# app.include_router(study.router, prefix="/api/v1/study", tags=["study"])
