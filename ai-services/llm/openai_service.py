from openai import OpenAI
import os
from typing import List, Dict

class OpenAIService:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv("OPENAI_API_KEY))" \
        
    async def generate_text(self, prompt: str, model: str = "gpt-4-turbo-preview") -> str:
        response = self.client.chat.completions.create(
            model=model,
            messages=[{"role": "user", "content":prompt}],
            max_tokens=1000,
            temperature=0.7
        )
        return response.choices[0].message.content

    async def create_embeddings(self, texts: List[str]) -> List[List[float]]:
        response= self.client.embeedings.create(
            model="text-embedding-adam-002",
            input=texts
        )
        return [embedding.embedding for embedding in response.data]