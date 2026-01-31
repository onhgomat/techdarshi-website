import { useNavigate } from "react-router-dom";
import "./About.css";

function About({ language }) {
  const navigate = useNavigate();
  const techdarshi = "Techdarshi";

  const aboutText = {
    en: {
      subtitle: "We simplify Technology to amplify life",
      banner1: "Vision: Technology for everyone",
      banner2: "Job-oriented courses · Free job ads",
      description: `Techdorshi is the aboriginal initiative, of its kind in West Bengal,
      which is dedicated to simplify the world of technology and integrate it
      into every aspect of modern life.`,
      btn1: "Submit Manuscript",
      btn2: "Login / Author / Editor",
    },
    bn: {
      subtitle: "প্রযুক্তিকে সহজ করে, জীবনকে আরো শক্তিশালী করি",
      banner1: "ভিশন: সবার জন্য প্রযুক্তি",
      banner2: "চাকরিমুখী কোর্স · ফ্রি জব বিজ্ঞাপন",
      description: `Techdorshi প্রযুক্তির উদ্দেশ্যে তৈরী হওয়া পশ্চিমবঙ্গের প্রথম ম্যাগাজিন,
      যার লক্ষ্য প্রযুক্তিকে সহজ এবং সবার জন্য উপযোগী করে তোলা।`,
      btn1: "Manuscript জমা দিন",
      btn2: "লগইন / লেখক / সম্পাদক",
    },
  };

  const t = aboutText[language];

  return (
    <div className="about-page">
      <div className="about-container">

        {/* 🎬 HERO TEXT */}
        <div className="about-hero-text">
          <h1 className="logo-dance">
            {techdarshi.split("").map((letter, index) => (
              <span
                key={index}
                className="dance-letter"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {letter}
              </span>
            ))}
          </h1>

          <h2 className="fade-up" style={{ animationDelay: "1s" }}>
            {t.subtitle}
          </h2>
        </div>

        {/* 🏷️ BANNERS */}
        <div className="small-banners fade-up" style={{ animationDelay: "1.4s" }}>
          <div className="banner">{t.banner1}</div>
          <div className="banner">{t.banner2}</div>
        </div>

        {/* 📖 DESCRIPTION */}
        <div
          className="about-text-container fade-up"
          style={{ animationDelay: "1.9s" }}
        >
          <p>{t.description}</p>
        </div>

        {/* 🚀 CTA */}
        <div className="about-cta fade-up" style={{ animationDelay: "2.4s" }}>
          <button
            className="submit-manuscript"
            onClick={() => navigate("/submit-manuscript")}
          >
            {t.btn1}
          </button>

          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            {t.btn2}
          </button>
        </div>

      </div>
    </div>
  );
}

export default About;
