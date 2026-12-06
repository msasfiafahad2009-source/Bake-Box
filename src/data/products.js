import nankhataiImg from "../assets/Nankhatai.png";
import brownieImg from "../assets/Brownie.png";
import rollImg from "../assets/Roll.png";
import CupCake from "../assets/CupCake.png";
import Cookies from "../assets/Cookies.png";

export const products = [
  { id: 1, name: "Brownies", price: 450, inStock: true, left: 8, description: "Fudgy, with cocoa and walnuts.", image: brownieImg },
  { id: 2, name: "Nankhatai", price: 350, inStock: true, left: 12, description: "Crisp cardamom shortbread biscuits.", image: nankhataiImg },
  { id: 3, name: "Rolls", price: 500, inStock: false, left: 0, description: "Flaky puff pastry rolls with spiced filling.", image: rollImg },
  { id: 4, name: "Cupcakes", price: 400, inStock: true, left: 2, description: "Vanilla bean sponge topped with buttercream.", image: CupCake },
  { id: 5, name: "Cookies", price: 300, inStock: true, left: 10, description: "Chewy dark chocolate chunk cookies.", image: Cookies },
];