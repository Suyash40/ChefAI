from fastapi import APIRouter
from app.services.vector_store import query_recipes
from app.services.retrieval import rerank_results

router = APIRouter()

@router.post("/recommend-recipes")
def recommend_recipes(ingredients: list[str]):
    query = ", ".join(ingredients)

    results = query_recipes(query)
    reranked = rerank_results(results, ingredients)

    return reranked

@router.post("/select-recipe")
def select_recipe(recipe: dict):
    return {
        "message": "Recipe selected",
        "recipe": recipe
    }

#this function takes the list of ingredients from the user, converts it into a string query, and then calls the query_recipes function to get the recommended recipes based on the user's input.