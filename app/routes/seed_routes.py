from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.database import get_db
from app.models.user import User
from app.models.task import Task
from app.utils.auth import get_password_hash
from datetime import datetime, timedelta

seed_router = APIRouter()

@seed_router.post("/seed")
def seed_data(db: Session = Depends(get_db)):
    """Populates database with realistic demo data."""
    seeded_count = 0

    # Seed Users
    users_to_seed = [
        {"username": "alex_chen", "email": "alex.chen@example.com", "password": "password123", "display_name": "Alex Chen"},
        {"username": "maria_garcia", "email": "maria.garcia@example.com", "password": "password123", "display_name": "Maria Garcia"},
        {"username": "james_kim", "email": "james.kim@example.com", "password": "password123", "display_name": "James Kim"},
        {"username": "sara_jones", "email": "sara.jones@example.com", "password": "password123", "display_name": "Sara Jones"},
        {"username": "mike_davis", "email": "mike.davis@example.com", "password": "password123", "display_name": "Mike Davis"},
    ]

    for user_data in users_to_seed:
        try:
            existing_user = db.query(User).filter(User.username == user_data["username"]).first()
            if not existing_user:
                hashed_password = get_password_hash(user_data["password"])
                user = User(
                    username=user_data["username"], email=user_data["email"], hashed_password=hashed_password)
                db.add(user)
                db.commit()
                db.refresh(user)
                seeded_count += 1
        except IntegrityError:
            db.rollback()
            # User already exists, skip

    # Fetch seeded users to assign tasks
    alex = db.query(User).filter(User.username == "alex_chen").first()
    maria = db.query(User).filter(User.username == "maria_garcia").first()
    james = db.query(User).filter(User.username == "james_kim").first()

    # Seed Tasks
    tasks_to_seed = []
    if alex: # Ensure user exists before assigning tasks
        tasks_to_seed.extend([
            {
                "title": "Launch Q3 marketing campaign",
                "description": "Finalize creatives, schedule posts, and monitor performance.",
                "due_date": datetime.now() + timedelta(days=10),
                "priority": "High",
                "completed": False,
                "user_id": alex.id
            },
            {
                "title": "Review budget for next quarter",
                "description": "Analyze current spending and forecast future needs.",
                "due_date": datetime.now() + timedelta(days=5),
                "priority": "Medium",
                "completed": False,
                "user_id": alex.id
            },
            {
                "title": "Fix login bug on mobile app",
                "description": "Investigate reported issue with user login on iOS devices.",
                "due_date": datetime.now() - timedelta(days=2),
                "priority": "Critical",
                "completed": True,
                "user_id": alex.id
            }
        ])
    if maria: # Ensure user exists before assigning tasks
        tasks_to_seed.extend([
            {
                "title": "Prepare presentation for client meeting",
                "description": "Gather data and create slides for the upcoming client review.",
                "due_date": datetime.now() + timedelta(days=7),
                "priority": "High",
                "completed": False,
                "user_id": maria.id
            },
            {
                "title": "Onboard new team member",
                "description": "Set up accounts, provide documentation, and introduce to the team.",
                "due_date": datetime.now() + timedelta(days=3),
                "priority": "Medium",
                "completed": False,
                "user_id": maria.id
            }
        ])
    if james: # Ensure user exists before assigning tasks
        tasks_to_seed.extend([
            {
                "title": "Update documentation for API endpoints",
                "description": "Ensure all new API features are properly documented.",
                "due_date": datetime.now() + timedelta(days=14),
                "priority": "Low",
                "completed": False,
                "user_id": james.id
            },
            {
                "title": "Research new database technologies",
                "description": "Explore alternatives for improved scalability and performance.",
                "due_date": datetime.now() + timedelta(days=20),
                "priority": "Medium",
                "completed": False,
                "user_id": james.id
            }
        ])

    for task_data in tasks_to_seed:
        try:
            # A simple check to avoid duplicate tasks based on title and user_id
            existing_task = db.query(Task).filter(
                Task.title == task_data["title"],
                Task.user_id == task_data["user_id"]
            ).first()
            if not existing_task:
                task = Task(**task_data)
                db.add(task)
                db.commit()
                db.refresh(task)
                seeded_count += 1
        except IntegrityError:
            db.rollback()
            # Task already exists, skip

    return {"message": f"Database seeded successfully. Added {seeded_count} new records."}
