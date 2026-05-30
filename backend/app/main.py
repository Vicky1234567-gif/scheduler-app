"""FastAPI 应用入口"""
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from apscheduler.schedulers.asyncio import AsyncIOScheduler

from app.config import CORS_ORIGINS
from app.database import init_db
from app.routers import auth, events, todos
from app.services.reminder import get_upcoming_reminders

scheduler = AsyncIOScheduler()


async def check_reminders():
    """定时任务：检查并发送提醒"""
    reminders = await get_upcoming_reminders()
    # 在真实应用中，这里会通过 WebSocket 或推送通知发送给前端
    if reminders:
        for r in reminders:
            print(f"[提醒] 日程「{r['title']}」即将开始！")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """应用生命周期：初始化数据库和定时任务"""
    await init_db()
    scheduler.add_job(check_reminders, "interval", minutes=1, id="check_reminders")
    scheduler.start()
    yield
    scheduler.shutdown()


app = FastAPI(
    title="日程规划 API",
    description="一个清新简洁的日程规划应用后端",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS 中间件
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(auth.router)
app.include_router(events.router)
app.include_router(todos.router)


@app.get("/")
async def root():
    """健康检查"""
    return {"message": "日程规划 API 运行中", "version": "1.0.0"}
