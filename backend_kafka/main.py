from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import asyncio

from kafka_producer import create_producer, send_to_kafka
from kafka_consumer import start_consumer
from websocket_manager import manager
from models import EventModel

app = FastAPI(title="Kafka Realtime API")

# ✅ CORS (REQUIRED for React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

producer = None


# ✅ Startup event
@app.on_event("startup")
async def start_services():
    global producer
    producer = await create_producer()

    # Run Kafka consumer in background
    asyncio.create_task(start_consumer())


# ✅ REST API → Kafka Producer
@app.post("/event")
async def push_event(event: EventModel):
    await send_to_kafka(producer, event.model_dump())
    return {"status": "event_sent", "event": event}



@app.websocket("/live")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()  
    except Exception:
        pass
    finally:
        manager.disconnect(websocket)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
