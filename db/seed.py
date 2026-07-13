import uuid
import random
import os

from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
from supabase import Client, create_client


STUDENT_NAMES = [
    "Lebo Mokoena",
    "Thabo Nkosi",
    "John Smith",
    "Ayesha Khan",
    "Alen Naidoo",
]


ACTIVITY_TYPES = [
    "lesson_completed",
    "quiz_attempted",
    "note_added",
]


def seed_database(supabase: Client):

    existing_students = (
        supabase
        .table("student")
        .select("id")
        .limit(1)
        .execute()
    )

    if existing_students.data:
        print("Seed data already exists. Skipping.")
        return


    print("Creating seed data...")


    group_id = str(uuid.uuid4())


    supabase.table("study_group").insert(
        {
            "id": group_id,
            "name": "Computer Science Study Group",
        }
    ).execute()


    student_ids = []


    for name in STUDENT_NAMES:

        student_id = str(uuid.uuid4())

        student_ids.append(student_id)


        supabase.table("student").insert(
            {
                "id": student_id,
                "study_group_id": group_id,
                "name": name,
            }
        ).execute()



    activities = []


    for student_id in student_ids:

        for _ in range(10):

            activity_type = random.choice(ACTIVITY_TYPES)

            score = None

            if activity_type == "quiz_attempted":
                score = random.randint(50, 95)


            created_at = (
                datetime.now(timezone.utc)
                -
                timedelta(days=random.randint(0, 14))
            ).isoformat()


            activities.append(
                {
                    "id": str(uuid.uuid4()),
                    "student_id": student_id,
                    "type": activity_type,
                    "score": score,
                    "created_at": created_at,
                    "idempotency_key": str(uuid.uuid4())
                }
            )


    supabase.table("activity").insert(
        activities
    ).execute()


    print("Seed completed.")
    print("- 1 study group")
    print("- 5 students")
    print("- 50 activities")



# Script entry point

if __name__ == "__main__":

    load_dotenv("backend/.env")


    SUPABASE_URL = os.getenv(
        "SUPABASE_URL"
    )

    SUPABASE_KEY = os.getenv(
        "SUPABASE_KEY"
    )


    if not SUPABASE_URL or not SUPABASE_KEY:
        raise Exception(
            "Missing Supabase credentials"
        )


    supabase = create_client(
        SUPABASE_URL,
        SUPABASE_KEY
    )


    seed_database(
        supabase
    )