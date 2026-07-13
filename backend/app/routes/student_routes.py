from fastapi import APIRouter, Query, Depends, Header, status
from typing import Optional, Annotated
from app.schemas.activity_schema import GetActivity, CreateActivity, ActivityType
from app.services.student_service import get_activities, create_activity
from app.auth.api_key import verify_api_key

student_router = APIRouter(
    prefix="/students",
    tags=["Students"]
)


@student_router.get(
    "/{student_id}/activities",
    response_model=list[GetActivity],
    status_code=status.HTTP_200_OK,
)


@student_router.get("/{student_id}/activities",
response_model=list[GetActivity],
status_code=status.HTTP_200_OK,)
def get_student_activities(
    student_id: str,
    activity_type: Optional[ActivityType] =Query(None, alias="type"),
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
    offset: Annotated[int, Query(ge=0)] = 0,
     _: str = Depends(verify_api_key)
):
    return get_activities(
        student_id,
        activity_type,
        limit,
        offset
    )

@student_router.post("/{student_id}/activities", 
response_model=GetActivity, 
status_code=status.HTTP_201_CREATED)
def create_student_activity(
    student_id: str,
    activity: CreateActivity,
    idempotency_key: str = Header(alias="Idempotency-Key"),
):
    return create_activity(student_id, activity, idempotency_key)