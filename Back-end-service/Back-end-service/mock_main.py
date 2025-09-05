from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import json

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock data storage
users_db = []
posts_db = []
notifications_db = []

# Pydantic models
class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    full_name: str

class UserLogin(BaseModel):
    email: str
    password: str

class PostCreate(BaseModel):
    content: str
    image_url: Optional[str] = None

# Mock user ID counter
user_id_counter = 1

@app.get("/")
async def root():
    return {"message": "Mock Social Media API is running!"}

@app.get("/docs")
async def docs():
    return {"message": "API Documentation available at /docs"}

@app.post("/api/users/register")
async def register_user(user: UserCreate):
    global user_id_counter
    
    # Check if user already exists
    for existing_user in users_db:
        if existing_user["email"] == user.email:
            raise HTTPException(status_code=400, detail="User already exists")
    
    # Create new user
    new_user = {
        "id": user_id_counter,
        "username": user.username,
        "email": user.email,
        "full_name": user.full_name,
        "created_at": "2024-01-01T00:00:00Z"
    }
    
    users_db.append(new_user)
    user_id_counter += 1
    
    return {
        "message": "User registered successfully",
        "user": new_user,
        "token": f"mock_token_{new_user['id']}"
    }

@app.post("/api/users/login")
async def login_user(user: UserLogin):
    # Find user by email
    for existing_user in users_db:
        if existing_user["email"] == user.email:
            return {
                "message": "Login successful",
                "user": existing_user,
                "token": f"mock_token_{existing_user['id']}"
            }
    
    raise HTTPException(status_code=401, detail="Invalid credentials")

@app.get("/api/users/me")
async def get_current_user():
    # Mock current user
    return {
        "id": 1,
        "username": "demo_user",
        "email": "demo@example.com",
        "full_name": "Demo User",
        "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    }

@app.get("/api/posts")
async def get_posts():
    # Mock posts
    mock_posts = [
        {
            "id": 1,
            "content": "Welcome to our social media app! 🎉",
            "user_id": 1,
            "username": "demo_user",
            "user_avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            "created_at": "2024-01-01T12:00:00Z",
            "likes_count": 5,
            "comments_count": 2,
            "shares_count": 1
        },
        {
            "id": 2,
            "content": "This is a sample post to demonstrate the UI!",
            "user_id": 2,
            "username": "sample_user",
            "user_avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
            "created_at": "2024-01-01T10:00:00Z",
            "likes_count": 3,
            "comments_count": 1,
            "shares_count": 0
        }
    ]
    return mock_posts

@app.post("/api/posts")
async def create_post(post: PostCreate):
    new_post = {
        "id": len(posts_db) + 1,
        "content": post.content,
        "image_url": post.image_url,
        "user_id": 1,
        "username": "demo_user",
        "user_avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        "created_at": "2024-01-01T12:00:00Z",
        "likes_count": 0,
        "comments_count": 0,
        "shares_count": 0
    }
    posts_db.append(new_post)
    return new_post

@app.get("/api/notifications")
async def get_notifications():
    # Mock notifications
    mock_notifications = [
        {
            "id": 1,
            "type": "friend_request",
            "message": "John Doe sent you a friend request",
            "user_avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            "created_at": "2024-01-01T12:00:00Z",
            "is_read": False
        },
        {
            "id": 2,
            "type": "like",
            "message": "Jane Smith liked your post",
            "user_avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
            "created_at": "2024-01-01T11:00:00Z",
            "is_read": True
        }
    ]
    return mock_notifications

@app.get("/api/friends")
async def get_friends():
    # Mock friends
    mock_friends = [
        {
            "id": 2,
            "username": "john_doe",
            "full_name": "John Doe",
            "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            "status": "online"
        },
        {
            "id": 3,
            "username": "jane_smith",
            "full_name": "Jane Smith",
            "avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
            "status": "offline"
        }
    ]
    return mock_friends

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
