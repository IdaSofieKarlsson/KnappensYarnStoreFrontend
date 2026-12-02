import { Link } from "react-router-dom";
import knappen from "../assets/knappen.webp";
import "./Home.css";

export default function Home() {
  return (
    <div className="page home">
      <h1 className="home-title">Välkommen till Knappens Garnaffär</h1>

      <div className="home-grid">
        <section className="home-about" aria-labelledby="about-title">
          <img
            className="home-cat"
            src={knappen}
            alt="Knappen, en svartvit katt med gulgröna ögon"
          />
          <div>
            <h2 id="about-title">Om Knappen</h2>
            <p>
              Knappen är butikens chef, kvalitetskontrollant och sovande maskot. Han har testat
              varje nystan vi säljer genom att rulla det över golvet, och bara de garner som
              klarat testet har hamnat på hyllan.
            </p>
            <p>
              Här hittar du mjuk bomull, varm ull och slitstarkt strumpgarn. Allt är förstås
              påhittat, precis som Knappens titel.
            </p>
          </div>
        </section>

        <section className="home-offer" aria-labelledby="offer-title">
          <h2 id="offer-title">Vårt utbud av garn</h2>
          <p>Bomull, ull och strumpgarn från märken du garanterat aldrig hört talas om.</p>
          <Link to="/produkter" className="btn btn-primary">
            Se alla garner
          </Link>
        </section>
      </div>
    </div>
  );
}
