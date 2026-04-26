from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import ingredients, recipes, chat

app = FastAPI()

# ✅ ADD THIS (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for development
    allow_credentials=True,
    allow_methods=["*"],  # allow POST, OPTIONS etc
    allow_headers=["*"],
)

# Routes
app.include_router(ingredients.router)
app.include_router(recipes.router)
app.include_router(chat.router)