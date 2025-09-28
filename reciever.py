# -------------------------------
# receiver.py (FastAPI Receiver)
# -------------------------------
from fastapi import FastAPI, Request

app = FastAPI(title="Receiver API")


@app.post("/receive")
async def receive_feedback(request: Request):
    data = await request.json()
    return {
        "message": "Received successfully",
        "saved": True,
        "data": data
    }
