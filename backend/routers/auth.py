import uuid
from fastapi import APIRouter, HTTPException, status, Depends
from pydantic import BaseModel, EmailStr
from services.auth_service import (
    USERS_DB,
    hash_password,
    verify_password,
    create_access_token,
    get_current_user
)

router = APIRouter(prefix="/auth", tags=["Authentication"])

class RegisterSchema(BaseModel):
    email: str
    password: str
    full_name: str
    org_name: str = "My Organization"

class LoginSchema(BaseModel):
    email: str
    password: str

@router.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(payload: RegisterSchema):
    email_clean = payload.email.lower().strip()
    if email_clean in USERS_DB:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists."
        )
    
    if len(payload.password) < 6:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password must be at least 6 characters long."
        )

    user_id = f"usr-{uuid.uuid4().hex[:8]}"
    new_user = {
        "id": user_id,
        "email": email_clean,
        "password_hash": hash_password(payload.password),
        "full_name": payload.full_name,
        "org_name": payload.org_name,
        "role": "manager"
    }
    
    USERS_DB[email_clean] = new_user

    access_token = create_access_token(data={"sub": email_clean, "role": "manager"})

    return {
        "message": "User registered successfully",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "email": email_clean,
            "full_name": payload.full_name,
            "org_name": payload.org_name,
            "role": "manager"
        }
    }

@router.post("/login")
async def login_user(payload: LoginSchema):
    email_clean = payload.email.lower().strip()
    user = USERS_DB.get(email_clean)
    
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    access_token = create_access_token(data={"sub": email_clean, "role": user["role"]})

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "email": user["email"],
            "full_name": user["full_name"],
            "org_name": user["org_name"],
            "role": user["role"]
        }
    }

@router.get("/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    return {
        "status": "authenticated",
        "user": current_user
    }

