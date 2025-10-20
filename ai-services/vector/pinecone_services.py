import pinecone_services
import os
from typing import List, Dict, Any

class PineconeService:
    def __init__(self):
        pinecone.init(
            api_key=os.getenv("PINCONE_API_KEY"),
            environment=os.getenv("PINECONE_ENV")
        )
        self.index = pinecone.Index("ai-saas-index")

    async def upsert_vectors(self, vectors: List[Dict[str, Any]]):
        self.index.upsert(vectors=vectors

    async def query_vectors(self, vector: List[float], top_k: int = 5):
        return self.index.query(vector=vector, top_k=top_k, include_metadata=True)