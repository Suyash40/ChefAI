from fastapi import APIRouter
from pydantic import BaseModel
from app.services.vector_store import query_recipes
from app.agents.prompt_agent import generate_system_prompt

router = APIRouter()

# ✅ request schema
class IngredientRequest(BaseModel):
    ingredients: list[str]

@router.post("/recommend-recipes")
def recommend_recipes(data: IngredientRequest):
    query = ", ".join(data.ingredients)

    results = query_recipes(query)

    return results


@router.post("/select-recipe")
def select_recipe(recipe: dict):
    system_prompt = generate_system_prompt(recipe)

    return {
        "message": "Recipe selected",
        "system_prompt": system_prompt
    }