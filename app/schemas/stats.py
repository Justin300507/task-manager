from pydantic import BaseModel, Field, ConfigDict
from typing import Optional


class StatsSummaryResponse(BaseModel):
    total_members: Optional[int] = None
    active_today: Optional[int] = None
    revenue_this_month: Optional[float] = None
    classes_today: Optional[int] = None

    model_config = ConfigDict(from_attributes=True)
