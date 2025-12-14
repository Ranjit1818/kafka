import { useEffect, useState } from "react";

export function useLiveStats() {
  const [stats, setStats] = useState({
    total_events: 0,
    last_event: null,
  });

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/live");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setStats(data);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    return () => {
      ws.close();
    };
  }, []);

  return stats;
}
