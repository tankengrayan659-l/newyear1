import { motion } from "framer-motion";

export function CartoonSky({ dark }: { dark: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className={`absolute top-[18%] left-[7%] h-16 w-16 rounded-full ${
          dark ? "bg-sky-100" : "bg-sky-200"
        }`}
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="absolute top-5 left-4 h-2 w-2 rounded-full bg-sky-900" />
        <span className="absolute top-5 right-4 h-2 w-2 rounded-full bg-sky-900" />
        <span className="absolute bottom-4 left-1/2 h-2 w-5 -translate-x-1/2 rounded-b-full border-b-2 border-sky-900" />
      </motion.div>

      <motion.div
        className="absolute top-[12%] right-[10%]"
        animate={{ y: [0, 18, 0], x: [0, -8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="72" height="94" viewBox="0 0 72 94" fill="none">
          <path d="M36 24C23 24 14 34 14 47C14 60 23 70 36 70C49 70 58 60 58 47C58 34 49 24 36 24Z" fill="#7dd3fc" />
          <path d="M36 70L31 92L36 86L41 92L36 70Z" fill="#38bdf8" />
          <circle cx="28" cy="43" r="3" fill="#082f49" />
          <circle cx="44" cy="43" r="3" fill="#082f49" />
          <path d="M29 53C33 57 39 57 43 53" stroke="#082f49" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>

      {[0, 1, 2, 3, 4].map((star) => (
        <motion.span
          key={star}
          className="absolute text-2xl text-sky-300"
          style={{ left: `${12 + star * 19}%`, top: `${68 - (star % 2) * 20}%` }}
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.25, 0.8], rotate: [0, 20, 0] }}
          transition={{ duration: 2.4 + star * 0.35, repeat: Infinity, delay: star * 0.25 }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}
