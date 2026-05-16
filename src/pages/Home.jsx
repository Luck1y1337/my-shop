import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <div className="home-hero">
        <h1>
          Zamonaviy savdo platformasiga
          <br />
          xush kelibsiz
        </h1>
        <p>
          Eng yaxshi mahsulotlarni eng yaxshi narxlarda toping. React Router DOM
          bilan qurilgan tezkor va qulay tajriba.
        </p>
        <Link to="/products" className="btn btn-primary">
          Mahsulotlarni ko'rish →
        </Link>
      </div>

      <div className="home-cards">
        <Link to="/products" className="home-card card-link">
          <div className="home-card-icon">🛍</div>
          <h3>Mahsulotlar</h3>
          <p>Bizning keng assortimentimizdan o'zingizga mosini toping.</p>
          <span className="home-card-link">Ko'rish →</span>
        </Link>
        <Link to="/about" className="home-card card-link">
          <div className="home-card-icon accent-pink">👥</div>
          <h3>Biz haqimizda</h3>
          <p>Jamoamiz va kompaniyamiz tarixi haqida bilib oling.</p>
          <span className="home-card-link">Batafsil →</span>
        </Link>
        <Link to="/contact" className="home-card card-link">
          <div className="home-card-icon accent-green">✉️</div>
          <h3>Aloqa</h3>
          <p>Savollaringiz bormi? Biz bilan bog'laning, javob beramiz.</p>
          <span className="home-card-link">Yozish →</span>
        </Link>
      </div>
    </div>
  );
}
