"""日程事件请求/响应 Schema"""
from datetime import datetime

from pydantic import BaseModel, Field


class EventCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str | None = None
    start_time: datetime
    end_time: datetime
    is_all_day: bool = False
    color: str = "#7eb8c9"
    reminder_minutes: int = 30


class EventUpdate(BaseModel):
    title: str | None = Field(None, min_length=1, max_length=200)
    description: str | None = None
    start_time: datetime | None = None
    end_time: datetime | None = None
    is_all_day: bool | None = None
    color: str | None = None
    reminder_minutes: int | None = None


class EventResponse(BaseModel):
    id: int
    user_id: int
    title: str
    description: str | None
    start_time: datetime
    end_time: datetime
    is_all_day: bool
    color: str
    reminder_minutes: int
    reminder_sent: bool
    created_at: datetime

    model_config = {"from_attributes": True}
