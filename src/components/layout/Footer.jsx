import { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { validateEmail } from "../../utils/validation";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Marketplace", to: "/marketplace" },
  { label: "Chef Network", to: "/chef-network" },
  { label: "Telenutrition", to: "/telenutrition" },
  { label: "Signup", to: "/signup" },
];

function Footer() {
  const year = new Date().getFullYear();
  const { addToast } = useToast();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    if (!validateEmail(email)) {
      addToast("Please enter a valid email", "error");
      return;
    }
    addToast("Thanks for subscribing!", "success");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">Dine with Mee</p>
          <p className="footer-copy">
            A modern African food and wellness marketplace connecting meals,
            ingredients, chefs, and nutrition expertise in one premium experience.
          </p>
        </div>

        <div>
          <p className="footer-title">Quick Links</p>
          <div className="footer-links">
            {quickLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="footer-title">Stay Updated</p>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email for newsletter"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
          <p className="footer-copy" style={{ fontSize: "0.85rem", marginTop: "0.6rem" }}>
            Get recipes, nutrition tips, and new releases.
          </p>
        </div>

        <div>
          <p className="footer-title">Contact</p>
          <p className="footer-copy">hello@dinewithmee.example</p>
          <p className="footer-copy">+234 000 000 0000</p>
          <p className="footer-copy">Lagos, Nairobi, Cape Town</p>
        </div>
      </div>
      <div className="footer-bottom">Copyright {year} Dine with Mee. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
