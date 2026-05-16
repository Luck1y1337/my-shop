import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form data:", formData);
    alert("Xabar yuborildi!");
    setFormData({ name: "", email: "", message: "" });
    navigate("/");
  };

  return (
    <div className="contact-container">
      <div className="contact-info">
        <h1>Biz bilan bog'laning</h1>
        <p>
          Savollaringiz, takliflaringiz yoki shikoyatlaringizni biz bilan
          bo'lishing. Tez orada javob beramiz.
        </p>

        <div className="contact-detail">
          <div className="contact-icon">📍</div>
          <div>
            <h5>Manzil</h5>
            <p>Toshkent shahri, Chilonzor tumani</p>
          </div>
        </div>
        <div className="contact-detail">
          <div className="contact-icon">📞</div>
          <div>
            <h5>Telefon</h5>
            <p>+998 90 123 45 67</p>
          </div>
        </div>
        <div className="contact-detail">
          <div className="contact-icon">✉️</div>
          <div>
            <h5>Email</h5>
            <p>info@myshop.uz</p>
          </div>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Ismingiz</label>
          <input
            type="text"
            name="name"
            placeholder="Aliyev Komron"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="example@mail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Xabar</label>
          <textarea
            name="message"
            placeholder="Xabaringizni yozing..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit" className="form-submit">
          Xabarni yuborish →
        </button>
      </form>
    </div>
  );
}
