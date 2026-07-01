from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.task import Task
from app.models.project import Project

stats_router = APIRouter()

@stats_router.get("/stats/summary")
def get_stats_summary(db: Session = Depends(get_db)):
    """
    Returns aggregate counts and key metrics for the dashboard frontend.
    """
    total_users = db.query(User).count()
    total_tasks = db.query(Task).count()
    total_projects = db.query(Project).count()
    completed_tasks = db.query(Task).filter(Task.status == "Done").count()

    return {
        "total_users": total_users,
        "total_tasks": total_tasks,
        "total_projects": total_projects,
        "completed_tasks": completed_tasks
    }
