import { useState } from "react";

function StarRating() {
  const stars = [1, 2, 3, 4, 5];
  const labels = ["Poor", "Fair", "Good", "Very good", "Excellent"];
  const [rating, setRating] = useState(0);

  return (
    <div>
      <h2>Rate Noor&apos;s Bake Box</h2>
      {stars.map((n) => (
        <button key={n} onClick={() => setRating(n)}>
          {n <= rating ? "★" : "☆"}
        </button>
      ))}
      <p>
        {rating === 0
          ? "Tap a star to rate"
          : `You rated ${rating} of 5 (${labels[rating - 1]})`}
      </p>
      {rating > 0 && <button onClick={() => setRating(0)}>Clear</button>}
    </div>
  );
}

export default StarRating;