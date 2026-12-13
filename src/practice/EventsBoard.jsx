import { useEffect, useState } from "react";

export default function EventsBoard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const [secondsAgo, setSecondsAgo] = useState(0);

  // 1. Fetch events when page opens or Refresh/Try again is clicked
  useEffect(() => {
    setLoading(true);
    setError("");

    fetch("/api/events")
      .then((res) => {
        if (!res.ok) throw new Error("Server said " + res.status);
        return res.json();
      })
      .then((data) => {
        setEvents(data.results || []);
        setSecondsAgo(0);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tries]);

  // 2. Live timer with cleanup ("Updated N s ago")
  useEffect(() => {
    const id = setInterval(() => {
      setSecondsAgo((s) => s + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [tries]);

  // 3. Computed value (not stored in state)
  const totalEvents = events.length;

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", padding: "1rem", fontFamily: "sans-serif" }}>
      <h2>Campus events board</h2>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <span>
          {totalEvents} events · Updated {secondsAgo} s ago
        </span>
        <button onClick={() => setTries((t) => t + 1)}>Refresh</button>
      </div>

      {loading && <p>Loading campus events...</p>}

      {!loading && error !== "" && (
        <div>
          <p style={{ color: "#7b1e22" }}>Error: {error}</p>
          <button onClick={() => setTries((t) => t + 1)}>Try again</button>
        </div>
      )}

      {!loading && error === "" && events.length === 0 && (
        <p>No campus events right now.</p>
      )}

      {!loading && error === "" && events.map((ev) => (
        <div key={ev.id} className="card">
          <strong>{ev.title}</strong>
          <div style={{ fontSize: "14px", color: "#555", marginTop: "4px" }}>
            {ev.venue} · {ev.time}
          </div>
        </div>
      ))}
    </div>
  );
}