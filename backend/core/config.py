from pydantic import BaseSettings 
from typing import List, Optional 
 
class Settings(BaseSettings): 
    PROJECT_NAME: str = "Todo App Backend - Phase II" 
    VERSION: str = "1.0.0" 
    API_V1_STR: str = "/api" 
 
    # Database settings
    DATABASE_URL: str = "sqlite:///./todo_app.db"  # Default to SQLite for local development
 
    # Auth settings 
    BETTER_AUTH_SECRET: str 
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days 
 
    # CORS settings 
    ALLOWED_ORIGINS: List[str] = [ 
        "http://localhost:3000",  # Next.js default 
        "http://localhost:3001",  # Alternative Next.js port 
        "http://127.0.0.1:3000", 
        "http://127.0.0.1:3001", 
    ] 
 
    class Config: 
        env_file = ".env" 
 
settings = Settings() 
