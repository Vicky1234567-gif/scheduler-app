"""待办事项路由"""
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, and_
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.deps import get_current_user
from app.models.todo import Todo
from app.models.user import User
from app.schemas.todo import TodoCreate, TodoUpdate, TodoResponse

router = APIRouter(prefix="/api/todos", tags=["待办"])


@router.get("", response_model=list[TodoResponse])
async def list_todos(
    completed: bool | None = Query(None, description="筛选完成状态"),
    priority: str | None = Query(None, description="筛选优先级"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """获取当前用户的待办列表"""
    conditions = [Todo.user_id == current_user.id]
    if completed is not None:
        conditions.append(Todo.is_completed == completed)
    if priority:
        conditions.append(Todo.priority == priority)

    result = await db.execute(
        select(Todo).where(and_(*conditions)).order_by(Todo.created_at.desc())
    )
    todos = result.scalars().all()
    return todos


@router.post("", response_model=TodoResponse, status_code=status.HTTP_201_CREATED)
async def create_todo(
    data: TodoCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """创建待办事项"""
    todo = Todo(
        user_id=current_user.id,
        title=data.title,
        description=data.description,
        priority=data.priority,
        due_date=data.due_date,
        event_id=data.event_id,
    )
    db.add(todo)
    await db.commit()
    await db.refresh(todo)
    return todo


@router.put("/{todo_id}", response_model=TodoResponse)
async def update_todo(
    todo_id: int,
    data: TodoUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """更新待办事项"""
    result = await db.execute(
        select(Todo).where(and_(Todo.id == todo_id, Todo.user_id == current_user.id))
    )
    todo = result.scalar_one_or_none()
    if not todo:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="待办不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(todo, field, value)

    await db.commit()
    await db.refresh(todo)
    return todo


@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """删除待办事项"""
    result = await db.execute(
        select(Todo).where(and_(Todo.id == todo_id, Todo.user_id == current_user.id))
    )
    todo = result.scalar_one_or_none()
    if not todo:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="待办不存在")
    await db.delete(todo)
    await db.commit()
