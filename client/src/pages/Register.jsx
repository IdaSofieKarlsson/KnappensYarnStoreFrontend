import { Link } from "react-router-dom";
import RegisterForm from "../features/auth/RegisterForm";
import "./AuthPage.css";

// ---------------------------------------------------------------------------
// Register page (route: /registrera, added to App.jsx in step 5)
// ---------------------------------------------------------------------------
// The page itself is simple on purpose: a heading, the RegisterForm from the
// auth feature folder, and a link to the login page. All the logic lives in
// RegisterForm and AuthProvider, so this page only handles the layout.
export default function Register() {
  return (
    // "page" is the shared centered column from styles/global.css.
    <div className="page auth-page">
      <div className="auth-card">
        <h1>Skapa konto</h1>
        <RegisterForm />
        <p className="auth-switch">
          Har du redan ett konto? <Link to="/logga-in">Logga in här</Link>.
        </p>
      </div>
    </div>
  );
}
