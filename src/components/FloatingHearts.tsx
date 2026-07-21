import { motion } from "framer-motion";

const hearts = [
  { id: 1, left: "8%", size: "text-xl", duration: 12, delay: 0 },
  { id: 2, left: "18%", size: "text-2xl", duration: 16, delay: 2 },
  { id: 3, left: "30%", size: "text-lg", duration: 14, delay: 4 },
  { id: 4, left: "42%", size: "text-3xl", duration: 18, delay: 1 },
  { id: 5, left: "58%", size: "text-xl", duration: 15, delay: 5 },
  { id: 6, left: "70%", size: "text-2xl", duration: 13, delay: 3 },
  { id: 7, left: "82%", size: "text-lg", duration: 17, delay: 6 },
  { id: 8, left: "92%", size: "text-2xl", duration: 12, delay: 2.5 },
];

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className={`absolute bottom-[-10%] ${heart.size} text-rose-300/50`}
          style={{ left: heart.left }}
          initial={{ y: 0, opacity: 0, scale: 0.8 }}
          animate={{
            y: "-120vh",
            opacity: [0, 0.9, 0.7, 0],
            x: [0, 12, -8, 16, -10],
            scale: [0.8, 1, 1.1, 0.95],
            rotate: [0, 8, -8, 10],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
