import json
from app.services.vector_store import add_recipe

def format_recipe(recipe):
    return f"""
    Title: {recipe['title']}
    Ingredients: {', '.join(recipe['ingredients'])}
    Instructions: {recipe['instructions']}
    Cuisine: {recipe.get('cuisine', '')}
    """

def ingest():
    with open("data/recipes.json") as f:
        data = json.load(f)

    for i, recipe in enumerate(data):
        text = format_recipe(recipe)

        add_recipe(
            id=str(i),
            text=text,
            metadata={
                "title": recipe["title"],
                "ingredients": recipe["ingredients"]
            }
        )
    

if __name__ == "__main__":
    ingest()