from fastapi import FastAPI
from routes import upload, analyze, cam

app = FastAPI()

app.include_router(upload.router)
app.include_router(analyze.router)
app.include_router(cam.router)

@app.get("/")
def root():
    return {"status": "backend running"}