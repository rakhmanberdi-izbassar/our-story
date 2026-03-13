import { useState } from "react";
import { motion } from "framer-motion";

const SECRET = "32072025";

export default function LoveLockScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [value, setValue] = useState("");
  const [unlocked, setUnlocked] = useState(
    localStorage.getItem("love_access") === "true",
  );
  const [error, setError] = useState(false);

  const checkKey = () => {
    if (value === SECRET) {
      setUnlocked(true);
      localStorage.setItem("love_access", "true");
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
    }
  };

  if (unlocked) return <>{children}</>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fff7fb] px-6">
      <motion.div
        animate={error ? { x: [-10, 10, -8, 8, 0] } : {}}
        className="w-full max-w-md rounded-[36px] bg-white p-10 text-center shadow-xl"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-6 text-5xl"
        >
          ❤️
        </motion.div>

        <h2 className="text-3xl font-semibold text-slate-900">
          Құпия естеліктер
        </h2>

        <p className="mt-4 text-slate-600">
          Бұл сайт тек екеуміз үшін. Біздің алғашқы кездесу күнін енгіз.
        </p>

        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Күн (мысалы: 19032003)"
          className="mt-6 w-full rounded-xl border border-slate-200 px-4 py-3 text-center"
        />

        <button
          onClick={checkKey}
          className="mt-6 w-full rounded-full bg-slate-900 py-3 text-white transition hover:scale-[1.02]"
        >
          Ашy
        </button>
      </motion.div>
    </div>
  );
}
