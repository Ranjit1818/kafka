function LiveStats({ stats }) {
  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-xl w-96 text-center">
      <h2 className="text-2xl font-semibold mb-4">Live Stream Data</h2>

      <div className="text-lg">
        <p className="mb-2">
          <span className="font-bold">Total Events:</span> {stats.total_events}
        </p>

        <p>
          <span className="font-bold">Last Event:</span>{" "}
          {stats.last_event ? JSON.stringify(stats.last_event) : "None"}
        </p>
      </div>
    </div>
  );
}

export default LiveStats;
