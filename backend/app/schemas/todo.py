"""待办事项请求/响应 Schema"""
from datetime import datetime

from pydantic import BaseModel, Field

from app.models.todo import Priority


class TodoCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str | None = None
    priority: Priority = Priority.MEDIUM
    due_date: datetime | None = None
    event_id: int | None = None


class TodoUpdate(BaseModel):
    title: str | None = Field(None, min_length=1, max_length=200)
    description: str | None = None
    is_completed: bool | None = None
    priority: Priority | None = None
    due_date: datetime | None = None
    event_id: int | None = None


class TodoResponse(BaseModel):
    id: int
    user_id: int
    title: str
    description: str | None
    is_completed: bool
    priority: Priority
    due_date: datetime | None
    event_id: int | None
    created_at: datetime

    model_config = {"from_attributes": True}
