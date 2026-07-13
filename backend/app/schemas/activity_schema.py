from pydantic import BaseModel, model_validator
from typing import Optional
from datetime import datetime
from enum import Enum

class ActivityType(str,Enum):
    lesson_completed="lesson_completed"
    quiz_attempted="quiz_attempted"
    note_added="note_added"
    
    
class GetActivity(BaseModel):
    id:str
    student_id:str
    score:Optional[int] =None
    type:ActivityType
    created_at:datetime
    

class CreateActivity(BaseModel):
    type: ActivityType
    score: Optional[int] = None

    @model_validator(mode="after")
    def validate_score(self):

        if self.type == ActivityType.quiz_attempted:

            if self.score is None:
                raise ValueError(
                    "Quiz activities require a score."
                )

            if not 0 <= self.score <= 100:
                raise ValueError(
                    "Score must be between 0 and 100."
                )

        else:

            if self.score is not None:
                raise ValueError(
                    "Only quiz_attempted activities may include a score."
                )

        return self