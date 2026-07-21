import { dreams } from "../data/dreams";

export default function FutureDreams() {
  return (
    <section className="bg-[#fff7fb] px-6 py-24">
      <div className="mx-auto max-w-5xl rounded-[40px] bg-white p-8 shadow-[0_20px_80px_rgba(15,23,42,0.06)] md:p-14">
        <p className="text-xs tracking-[0.35em] text-rose-400">Болашақ</p>

        <h2 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">
          Алда бізді күтіп тұрған армандар
        </h2>

        <div className="mt-10 grid gap-5">
          {dreams.map((dream, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-[24px] border border-rose-100 bg-rose-50 px-5 py-5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-sm">
                ✨
              </span>

              <p className="text-lg text-slate-700">{dream}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
