import { products } from "./data/products.js";

const discount = 0;
 
function Broken() {
  return (
    <div>
      <h2>Menu</h2>
      {discount && <p>Discount: {discount}%</p>}
      <ul>
        {products.map((item) => {
          <li>
            {item.title}: Rs {item.cost}
          </li>
        })}
      </ul>
    </div>
  );
}
 
export default Broken;
