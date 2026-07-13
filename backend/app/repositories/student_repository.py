from app.client import supabase
def get_student_by_id(student_id: str):
    response = (
        supabase
        .table("student")
        .select("*")
        .eq("id", student_id)
        .maybe_single()
        .execute()
    )
    if response is None:
        return None
    return response.data

def get_group_students(group_id:str):
    response = (
        supabase
        .table("student")
        .select("id,name,created_at")
        .eq("study_group_id",group_id)
        .execute()
    )
    return response.data
    