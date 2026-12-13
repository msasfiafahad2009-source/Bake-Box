import { useState, useEffect } from "react";

function TabTitle() {
  const [count, setCount] = useState(0);

  // Sync browser tab title whenever count changes
  useEffect(() => {
    document.title = count === 0 ? "Bake Box" : `Bake Box (${count})`;
  }, [count]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task 2: Tab Title Counter</h2>
      <p>Items in cart: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: "8px" }}>
        Clear
      </button>
    </div>
  );
}

export default TabTitle;