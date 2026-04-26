from app.db.chroma import collection
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

def add_recipe(id, text, metadata):
    embedding = embeddings.embed_query(text)

    collection.add(
        ids=[id],
        embeddings=[embedding],
        documents=[text],
        metadatas=[metadata]
    )

def query_recipes(query, n_results=5):
    embedding = embeddings.embed_query(query)

    print("Starting query with embedding:")

    results = collection.query(
        query_embeddings=[embedding], 
        n_results=n_results
    )

    print("query ended")
    return results