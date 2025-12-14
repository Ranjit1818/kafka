import { useEffect, useState } from "react";
import LiveStats from "./components/LiveStats";
import EventButton from "./components/EventButton";

function App() {
  const [stats, setStats] = useState({
    total_events: 0,
    last_event: null,
  });

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/live");

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      setStats(data);
    };

    ws.onerror = () => console.log("WebSocket Error");
    ws.onclose = () => console.log("WebSocket Closed");

    return () => ws.close();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6">
        ⚡ Real-Time Kafka Streaming Dashboard
      </h1>

      <LiveStats stats={stats} />

      <div className="mt-6">
        <EventButton />
      </div>
    </div>
  );
}

export default App;
