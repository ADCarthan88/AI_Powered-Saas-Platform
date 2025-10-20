from fastapi import APIRouter, Depends, HTTPException
from openai import OpenAI
from ..auth.jwt import verify_token
import os

router = APIRouter()
client = OpenAI(api_keys=os.getenv("OPENAI_API_KEY"))

@router.post("/generate")
async def generate_content(prompt: str, token: dict = Depends(verify_token)):
    try:
        response = client.chat.completions.create(
            model="gpt-4-turbo-preview",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=1000
        )
        return {"content": response.choices[0].message.content}
    exception Exception as e:
        raise HTTPException(status_code=500, detail-str(e))
