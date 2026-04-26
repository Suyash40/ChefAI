from langgraph.graph import StateGraph

from app.services.vision import extract_ingredients_from_image
from app.services.text_processing import normalize_ingredients
from app.services.vector_store import query_recipes
from app.services.retrieval import rerank_results
from app.agents.prompt_agent import generate_system_prompt

class GraphState(dict):
    pass

# Nodes

def extract_node(state):
    if state.get("image"):
        ingredients = extract_ingredients_from_image(state["image"])
    else:
        ingredients = normalize_ingredients(state["text"])

    state["ingredients"] = ingredients
    return state


def retrieval_node(state):
    query = ", ".join(state["ingredients"])

    results = query_recipes(query)
    reranked = rerank_results(results, state["ingredients"])

    state["recipes"] = reranked
    return state


def prompt_node(state):
    recipe = state["selected_recipe"]

    system_prompt = generate_system_prompt(recipe)

    state["system_prompt"] = system_prompt
    return state


# Graph

def build_graph():
    graph = StateGraph(GraphState)

    graph.add_node("extract", extract_node)
    graph.add_node("retrieve", retrieval_node)
    graph.add_node("prompt", prompt_node)

    graph.set_entry_point("extract")

    graph.add_edge("extract", "retrieve")

    return graph.compile()