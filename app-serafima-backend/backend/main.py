import sys
from contextlib import asynccontextmanager
from typing import AsyncIterator

from aiomcache import Client
from fastapi import FastAPI
from fastapi import Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.routing import APIRouter
from fastapi.staticfiles import StaticFiles
from fastapi_cache import FastAPICache
from fastapi_cache.backends.memcached import MemcachedBackend
from loguru import logger

from api import router
from auth.init import init_permissions
from exceptions.api import APIException
from middleware.logging import LoggingMiddleware
from settings import config


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    client = Client(host="127.0.0.1")
    FastAPICache.init(MemcachedBackend(client), prefix="fastapi-cache")
    init_permissions()
    yield


app = FastAPI(
    title="SERAFIMA",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
    lifespan=lifespan,
)


app.mount(
    "/api/uploads/", StaticFiles(directory=config.UPLOAD_DIRECTORY), name="uploads"
)


main_api_router = APIRouter(prefix="/api")
main_api_router.include_router(router)

app.include_router(main_api_router)


app.add_middleware(LoggingMiddleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(APIException)
async def api_exception_handler(request: Request, exc: APIException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"error_code": exc.error_code, "detail": exc.msg},
    )


# Удаляем стандартный обработчик логов и добавляем кастомный
logger.remove()
logger.add(
    sys.stdout,
    format="{time:YYYY-MM-DD HH:mm:ss.SSS} | {level} | {name} | {file.path}:{function}:{line} - {message} - {extra}",
)
