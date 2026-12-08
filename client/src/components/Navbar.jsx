// CHANGED (login, step 5): startTransition is needed for the logout button,
// see handleLogout below.
import { startTransition } from "react";
// CHANGED (login, step 5): useNavigate added, to go to the start page on logout.
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";
// CHANGED (login, step 5): import the auth hook to know if someone is logged in.
import { useAuth } from "../features/auth/useAuth";
import "./Navbar.css";

export default function Navbar() {
  const { itemCount } = useCart();
  // CHANGED (login, step 5): read the login state and the logout function.
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  // CHANGED (login, step 5): logs out and goes to the start page.
  // Both updates are wrapped in startTransition so React applies them in the
  // same render. Otherwise, when logging out while on /mina-sidor, the
  // ProtectedRoute would redirect to /logga-in before we reach the start
  // page. (Same fix and explanation as in pages/MyPage.jsx.)
  function handleLogout() {
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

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

            {/* CHANGED (login, step 5): different links depending on login.
                The ternary `condition ? A : B` renders A when logged in and
                B when not. The <> </> (a "fragment") groups two <li> without
                adding an extra element to the HTML. */}
            {isLoggedIn ? (
              <>
                <li>
                  <NavLink to="/mina-sidor">Mina sidor</NavLink>
                </li>
                <li>
                  {/* A <button>, not a link: logging out is an action, not
                      a page to go to. Styled to look like the links. */}
                  <button type="button" className="navbar-logout" onClick={handleLogout}>
                    Logga ut
                  </button>
                </li>
              </>
            ) : (
              <li>
                <NavLink to="/logga-in">Logga in</NavLink>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
