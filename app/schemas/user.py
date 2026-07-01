from typing import Optional
from pydantic import BaseModel, Field, ConfigDict

class UserBase(BaseModel):
    model_config = {"from_attributes": True}
    email: str
    display_name: Optional[str] = None
    role: Optional[str] = None

class UserCreate(UserBase):
    email: str = Field(min_length=1)
    password: str = Field(min_length=1)

class UserUpdate(UserBase):
    email: Optional[str] = None
    password: Optional[str] = None

class UserResponse(UserBase):
    id: int

    model_config = ConfigDict(from_attributes=True)
