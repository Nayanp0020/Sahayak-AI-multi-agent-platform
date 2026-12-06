"""
Quick standalone test to check if a Groq API key + model works,
independent of the Sahayak backend. Run this from your backend/ folder
so it picks up the same .env file.
"""
import os
from pathlib import Path
from dotenv import load_dotenv

env_path = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=env_path)

api_key = os.getenv("GROQ_API_KEY", "")
model = os.getenv("DEFAULT_LLM_MODEL", "openai/gpt-oss-20b")

print(f"Key found: {'YES' if api_key else 'NO'} (length: {len(api_key)})")
print(f"Testing model: {model}")

if not api_key:
    print("❌ No GROQ_API_KEY found in .env — that's your problem.")
    exit()

try:
    from groq import Groq
    client = Groq(api_key=api_key)
    response = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": "Say hello in one word."}],
        max_tokens=20
    )
    print("✅ SUCCESS")
    print("Response:", response.choices[0].message.content)
except Exception as e:
    print("❌ FAILED")
    print("Error type:", type(e).__name__)
    print("Error details:", str(e))