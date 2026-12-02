import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link to="/kopvillkor">Köpvillkor</Link>
        <p className="footer-credit">
          Kodat av:{" "}
          <a href="https://github.com/IdaSofieKarlsson" target="_blank" rel="noreferrer">
            Ida-Sofie Karlsson
          </a>
        </p>
      </div>
    </footer>
  );
}
