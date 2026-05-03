import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def generate_answer(question: str, context_chunks: list):
    context = "\n\n".join([c["text"] for c in context_chunks])

    prompt = f"""
Answer using ONLY the context.

If not found: say "I don't know from the provided context".

Return:

Core Idea (1-2 lines)
Key Insights (2-4 bullets)
Meaning (1-2 lines)

Context:
{context}

Question:
{question}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text