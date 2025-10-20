from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import auth, ai, users
import uvicorn

app = FastAPI(
    title="AI SaaS Platform", 
    version="1.0.0",
    description="A modern AI-powered SaaS platform"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(ai.router, prefix="/api/ai", tags=["ai"])
app.include_router(users.router, prefix="/api/users", tags=["users"])

@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "AI SaaS Platform is running"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)