from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.student_routes import student_router
from app.routes.group_routes import study_group_router
from app.routes.dashboard_routes import dashboard_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(student_router)
app.include_router(study_group_router)
app.include_router(dashboard_router)

