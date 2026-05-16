import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div style={{ padding: "60px 40px", textAlign: "center" }}>
        <h2>Mahsulot topilmadi</h2>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/products")}
        >
          Mahsulotlarga qaytish
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="detail-back">
        <Link to="/products">← Mahsulotlarga qaytish</Link>
      </div>

      <div className="detail-container">
        <div className="detail-image">{product.emoji}</div>

        <div className="detail-info">
          <div className="category">{product.category}</div>
          <h1>{product.name}</h1>
          <div className="price">${product.price}</div>
          <p className="description">{product.description}</p>

          <div className="detail-specs">
            <h4>Texnik xususiyatlar</h4>
            <ul>
              {Object.entries(product.specs).map(([key, value]) => (
                <li key={key}>
                  <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                  <strong>{value}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-actions">
            <button className="btn btn-primary">🛒 Savatga qo'shish</button>
            <button
              className="btn btn-outline"
              onClick={() => navigate("/products")}
            >
              ← Orqaga
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
