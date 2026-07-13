from app.client import supabase
def get_group_by_id(group_id: str):
    response = (
        supabase
        .table("study_group")
        .select("id")
        .eq("id", group_id)
        .maybe_single()
        .execute()
    )
    if response is None:
        return None

    return response.data

#compute group stats
def compute_group_stats(group_id: str):

    response = (
        supabase
        .rpc("get_group_stats",{"group_uuid": group_id})
        .execute()
    )

    return response.data

#get group activities
def get_activities_chart(group_id: str):
    response =  (
        supabase
        .rpc(
            "get_group_activity_chart",
            {"p_group_id": group_id}
        ).execute())
    return response.data

#get group name and count students
def get_group_data(group_id: str):
    response = (
        supabase
        .table("study_group")
        .select(
            """
            name,
            student(id)
            """
        )
        .eq("id", group_id)
        .single()
        .execute()
    )

    group = response.data

    return {
        "name": group["name"],
        "student_count": len(group["student"]),
    }
    
#get group_id
def get_first_group_id():
    response = (
        supabase
        .table("study_group")
        .select("id")
        .limit(1)
        .single()
        .execute()
    )

    return response.data["id"]
    