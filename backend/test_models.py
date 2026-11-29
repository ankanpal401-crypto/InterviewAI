
import os
import time

from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise RuntimeError("GEMINI_API_KEY not found")

client = genai.Client(api_key=api_key)

models = [
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-2.5-flash-lite",
]

prompt = """
Return only this JSON:
{"question": "What is JavaScript?"}
"""

print("\n========== GEMINI SPEED TEST ==========\n")

results = []

for model in models:

    print(f"Testing: {model}")

    try:
        start = time.time()

        response = client.models.generate_content(
            model=model,
            contents=prompt,
            config={
                "response_mime_type": "application/json",
                "max_output_tokens": 80,
                "temperature": 0.2
            }
        )

        elapsed = time.time() - start

        if not response.text:
            raise ValueError("Empty response")

        print(f"SUCCESS: {elapsed:.2f} seconds\n")

        results.append((model, elapsed))

    except Exception as error:
        print(f"FAILED: {error}\n")

print("\n========== RESULTS ==========\n")

results.sort(key=lambda item: item[1])

if results:
    for model, elapsed in results:
        print(f"{model}: {elapsed:.2f} seconds")

    print("\nFASTEST SUCCESSFUL MODEL:")
    print(results[0][0])
else:
    print("No model responded successfully.")
