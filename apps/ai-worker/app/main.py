"""FastAPI 入口：M0.10 骨架。

- /health：健康检查（Docker 探针 + NestJS ai-client 探活）
- 内部鉴权中间件：除 /health、/docs、/openapi.json 外，要求 X-Internal-Token 头，
  由 NestJS 侧 ai-client 注入（详见方案 §9.1 通信约定）。M0.12 将进一步细化。
"""
from fastapi import FastAPI, Header, HTTPException
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.logging import get_logger

logger = get_logger()
app = FastAPI(title=settings.app_name, version="0.1.0")

# 免鉴白名单
_PUBLIC_PATHS = {"/health", "/docs", "/openapi.json", "/redoc"}


@app.middleware("http")
async def internal_token_guard(request, call_next):
    if request.url.path not in _PUBLIC_PATHS:
        if request.headers.get("X-Internal-Token") != settings.internal_token:
            raise HTTPException(status_code=401, detail="invalid internal token")
    return await call_next(request)


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": settings.app_name}


@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc: HTTPException):
    return JSONResponse(status_code=exc.status_code, content={"detail": exc.detail})
