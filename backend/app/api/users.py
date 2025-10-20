from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from ..auth.jwt import verify_token

router = APIRouter()
security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    payload = verify_token(credentials.credentials)
    email = payload.get("sub")
    if not email:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    # Mock user data
    return {
        "id": 1,
        "email": email,
        "is_active": True,
        "created_at": "2024-01-01T00:00:00Z"
    }

@router.get("/me")
async def get_user_profile(current_user: dict = Depends(get_current_user)):
    return current_user

@router.get("/stats")
async def get_user_stats(current_user: dict = Depends(get_current_user)):
    return {
        "user_id": current_user["id"],
        "total_requests": 42,
        "plan": "free"
    }