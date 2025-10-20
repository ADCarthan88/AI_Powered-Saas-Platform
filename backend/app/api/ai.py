from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from openai import OpenAI
import os

router = APIRouter()

class GenerateRequest(BaseModel):
    prompt: str
    max_tokens: int = 1000
    model: str = "gpt-3.5-turbo"

@router.post("/generate")
async def generate_content(request: GenerateRequest):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key or api_key.startswith("sk-your-openai"):
        return {"content": f"Mock AI Response: This is a simulated response to '{request.prompt}'. Please set your OPENAI_API_KEY in the .env file to use real AI."}
    
    try:
        client = OpenAI(api_key=api_key)
        response = client.chat.completions.create(
            model=request.model,
            messages=[{"role": "user", "content": request.prompt}],
            max_tokens=request.max_tokens
        )
        return {"content": response.choices[0].message.content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")

@router.get("/models")
async def get_available_models():
    return {
        "models": [
            "gpt-3.5-turbo",
            "gpt-4",
            "gpt-4-turbo-preview"
        ]
    }