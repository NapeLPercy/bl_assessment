from fastapi import APIRouter, status
from app.services.dashboard_service import fetch_dashboard
from app.schemas.dashboard_schema import DashboardResponse

dashboard_router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@dashboard_router.get("/{group_id}", 
response_model=DashboardResponse,
status_code=status.HTTP_200_OK)
def get_dashboard(group_id:str):
    return fetch_dashboard(group_id)
