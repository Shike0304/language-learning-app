from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # 项目信息
    PROJECT_NAME: str = "Language Learning API"
    VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"
    
    # 数据库
    DATABASE_URL: str = "postgresql://postgres:password@localhost:5432/language_learning"
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # JWT
    SECRET_KEY: str = "your-secret-key-change-this"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours
    
    # OpenAI
    OPENAI_API_KEY: str = ""
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://127.0.0.1:3000"]
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
