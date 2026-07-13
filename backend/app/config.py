import os
from dotenv import load_dotenv

load_dotenv()


SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
AUTH_API_KEY = os.getenv("AUTH_API_KEY")


if not SUPABASE_URL or not SUPABASE_KEY:
    raise Exception("Missing Supabase environment variables")

if not OPENAI_API_KEY:
    raise Exception("Missing open ai environment variable")


if not AUTH_API_KEY:
    raise Exception("Missing auth api key environement variable")