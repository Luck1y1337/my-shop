import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound-code">404</div>
      <h2>Voy! Sahifa topilmadi 😕</h2>
      <p>
        Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan bo'lishi mumkin.
      </p>
      <Link to="/" className="btn btn-primary">
        🏠 Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
