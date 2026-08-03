from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import requests

router = APIRouter(
    prefix="/chatbot",
    tags=["AI Chatbot"]
)

class ChatRequest(BaseModel):
    message: str

@router.post("/chat")
def chat(request: ChatRequest):

    try:
        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "llama3.2",
                "prompt": request.message,
                "stream": False,
            },
            timeout=120,
        )

        print("STATUS:", response.status_code)
        print("BODY:", response.text)

        response.raise_for_status()

        return response.json()

    except Exception as e:
        print("ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))