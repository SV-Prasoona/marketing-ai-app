import os
import hashlib
from datetime import datetime, timedelta
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
from config import settings

security = HTTPBearer(auto_error=False)

# In-memory user store (pre-populated with default demo users)
USERS_DB = {
    "admin@marketingai.com": {
        "id": "usr-admin-01",
        "email": "admin@marketingai.com",
        "password_hash": hashlib.sha256("password123".encode()).hexdigest(),
        "full_name": "Alex Rivera",
        "org_name": "Antigravity AI",
        "role": "admin"
    },
    "user@marketingai.com": {
        "id": "usr-mgr-02",
        "email": "user@marketingai.com",
        "password_hash": hashlib.sha256("password123".encode()).hexdigest(),
        "full_name": "Sarah Chen",
        "org_name": "FlowMetrics Inc",
        "role": "manager"
    }
}

def hash_password(password: str) -> str:
    """Hashes a password using SHA-256 (for portable demo setup)."""
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifies a plain password against stored hash."""
    return hash_password(plain_password) == hashed_password

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Generates a signed JWT access token."""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.ALGORITHM)
    return encoded_jwt

def decode_access_token(token: str) -> dict:
    """Decodes and validates a JWT access token."""
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.ALGORITHM])
        return payload
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )

async def get_current_user(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)) -> dict:
    """FastAPI dependency to extract and authenticate the current user from Bearer token."""
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication credentials were not provided",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = credentials.credentials
    payload = decode_access_token(token)
    email: str = payload.get("sub")
    if email is None or email not in USERS_DB:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User associated with token not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user = USERS_DB[email]
    return {
        "id": user["id"],
        "email": user["email"],
        "full_name": user["full_name"],
        "org_name": user["org_name"],
        "role": user["role"]
    }
