import { useState, useEffect } from "react";

function BakeTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    // Cleanup stops the timer when paused or unmounted
    return () => clearInterval(id);
  }, [running]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task 3: Bake Timer</h2>
      <p>Baking time: {seconds}s</p>
      <button onClick={() => setRunning(true)} disabled={running}>
        Start
      </button>
      <button
        onClick={() => setRunning(false)}
        disabled={!running}
        style={{ marginLeft: "8px" }}
      >
        Pause
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setSeconds(0);
        }}
        style={{ marginLeft: "8px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default BakeTimer;