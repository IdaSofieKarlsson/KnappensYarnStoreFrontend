import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <h1>Sidan finns inte</h1>
      <p>Knappen har nog rullat iväg med den här sidan.</p>
      <Link to="/" className="btn btn-primary">
        Till startsidan
      </Link>
    </div>
  );
}
