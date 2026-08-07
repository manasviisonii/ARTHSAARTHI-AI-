# finance_engine/llm_client.py

import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "llama3:8b"


def call_llm(prompt: str):

    payload = {
        "model": MODEL_NAME,
        "prompt": prompt,
        "stream": False,
        "options": {
            "temperature": 0.2,
            "num_predict": 200
        }
    }

    try:

        response = requests.post(
            OLLAMA_URL,
            json=payload,
            timeout=300  # allow up to 5 minutes
        )

        response.raise_for_status()

        data = response.json()

        return data.get("response", "")

    except requests.exceptions.Timeout:
        return "AI is thinking... response took longer than expected."

    except Exception as e:
        return f"LLM Error: {str(e)}"