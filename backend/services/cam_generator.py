from docx import Document

def generate_cam(summary, risk):

    doc = Document()

    doc.add_heading("Credit Appraisal Memo", level=1)

    doc.add_heading("Financial Summary", level=2)
    doc.add_paragraph(summary)

    doc.add_heading("Risk Analysis", level=2)
    doc.add_paragraph(risk)

    doc.add_heading("Recommendation", level=2)
    doc.add_paragraph(
        "Loan recommendation based on AI analysis."
    )

    path = "data/cam_report.docx"

    doc.save(path)

    return path