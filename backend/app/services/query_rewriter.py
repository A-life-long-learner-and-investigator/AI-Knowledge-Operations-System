import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def rewrite_query(query: str):
    prompt = f"""
Rewrite into 3 keyword search queries for vector DB.

Rules:
- 3 lines only
- no numbering, no bullets
- keyword only (no questions)
- different semantic angles

Query: {query}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    lines = response.text.strip().split("\n")

    # clean + safety
    result = [l.strip("-• ").strip() for l in lines if l.strip()]

    return result[:3] if result else [query]