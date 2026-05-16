import { Link } from "react-router-dom";

const teamMembers = [
  {
    id: 1,
    name: "Aliyev Komron",
    role: "Asoschisi & CEO",
    bio: "10 yillik tajribaga ega tadbirkor. Mahsulot strategiyasi va biznes rivojiga mas'ul.",
    initials: "AK",
    gradientColor: "gradient-primary",
  },
  {
    id: 2,
    name: "Saidova Ra'no",
    role: "Bosh dizayner",
    bio: "UI/UX bo'yicha mutaxassis. Bizning mahsulotlarning ko'rinishi uchun javobgar.",
    initials: "SR",
    gradientColor: "gradient-green",
  },
  {
    id: 3,
    name: "Jo'rayev Temur",
    role: "Texnik direktor",
    bio: "Full-stack dasturchi. Platformaning texnik tomonlariga rahbarlik qiladi.",
    initials: "JT",
    gradientColor: "gradient-amber",
  },
];

export default function About() {
  return (
    <div>
      <div className="about-hero">
        <h1>Bizning hikoyamiz</h1>
        <p>
          Biz 2024 yildan beri mijozlarimizga eng sifatli mahsulotlarni eng
          qulay narxlarda taqdim etib kelmoqdamiz. Maqsadimiz — har bir mijoz
          uchun ideal xarid tajribasini yaratish.
        </p>
        <Link to="/contact" className="btn btn-primary">
          Biz bilan bog'lanish
        </Link>
      </div>

      <h3 className="about-team-title">Bizning jamoa</h3>
      <div className="team-grid">
        {teamMembers.map((member) => (
          <div key={member.id} className="team-card">
            <div className={`team-avatar ${member.gradientColor}`}>
              {member.initials}
            </div>
            <h4>{member.name}</h4>
            <div className="role">{member.role}</div>
            <p className="bio">{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
