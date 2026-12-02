import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/useCart";
import "./Navbar.css";

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          Knappens Garnaffär
        </Link>
        <nav aria-label="Huvudmeny">
          <ul className="navbar-links">
            <li>
              <NavLink to="/" end>
                Hem
              </NavLink>
            </li>
            <li>
              <NavLink to="/produkter">Produkter</NavLink>
            </li>
            <li>
              <NavLink to="/varukorg">
                Varukorg
                {itemCount > 0 && (
                  <span className="navbar-badge">
                    {itemCount}
                    <span className="visually-hidden"> varor</span>
                  </span>
                )}
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
