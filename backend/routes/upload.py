import os
import shutil
from fastapi import APIRouter, File, UploadFile

router = APIRouter()

@router.post("/upload")
async def upload(file: UploadFile = File(...)):
    os.makedirs("data/uploads", exist_ok=True)
    file_path = f"data/uploads/{file.filename}"
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    return {"path": file_path}