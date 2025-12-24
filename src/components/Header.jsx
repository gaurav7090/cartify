import { Link } from "react-router-dom";
import { useState } from "react";

function Header({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">Cartify</div>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <nav className={`nav ${menuOpen ? "active" : ""}`}>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">🛒 Cart ({cartCount})</Link>
        <Link to="/contact">Contact</Link> {/* 👈 MUST */}
      </nav>
    </header>
  );
}

export default Header;
