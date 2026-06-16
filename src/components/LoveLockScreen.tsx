import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SECRET = "12072025";

type LoveLockScreenProps = {
  children: React.ReactNode;
};

export default function LoveLockScreen({ children }: LoveLockScreenProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const [phase, setPhase] = useState<"lock" | "open">(() => {
    const saved = localStorage.getItem("love_access");
    return saved === "true" ? "open" : "lock";
  });

  const checkKey = () => {
    if (value.trim() === SECRET) {
      localStorage.setItem("love_access", "true");
      setPhase("open");
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
    }
  };

  if (phase === "open") {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait">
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
            <p className="mt-4 text-sm text-rose-500">
              Кілт дұрыс емес
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}