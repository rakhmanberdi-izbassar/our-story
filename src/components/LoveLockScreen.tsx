import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SECRET = "12072025";

type LoveLockScreenProps = {
  children: React.ReactNode;
};

export default function LoveLockScreen({ children }: LoveLockScreenProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [phase, setPhase] = useState<"lock" | "intro" | "open">(() => {
    const saved = localStorage.getItem("love_access");
    return saved === "true" ? "open" : "lock";
  });

  const introTexts = [
    "Мен саған бір нәрсе дайындадым...",
    "Бұл жай сайт емес.",
    "Бұл — біздің естеліктеріміз.",
    "Туған күніңмен ❤️",
  ];

  const checkKey = () => {
    if (value.trim() === SECRET) {
      setPhase("intro");
      localStorage.setItem("love_access", "true");
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
    }
  };

  useEffect(() => {
    if (phase !== "intro") return;

    const timers = [
      setTimeout(() => setCurrentText(0), 800),
      setTimeout(() => setCurrentText(1), 4200),
      setTimeout(() => setCurrentText(2), 7800),
      setTimeout(() => setCurrentText(3), 11200),
      setTimeout(() => setPhase("open"), 15000),
    ];

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [phase]);

  const [currentText, setCurrentText] = useState<number>(-1);

  if (phase === "open") {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait">
      {phase === "lock" ? (
        <motion.div
          key="lock-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6 }}
          className="flex min-h-screen items-center justify-center bg-[#fff7fb] px-6"
        >
          <motion.div
            animate={error ? { x: [-10, 10, -8, 8, 0] } : {}}
            className="w-full max-w-md rounded-[36px] bg-white p-10 text-center shadow-[0_20px_80px_rgba(15,23,42,0.08)]"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="mb-6 text-5xl"
            >
              ❤️
            </motion.div>

            <h2 className="text-3xl font-semibold text-slate-900">
              Құпия естеліктер
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Бұл орын тек екеуміз үшін.
              <br />
              Біздің ерекше күнімізді енгіз.
            </p>

            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") checkKey();
              }}
              placeholder="Мысалы: 19032003"
              className="mt-6 w-full rounded-2xl border border-slate-200 px-4 py-3 text-center outline-none transition focus:border-rose-300"
            />

            <button
              onClick={checkKey}
              className="mt-6 w-full rounded-full bg-slate-900 py-3 text-white transition hover:scale-[1.02]"
            >
              Ашу
            </button>

            {error && (
              <p className="mt-4 text-sm text-rose-500">Кілт дұрыс емес</p>
            )}
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6"
        >
          <CinematicHearts />

          <div className="relative z-10 mx-auto max-w-3xl text-center text-white">
            <AnimatePresence mode="wait">
              {currentText >= 0 && (
                <motion.h1
                  key={currentText}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.9 }}
                  className="text-3xl font-semibold leading-tight md:text-6xl"
                >
                  {introTexts[currentText]}
                </motion.h1>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CinematicHearts() {
  const hearts = [
    { id: 1, left: "8%", size: "text-xl", duration: 8, delay: 0 },
    { id: 2, left: "18%", size: "text-2xl", duration: 10, delay: 1 },
    { id: 3, left: "28%", size: "text-lg", duration: 9, delay: 2 },
    { id: 4, left: "40%", size: "text-3xl", duration: 11, delay: 0.5 },
    { id: 5, left: "54%", size: "text-xl", duration: 8.5, delay: 2.5 },
    { id: 6, left: "66%", size: "text-2xl", duration: 10.5, delay: 1.8 },
    { id: 7, left: "78%", size: "text-lg", duration: 9.5, delay: 3 },
    { id: 8, left: "90%", size: "text-2xl", duration: 8.8, delay: 1.2 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className={`absolute bottom-[-10%] ${heart.size} text-rose-400/70`}
          style={{ left: heart.left }}
          initial={{ y: 0, opacity: 0, scale: 0.8 }}
          animate={{
            y: "-120vh",
            opacity: [0, 0.85, 0.7, 0],
            x: [0, 14, -8, 12, -6],
            scale: [0.8, 1, 1.08, 0.95],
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

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_55%)]" />
    </div>
  );
}
