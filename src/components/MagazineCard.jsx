import { motion } from "framer-motion";

export default function MagazineCard({ mag }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="bg-neutral-900 rounded-2xl overflow-hidden shadow-md"
    >
      <img src={mag.image} className="w-full h-60 object-cover" alt={mag.title} />

      <div className="p-3">
        <p className="text-red-500 text-xs mb-1">{mag.category}</p>
        <h3 className="text-sm font-semibold line-clamp-2">{mag.title}</h3>
      </div>
    </motion.div>
  );
}
