from openai import OpenAI
from app.config import OPENAI_API_KEY


client = OpenAI(api_key=OPENAI_API_KEY)

def generate_summary(prompt: str):

    print("about to generate summary")
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {
                "role": "system",
                "content": (
                    "You write concise student "
                    "learning summaries for education teams."
                )
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3
    )
    print("Summary response bro",response)
    return response.choices[0].message.content