export default function LoveCounter() {
  const startDate = new Date("2025-07-15");
  const today = new Date();

  const diffTime = today.getTime() - startDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-6 rounded-[32px] border border-rose-100 bg-white/80 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.06)] backdrop-blur md:grid-cols-3 md:p-10">
          <div>
            <p className="text-xs tracking-[0.3em] text-rose-400">
              Бірге басталған күн
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-slate-900">
              15 Шілде 2025
            </h3>
          </div>

          <div>
            <p className="text-xs tracking-[0.3em] text-rose-400">
              Бірге өткен уақыт
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-slate-900">
              {diffDays} күн ❤️
            </h3>
          </div>

          <div>
            <p className="text-xs tracking-[0.3em] text-rose-400">Мағынасы</p>

            <h3 className="mt-3 text-2xl font-semibold text-slate-900">
              Біз әлі де біргеміз
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
