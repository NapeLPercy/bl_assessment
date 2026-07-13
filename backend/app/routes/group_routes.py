from fastapi import APIRouter, Depends, status
from app.services.group_service import get_students, compute_stats, get_group_details,fetch_group_id
from app.schemas.group_schema import GroupStats, GroupDetails
from app.services.summary_service import create_group_summary
from app.schemas.student_schema import GetStudent
from app.schemas.ai_summary_schema import GroupSummary
from app.auth.api_key import verify_api_key

study_group_router = APIRouter(prefix="/groups", tags=["Study groups"])


#get students that belongs to a group
@study_group_router.get("/{group_id}/students", 
response_model=list[GetStudent],
status_code=status.HTTP_200_OK)
def get_group_students(group_id:str):
    return get_students(group_id)


#get group name & student count
@study_group_router.get("/{group_id}/details", 
response_model=GroupDetails,
status_code=status.HTTP_200_OK)
def get_group(group_id:str):
    return get_group_details(group_id)


@study_group_router.get("/{group_id}/stats",
response_model=list[GroupStats],
status_code=status.HTTP_200_OK
)
def get_stats(group_id:str, _:str=Depends(verify_api_key)):
    return compute_stats(group_id)


@study_group_router.get("/{group_id}/summary",
response_model=GroupSummary,
status_code=status.HTTP_200_OK,)
def get_summary(group_id:str):
    return create_group_summary(group_id)


#get group id
@study_group_router.get("/",status_code=status.HTTP_200_OK,)
def get_group_id():
    return fetch_group_id()
