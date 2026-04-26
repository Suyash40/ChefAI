import pandas as pd
import json
import ast

df = pd.read_csv("data/RAW_recipes.csv")

recipes = []

for _, row in df.iterrows():
    try:
        recipes.append({
            "id": str(row["id"]),
            "title": row["name"],
            "ingredients": ast.literal_eval(row["ingredients"]),
            "instructions": " ".join(ast.literal_eval(row["steps"])),
            "cuisine": "unknown",
            "tags": ast.literal_eval(row["tags"])
        })
    except:
        continue

recipes = recipes[:100]

with open("data/recipes.json", "w") as f:
    json.dump(recipes, f, indent=2)

print("Done ✅")