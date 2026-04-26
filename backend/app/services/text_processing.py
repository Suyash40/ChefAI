def normalize_ingredients(text):
    ingredients = text.lower().split(",")
    
    cleaned = []
    for item in ingredients:
        item = item.strip()
        if item:
            cleaned.append(item)
            
    return list(set(cleaned))