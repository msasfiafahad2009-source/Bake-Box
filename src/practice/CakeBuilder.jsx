import { useState } from "react";

const sizes = [
  { id: 1, label: "1 pound", price: 1800 },
  { id: 2, label: "2 pounds", price: 3400 },
];
const flavours = ["Chocolate", "Vanilla", "Red velvet"];

function CakeBuilder() {
  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [withCandles, setWithCandles] = useState(false);

  let basePrice = 0;
  let sizeLabel = "";
  for (const s of sizes) {
    if (s.id === sizeId) {
      basePrice = s.price;
      sizeLabel = s.label;
    }
  }
  const total = basePrice + (withMessage ? 150 : 0) + (withCandles ? 100 : 0);

  return (
    <div>
      <h2>Build your cake</h2>
      <p>Size:</p>
      {sizes.map((s) => (
        <button
          key={s.id}
          className={sizeId === s.id ? "chip on" : "chip"}
          onClick={() => setSizeId(s.id)}
        >
          {s.label}
        </button>
      ))}

      <p>Flavour:</p>
      {flavours.map((f) => (
        <button
          key={f}
          className={flavour === f ? "chip on" : "chip"}
          onClick={() => setFlavour(f)}
        >
          {f}
        </button>
      ))}

      <p>Extras:</p>
      <button onClick={() => setWithMessage(!withMessage)}>
        {withMessage ? "✓ " : ""}Message on cake (+Rs 150)
      </button>
      <button onClick={() => setWithCandles(!withCandles)}>
        {withCandles ? "✓ " : ""}Candles (+Rs 100)
      </button>

      <h3>Total: Rs {total}</h3>
      <p>{flavour} cake, {sizeLabel}</p>
    </div>
  );
}

export default CakeBuilder;