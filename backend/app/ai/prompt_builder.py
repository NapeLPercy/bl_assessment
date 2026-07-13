
def build_summary_prompt(metrics: dict):

    return f"""
You are summarising a university study group.

Only use the information provided below.
Do not create new facts.

Group information:

Students:
{metrics["total_students"]}

Total activities:
{metrics["total_activities"]}

Average quiz score:
{metrics["average_quiz_score"]}

Most active student:
{metrics["most_active_student"]}

Write a 3-6 sentence summary
for a learning officer.
"""