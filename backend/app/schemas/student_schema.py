from pydantic import BaseModel, Field
from datetime import datetime


class GetStudent(BaseModel):
    id:str
    name:str = Field(min_length=1)
    created_at:datetime
    