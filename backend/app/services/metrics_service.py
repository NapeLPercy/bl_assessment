
def build_group_metrics(stats):

    total_students = len(stats)

    total_activities = sum(
        student["total_activities"]
        for student in stats
    )


    scores = [
        student["average_quiz_score"]
        for student in stats
        if student["average_quiz_score"] is not None
    ]


    average_score = None

    if scores:
        average_score = round(
            sum(scores) / len(scores),
            2
        )

    most_active = None

    if stats:
        most_active = max(
            stats,
            key=lambda x: x["total_activities"]
        )


    return {
        "total_students": total_students,
        "total_activities": total_activities,
        "average_quiz_score": average_score,
        "most_active_student": (
            most_active["student_name"]
            if most_active
            else None
        )
    }