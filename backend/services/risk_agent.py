from langchain_openai import ChatOpenAI

llm = ChatOpenAI(api_key="dummy_key")

def risk_analysis(financial_summary):

    prompt = f"""
    Based on the financial summary determine credit risk.

    Provide:
    - risk level
    - explanation
    - creditworthiness

    SUMMARY:
    {financial_summary}
    """

    return llm.predict(prompt)