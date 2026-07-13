from datetime import date, datetime
from pydantic import BaseModel


class StudentStats(BaseModel):
    student_id: str
    student_name: str
    total_activities: int
    lesson_completed_count: int
    quiz_attempted_count: int
    note_added_count: int
    average_quiz_score: float
    last_active: datetime


class ActivityChartItem(BaseModel):
    date: date
    activities: int


class DashboardResponse(BaseModel):
    stats: list[StudentStats]
    activity_chart: list[ActivityChartItem]