from fastapi import APIRouter, File, Form, UploadFile
from app.services.vision import extract_ingredients_from_image
from app.services.text_processing import normalize_ingredients

router = APIRouter()

@router.post("/extract-ingredients")
async def extract_ingredients(file: UploadFile = File(None), text: str = Form(None)):
    
    if file:
        content = await file.read()
        ingredients = extract_ingredients_from_image(content)

        print("Extracted ingredients:", ingredients)  # ✅ ADD THIS

        return {"ingredients": ingredients}

    if text:
        ingredients = normalize_ingredients(text)
        return {"ingredients": ingredients}

    return {"error": "No input provided"}