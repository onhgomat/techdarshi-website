import { useState } from "react";
import { magazines, trending } from "../data/magazines";

import Navbar from "../components/Navbar";
import TrendingCarousel from "../components/TrendingCarousel";
import MagazineCard from "../components/MagazineCard";
import Footer from "../components/Footer";

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = magazines.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />

      <TrendingCarousel trending={trending} />

      <section className="px-6 pb-16">
        <h2 className="text-xl font-semibold mb-6">
          All Magazines (100)
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filtered.map((mag) => (
            <MagazineCard key={mag.id} mag={mag} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
