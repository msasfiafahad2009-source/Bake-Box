import { Outlet } from "react-router-dom";
import ShopHeader from "../components/Layout/ShopHeader";
import Footer from "../components/Layout/Footer";

export default function Layout({ cartCount }) {
  return (
    <div className="app-shell">
      <ShopHeader cartCount={cartCount} />
      <main id="menu" style={{ maxWidth: "1100px", margin: "2rem auto", padding: "0 1.25rem" }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}