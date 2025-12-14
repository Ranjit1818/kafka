import axios from "axios";

function EventButton() {
  const sendEvent = async () => {
    await axios.post("http://localhost:8000/event", {
      type: "click",
      timestamp: Math.floor(Date.now() / 1000), 
    });
  };

  return (
    <button
      onClick={sendEvent}
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      Send Event
    </button>
  );
}

export default EventButton;
