"""提醒通知服务"""
from datetime import datetime, timedelta, timezone

from sqlalchemy import select, and_
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import async_session
from app.models.event import Event


async def get_upcoming_reminders() -> list[dict]:
    """扫描需要提醒的日程（即将在提醒时间内且未发送提醒）"""
    now = datetime.now(timezone.utc)

    async with async_session() as db:
        result = await db.execute(
            select(Event).where(
                and_(
                    Event.reminder_sent == False,
                    Event.reminder_minutes > 0,
                )
            )
        )
        events = result.scalars().all()

        reminders = []
        for event in events:
            remind_at = event.start_time - timedelta(minutes=event.reminder_minutes)
            # 如果提醒时间已到（在最近 5 分钟内）
            if remind_at <= now <= remind_at + timedelta(minutes=5):
                reminders.append({
                    "id": event.id,
                    "user_id": event.user_id,
                    "title": event.title,
                    "start_time": event.start_time.isoformat(),
                })
                event.reminder_sent = True

        await db.commit()
    return reminders
