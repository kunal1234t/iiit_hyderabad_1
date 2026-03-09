from fastapi import APIRouter
from services.pdf_parser import extract_text
from services.chunker import chunk_text
from services.financial_agent import analyze_financials
from services.risk_agent import risk_analysis

router = APIRouter()

@router.post("/analyze")

def analyze(path: str):

    text = extract_text(path)

    chunks = chunk_text(text)

    financial_summary = analyze_financials(chunks)

    risk = risk_analysis(financial_summary)

    return {
        "financial_summary": financial_summary,
        "risk_analysis": risk
    }