from fastapi import HTTPException,status
from app.repositories.group_repository import get_group_by_id,compute_group_stats, get_group_data, get_first_group_id
from app.repositories.student_repository import get_group_students

#get group students
def get_students(group_id:str):
    study_group = get_group_by_id(group_id)
    
    if study_group is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Study group not found")
    
    return get_group_students(group_id)
    

#get statistics
def compute_stats(group_id:str):

    study_group = get_group_by_id(group_id)
    
    if study_group is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Study group not found.")
    
    return compute_group_stats(group_id)


#get group name and num of students
def get_group_details(group_id:str):
    
    study_group = get_group_by_id(group_id)
    if study_group is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Study group not found")
    
    return get_group_data(group_id)

#get group id
def fetch_group_id():
     return {"id":get_first_group_id()}




    
    