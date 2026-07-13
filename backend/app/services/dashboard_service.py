from fastapi import HTTPException, status
from app.repositories.group_repository import get_group_by_id, get_activities_chart, compute_group_stats

def fetch_dashboard(group_id: str):
    group= get_group_by_id(group_id)
    
    if group is None: 
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Group was not found."
        )
    
    #get dashboard data
    stats = compute_group_stats(group_id)
    chart = get_activities_chart(group_id)

    return {
        "stats": stats,
        "activity_chart": chart
    }