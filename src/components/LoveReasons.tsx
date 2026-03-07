import Reveal from "./Reveal";

const reasons = [
  "Сенің мейірімділігің",
  "Жаныңдағы тыныштық",
  "Жымиғаның",
  "Қарапайым сәттерді ерекше ететінің",
  "Жаныңдағы жылулық",
  "Бұртиғаның",
  "М Ок",
  "Ммм",
  "Сенімің",
  "Көзқарасың",
  "Әтірің",
  "Әзілің",
];

export default function LoveReasons() {
  return (
    <section className="bg-[#fffdfd] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <p className="text-xs tracking-[0.35em] text-rose-400">
              Неге дәл сен
            </p>

            <h2 className="mt-4 text-4xl font-semibold text-slate-900 md:text-6xl">
              Сендегі ұнайтын кішкентай нәрселер
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="rounded-[28px] bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
            >
              <div className="mb-4 text-3xl">❤️</div>

              <p className="text-xl font-medium text-slate-800">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
