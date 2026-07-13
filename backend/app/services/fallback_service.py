def generate_fallback_summary(metrics):

    return (
        f"This study group has "
        f"{metrics['total_students']} students "
        f"with {metrics['total_activities']} "
        f"completed activities. "
        f"The average quiz score is "
        f"{metrics['average_quiz_score']}."
    )