import { useState } from "react";

function WaterTracker() {
  const goal = 8;
  const [glasses, setGlasses] = useState(0);
  const percent = Math.min(100, (glasses / goal) * 100);

  return (
    <div>
      <h2>Glasses today: {glasses} of {goal}</h2>
      <p>Total: {glasses * 250} ml</p>
      <div className="bar">
        <div className="fill" style={{ width: percent + "%" }}></div>
      </div>
      <p>{glasses < goal ? `${goal - glasses} more to go` : "Goal reached! Well done."}</p>
      <button onClick={() => setGlasses(glasses + 1)}>Add a glass</button>
      <button onClick={() => { if (glasses > 0) setGlasses(glasses - 1); }}>Remove</button>
      <button onClick={() => setGlasses(0)}>Reset</button>
    </div>
  );
}

export default WaterTracker;