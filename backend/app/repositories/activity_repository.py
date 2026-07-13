from app.client import supabase
from postgrest.exceptions import APIError
from fastapi import HTTPException, status
from app.schemas.activity_schema import ActivityType
from typing import Optional

#get a list of student's activities
def fetch_student_activities(
    student_id: str,
    activity_type: Optional[ActivityType],
    limit: int,
    offset: int
):

    query = (
        supabase
        .table("activity")
        .select("id,student_id,type,score,created_at")
        .eq("student_id", student_id)
    )

    if activity_type:
        query = query.eq("type", activity_type.value)

    query = (
        query
        .order("created_at", desc=True)
        .range(offset, offset + limit - 1)
    )

    response = query.execute()

    return response.data

#insert an activity


def create_student_activity(activity_data: dict):
    try:
        response = (
            supabase
            .table("activity")
            .insert(activity_data)
            .execute()
        )

        return response.data[0]

    except APIError as e:
        message = str(e).lower()

        if "idempotency_key" in message or "duplicate key" in message:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This activity has already been submitted."
            )

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred."
        )
        
# def create_student_activity(activity_data: dict):

#     response = (
#         supabase
#         .table("activity")
#         .insert(activity_data)
#         .execute()
#     )
#     return response.data[0]





        
        
        