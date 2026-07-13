from datetime import datetime
from uuid import UUID
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel


class GroupStats(BaseModel):

    student_id: UUID
    student_name: str

    total_activities: int

    lesson_completed_count: int
    quiz_attempted_count: int
    note_added_count: int

    average_quiz_score: Optional[Decimal] = None

    last_active: Optional[datetime] = None
    
class GroupDetails(BaseModel):
    name:str
    student_count:int