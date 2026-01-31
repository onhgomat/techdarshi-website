const categories = [
  "AI & ML",
  "Cybersecurity",
  "Space Tech",
  "Robotics",
  "Quantum",
  "Green Tech",
  "Web3",
  "Hardware",
  "Business Tech",
  "Future Forecast"
];

const TOTAL_MAGAZINES = 100;
const TRENDING_COUNT = 15;

export const magazines = Array.from({ length: TOTAL_MAGAZINES }).map((_, i) => ({
  id: i + 1,
  title: `Techdorshi Magazine #${i + 1}`,
  category: categories[i % categories.length],
  description: "A deep dive into futuristic technology and innovation.",
  trending: i < TRENDING_COUNT
}));

export const trending = magazines.filter(m => m.trending);
