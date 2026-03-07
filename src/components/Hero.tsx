import FloatingHearts from "./FloatingHearts";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fff7fb] px-6">
      <div className="absolute inset-0">
        <div className="absolute left-[-80px] top-[120px] h-72 w-72 rounded-full bg-pink-200/50 blur-3xl" />
        <div className="absolute right-[-60px] top-[80px] h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="absolute bottom-[-80px] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-100/50 blur-3xl" />
      </div>

      <FloatingHearts />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center text-center">
        <span className="mb-6 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-medium tracking-[0.25em] text-rose-500 shadow-sm backdrop-blur">
          Жеке естеліктер мұрағаты
        </span>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] text-slate-900 md:text-7xl">
          Біздің тарих,
          <br />
          махаббатпен сақталған
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-xl">
          Біз үшін қымбат болған сәттерді, естеліктерді және уақыт өте
          жоғалтқымыз келмейтін кішкентай бақыттарды сақтайтын тыныш цифрлық
          әлем.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#timeline"
            className="rounded-full bg-slate-900 px-8 py-4 text-sm font-medium text-white transition hover:scale-[1.02]"
          >
            Біздің естеліктер
          </a>

          <a
            href="#letter"
            className="rounded-full border border-slate-300 bg-white/80 px-8 py-4 text-sm font-medium text-slate-700 backdrop-blur transition hover:bg-white"
          >
            Хатты ашу
          </a>
        </div>

        <div className="absolute bottom-10 flex flex-col items-center text-slate-400">
          <span className="text-xs tracking-[0.35em]">Төмен түс</span>
          <div className="mt-3 h-10 w-[1px] bg-slate-300" />
        </div>
      </div>
    </section>
  );
}
