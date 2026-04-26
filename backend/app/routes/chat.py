from fastapi import APIRouter
from app.agents.chatbot_agent import chat_with_recipe

router = APIRouter()

@router.post("/chat")
def chat(data: dict):
    session_id = data["session_id"]
    system_prompt = data["system_prompt"]
    message = data["message"]

    response = chat_with_recipe(session_id, system_prompt, message)

    return {"response": response}