import json
import asyncio
from aiokafka import AIOKafkaConsumer
from websocket_manager import manager

KAFKA_TOPIC = "realtime-events"

async def start_consumer():
    consumer = AIOKafkaConsumer(
        KAFKA_TOPIC,
        bootstrap_servers="localhost:9092",
        group_id="realtime-group",             
        auto_offset_reset="earliest",            
        enable_auto_commit=True,
        value_deserializer=lambda v: json.loads(v.decode("utf-8"))
    )

    await consumer.start()
    print("Kafka Consumer Started")

    try:
        async for msg in consumer:
            data = msg.value
            print("🔥 Consumed:", data)          # MUST PRINT NOW

            manager.total_messages = getattr(manager, "total_messages", 0) + 1

            await manager.broadcast({
                "total_events": manager.total_messages,
                "last_event": data
            })

    finally:
        await consumer.stop()


if __name__ == "__main__":
    asyncio.run(start_consumer())
