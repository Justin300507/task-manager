from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Path
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.task import Task
from app.models.user import User
from app.schemas.task import TaskCreate, TaskUpdate, TaskResponse
from app.utils.auth import get_current_user

task_router = APIRouter()


@task_router.get("/tasks", response_model=List[TaskResponse])
def get_tasks(
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve all tasks for the authenticated user with pagination."""
    tasks = db.query(Task).filter(Task.user_id == current_user.id).offset(offset).limit(limit).all()
    return tasks


@task_router.get("/tasks/{task_id}", response_model=TaskResponse)
def get_task_by_id(
    task_id: int = Path(..., description="The ID of the task to retrieve"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve a specific task by ID for the authenticated user."""
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@task_router.post("/tasks", response_model=TaskResponse, status_code=201)
def create_task(
    task_in: TaskCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new task for the authenticated user."""
    db_task = Task(**{k: v for k, v in task_in.dict().items() if hasattr(Task, k)}, user_id=current_user.id)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


@task_router.put("/tasks/{task_id}", response_model=TaskResponse)
def update_task(
    task_in: TaskUpdate,
    task_id: int = Path(..., description="The ID of the task to update"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update an existing task by ID for the authenticated user."""
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    for field, value in task_in.model_dump(exclude_unset=True).items():
        setattr(task, field, value)

    db.add(task)
    db.commit()
    db.refresh(task)
    return task


@task_router.patch("/tasks/{task_id}/complete", response_model=TaskResponse)
def complete_task(
    task_id: int = Path(..., description="The ID of the task to mark as complete"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Mark a task as complete for the authenticated user."""
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    task.is_complete = True
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


@task_router.patch("/tasks/{task_id}/incomplete", response_model=TaskResponse)
def incomplete_task(
    task_id: int = Path(..., description="The ID of the task to mark as incomplete"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Mark a task as incomplete for the authenticated user."""
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    task.is_complete = False
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


@task_router.delete("/tasks/{task_id}", status_code=204)
def delete_task(
    task_id: int = Path(..., description="The ID of the task to delete"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a task by ID for the authenticated user."""
    task = db.query(Task).filter(Task.id == task_id, Task.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully"}


@task_router.get("/tasks/search", response_model=List[TaskResponse])
def search_tasks(
    query: Optional[str] = Query(None, min_length=1, description="Search query for title or description"),
    is_complete: Optional[bool] = Query(None, description="Filter by completion status"),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Search tasks by title or description, with optional completion status filter."""
    db_query = db.query(Task).filter(Task.user_id == current_user.id)

    if query:
        db_query = db_query.filter(
            (Task.title.ilike(f"%{query}%")) | (Task.description.ilike(f"%{query}%"))
        )
    if is_complete is not None:
        db_query = db_query.filter(Task.is_complete == is_complete)

    tasks = db_query.offset(offset).limit(limit).all()
    return tasks
