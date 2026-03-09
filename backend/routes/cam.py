from fastapi import APIRouter
from services.cam_generator import generate_cam

router = APIRouter()

@router.post("/generate-cam")

def generate(summary: str, risk: str):

    path = generate_cam(summary, risk)

    return {"cam_path": path}