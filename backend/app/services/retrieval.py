def rerank_results(results, user_ingredients):
    docs = results["documents"][0]
    metadatas = results["metadatas"][0]

    scored = []

    for doc, meta in zip(docs, metadatas):
        recipe_ingredients = meta.get("ingredients", [])

        match_count = len(set(user_ingredients) & set(recipe_ingredients))

        scored.append((match_count, doc, meta))

    scored.sort(reverse=True, key=lambda x: x[0])

    return scored[:5]

# this function compares users input with the stored data and the sort with the most matches on top and return top 5