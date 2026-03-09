from langchain_openai import ChatOpenAI

llm = ChatOpenAI(api_key="dummy_key")

def analyze_financials(chunks):

    prompt = f"""
    Analyze this financial report and extract:

    - revenue
    - profit
    - debt
    - financial stability
    - key financial insights

    TEXT:
    {chunks[:5]}
    """

    response = llm.predict(prompt)

    return response