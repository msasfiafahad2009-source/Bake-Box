import { useState, useEffect } from "react";

function EffectLab() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // Effect A: No dependency array (runs after every draw)
  useEffect(() => {
    console.log("A: after every draw");
  });

  // Effect B: Empty dependency array (runs once on mount)
  useEffect(() => {
    console.log("B: once");
  }, []);

  // Effect C: Dependency array with [count] (runs on mount + when count changes)
  useEffect(() => {
    console.log("C: count is " + count);
  }, [count]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task 1: Effect Warm-up</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>

      <div style={{ marginTop: "12px" }}>
        <input
          type="text"
          placeholder="Type a letter..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
    </div>
  );
}

export default EffectLab;