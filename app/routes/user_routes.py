from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.user import UserResponse
from app.utils.auth import get_current_user

# Import User model lazily within functions if needed, or use string type hints
# from app.models.user import User # Avoid module-level import

user_router = APIRouter()


@user_router.get("/users/me", response_model=UserResponse)
def get_current_user_details(
    current_user: "User" = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get current authenticated user's details."""
    # The current_user object already contains the necessary details
    # It's an instance of app.models.user.User
    return {
        "id": current_user.id,
        "email": current_user.email,
        "display_name": getattr(current_user, "display_name", None),
        "role": getattr(current_user, "role", None)
    }
