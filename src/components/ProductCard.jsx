import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">{product.emoji}</div>
      <div className="product-info">
        <div className="category">{product.category}</div>
        <h4>{product.name}</h4>
        <div className="product-footer">
          <div className="product-price">${product.price}</div>
          <Link to={`/products/${product.id}`} className="product-btn">
            Batafsil →
          </Link>
        </div>
      </div>
    </div>
  );
}
