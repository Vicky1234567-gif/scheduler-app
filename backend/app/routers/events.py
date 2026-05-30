"""日程事件路由"""
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, and_
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user
from app.models.event import Event
from app.models.user import User
from app.schemas.event import EventCreate, EventUpdate, EventResponse

router = APIRouter(prefix="/api/events", tags=["日程"])


@router.get("", response_model=list[EventResponse])
async def list_events(
    start: datetime | None = Query(None, description="开始时间范围"),
    end: datetime | None = Query(None, description="结束时间范围"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """获取当前用户的日程列表，支持日期范围过滤"""
    conditions = [Event.user_id == current_user.id]
    if start:
        conditions.append(Event.end_time >= start)
    if end:
        conditions.append(Event.start_time <= end)

    result = await db.execute(
        select(Event).where(and_(*conditions)).order_by(Event.start_time)
    )
    events = result.scalars().all()
    return events


@router.post("", response_model=EventResponse, status_code=status.HTTP_201_CREATED)
async def create_event(
    data: EventCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """创建日程"""
    event = Event(
        user_id=current_user.id,
        title=data.title,
        description=data.description,
        start_time=data.start_time,
        end_time=data.end_time,
        is_all_day=data.is_all_day,
        color=data.color,
        reminder_minutes=data.reminder_minutes,
    )
    db.add(event)
    await db.commit()
    await db.refresh(event)
    return event


@router.get("/{event_id}", response_model=EventResponse)
async def get_event(
    event_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """获取单个日程详情"""
    result = await db.execute(
        select(Event).where(and_(Event.id == event_id, Event.user_id == current_user.id))
    )
    event = result.scalar_one_or_none()
    if not event:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="日程不存在")
    return event


@router.put("/{event_id}", response_model=EventResponse)
async def update_event(
    event_id: int,
    data: EventUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """更新日程"""
    result = await db.execute(
        select(Event).where(and_(Event.id == event_id, Event.user_id == current_user.id))
    )
    event = result.scalar_one_or_none()
    if not event:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="日程不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(event, field, value)

    await db.commit()
    await db.refresh(event)
    return event


@router.delete("/{event_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_event(
    event_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """删除日程"""
    result = await db.execute(
        select(Event).where(and_(Event.id == event_id, Event.user_id == current_user.id))
    )
    event = result.scalar_one_or_none()
    if not event:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="日程不存在")
    await db.delete(event)
    await db.commit()
