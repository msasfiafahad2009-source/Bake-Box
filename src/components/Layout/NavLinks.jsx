import { NavLink } from "react-router-dom";

export default function NavLinks({ cartCount = 0 }) {
  return (
    <nav className="nav-links">
      <NavLink to="/" end>
        Our Treats
      </NavLink>
      <NavLink to="/cart">
        My Box ({cartCount})
      </NavLink>
      <NavLink to="/about">
        About
      </NavLink>
    </nav>
  );
}