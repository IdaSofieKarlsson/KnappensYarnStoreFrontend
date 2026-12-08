import { Link } from "react-router-dom";
import LoginForm from "../features/auth/LoginForm";
import { useAuth } from "../features/auth/useAuth";
import "./AuthPage.css";

// ---------------------------------------------------------------------------
// Login page (route: /logga-in, added to App.jsx in step 5)
// ---------------------------------------------------------------------------
// Shows the LoginForm, or a short message if the visitor is already logged
// in (no point in logging in twice). Uses the same card layout as the
// Register page (AuthPage.css).
export default function Login() {
  const { user, isLoggedIn, logout } = useAuth();

  // Early return: if already logged in, render this instead of the form.
  if (isLoggedIn) {
    return (
      <div className="page auth-page">
        <div className="auth-card">
          <h1>Logga in</h1>
          <p>
            Du är redan inloggad som <strong>{user.userName}</strong>.
          </p>
          <div className="auth-actions">
            <Link to="/mina-sidor" className="btn btn-primary">
              Till Mina sidor
            </Link>
            {/* type="button" so it never acts as a form submit button. */}
            <button type="button" className="btn btn-soft" onClick={logout}>
              Logga ut
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Not logged in: show the form.
  return (
    <div className="page auth-page">
      <div className="auth-card">
        <h1>Logga in</h1>
        <LoginForm />
        <p className="auth-switch">
          Inget konto än? <Link to="/registrera">Skapa ett konto här</Link>.
        </p>
      </div>
    </div>
  );
}
