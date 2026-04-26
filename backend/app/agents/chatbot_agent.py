from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage
from app.memory.memory_store import get_memory

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)

def chat_with_recipe(session_id, system_prompt, user_input):
    memory = get_memory(session_id)

    messages = []

    # system prompt
    messages.append(SystemMessage(content=system_prompt))

    # previous conversation
    messages.extend(memory)

    # current input
    messages.append(HumanMessage(content=user_input))

    response = llm.invoke(messages)

    # save memory manually
    memory.append(HumanMessage(content=user_input))
    memory.append(AIMessage(content=response.content))

    return response.content