from fastapi import HTTPException, status
import uuid
from app.repositories.student_repository import get_student_by_id
from app.repositories.activity_repository import fetch_student_activities,create_student_activity
from typing import Optional
from app.schemas.activity_schema import CreateActivity, ActivityType


def get_activities(
    student_id: str,
    activity_type: Optional[ActivityType],
    limit: int,
    offset: int
):

    student = get_student_by_id(student_id)

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student was not found."
        )

    return fetch_student_activities(
        student_id,
        activity_type,
        limit,
        offset
    )

#create student activity    
def create_activity(
    student_id: str,
    activity: CreateActivity,
    idempotency_key: str,
):
    

    student = get_student_by_id(student_id)

    if student is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found."
        )

    activity_data = activity.model_dump()


    activity_data["id"] = str(uuid.uuid4())
    activity_data["student_id"] = student_id
    activity_data["idempotency_key"] = idempotency_key

    if activity_data["type"] != ActivityType.quiz_attempted:
        activity_data["score"] = None

    return create_student_activity(activity_data)
    