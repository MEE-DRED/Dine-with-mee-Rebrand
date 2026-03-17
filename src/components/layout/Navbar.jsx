import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Mission", to: "/mission" },
  { label: "Vision", to: "/vision" },
  { label: "Marketplace", to: "/marketplace" },
  { label: "Chef Network", to: "/chef-network" },
  { label: "Telenutrition", to: "/telenutrition" },
  { label: "Login", to: "/login" },
  { label: "Signup", to: "/signup" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">Dine</span>
          <span className="brand-accent">with Mee</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          Menu
        </button>

        <nav className={`site-nav ${isMenuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive || (link.to === "/" && location.pathname === "/")
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/wishlist" onClick={closeMenu} className="nav-link">
            Wishlist
          </NavLink>
          <NavLink to="/cart" onClick={closeMenu} className="cart-link">
            Cart
            <span className="cart-count">{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
