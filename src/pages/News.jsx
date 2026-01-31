const newsData = [
  {
    id: 1,
    title: "AI Revolution in Healthcare",
    desc: "Artificial Intelligence is transforming diagnostics and patient care.",
    image: "https://images.unsplash.com/photo-1581091870627-3a70c7ecaca9"
  },
  {
    id: 2,
    title: "ISRO launches new satellite",
    desc: "India expands space research capabilities.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
  },
  {
    id: 3,
    title: "Quantum computing breakthrough",
    desc: "A new stable quantum system is developed.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb"
  }
];

export default function News() {
  return (
    <div className="news-page">
      <h1 className="news-title">📰 Latest Tech News</h1>

      <div className="news-grid">
        {newsData.map((news) => (
          <div className="news-card" key={news.id}>
            <img src={news.image} />
            <div className="news-content">
              <h3>{news.title}</h3>
              <p>{news.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
