⚡ Real-Time Kafka Streaming Dashboard

A full-stack real-time streaming application that demonstrates how Apache Kafka enables high-throughput, low-latency data streaming compared to traditional database-driven systems.

This project simulates real-time user events (like clicks) sent from a React frontend, streamed through Kafka, processed by a FastAPI backend, and pushed live to the UI using WebSockets.

Why This Project?

Most web applications:

Send data → store in DB → fetch again → show on UI ❌ (slow under load)

This project shows:

Send data → Kafka → stream instantly → UI updates in real time ⚡

It clearly demonstrates why Kafka is used in real-time systems such as:

Analytics dashboards

Clickstream processing

Monitoring systems

Event-driven architectures

🎯 Key Outcomes

✔ Real-time UI updates without database reads
✔ Kafka handling high-frequency events
✔ WebSocket-based live streaming
✔ Clean producer–consumer separation
✔ Scalable, event-driven system design

⚙️ System Design (How It Works)
1️⃣ Event Generation (Frontend)

User clicks a button

Event is sent as JSON:
{
  "type": "click",
  "timestamp": 1765695439
}


2️⃣ Kafka Producer (FastAPI)

/event API receives the event

Produces it to Kafka topic realtime-events

No DB interaction here (important for speed)

3️⃣ Kafka Broker (Docker)

Kafka stores and streams events

Ensures:

Fault tolerance

Message ordering

High throughput

4️⃣ Kafka Consumer (Async)

Continuously listens to Kafka

Consumes events in real time

Maintains:

Total event count

Latest event

5️⃣ WebSocket Streaming

Consumer pushes data to connected clients

UI updates instantly without polling

🚀 Features

⚡ Real-time Kafka streaming

🔁 Producer–Consumer architecture

🌐 WebSocket live updates

📊 Live analytics dashboard

🐳 Dockerized Kafka setup

🧠 Event-driven system design

🛠️ Tech Stack
Layer	Technology
Frontend	React, Vite, Tailwind CSS
Backend	FastAPI, Python
Streaming	Apache Kafka
Messaging	WebSockets
Container	Docker & Docker Compose
Serialization	JSON
Versioning	Git & GitHub


⚙️ Setup Instructions
1️⃣ Clone Repository
git clone https://github.com/<your-username>/kafka-realtime-dashboard.git
cd kafka-realtime-dashboard

2️⃣ Start Kafka (Docker)
docker-compose up -d

3️⃣ Start Backend
cd backend
python main.py

4️⃣ Start Frontend
cd frontend
npm install
npm run dev

Why Kafka Instead of Database?
Without Kafka ❌	With Kafka ✅
DB bottleneck	Event streaming
Polling needed	Push-based
Slow under load	High throughput
Tight coupling	Loose coupling

Kafka allows real-time processing without repeatedly querying the database.

📚 What I Learned

How Kafka enables event-driven systems

Difference between streaming vs request-response

WebSocket-based real-time UI updates

Designing scalable backend services

Handling async consumers safely


