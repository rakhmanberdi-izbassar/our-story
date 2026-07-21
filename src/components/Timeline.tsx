import { memories } from "../data/memories";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <section id="timeline" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-20 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-400">
              Естеліктер
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
              Біз үшін ерекше болған сәттер
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Әр күн есте қала бермейді. Бірақ кейбір сәттер жүректе мәңгі
              сақталады.
            </p>
          </div>
        </Reveal>

        <div className="space-y-24">
          {memories.map((memory, index) => (
            <article
              key={memory.id}
              className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <div
                className={index % 2 === 0 ? "order-1" : "order-1 md:order-2"}
              >
                <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
                  <img
                    src={memory.image}
                    alt={memory.title}
                    className="h-[320px] w-full object-cover transition duration-700 hover:scale-105 md:h-[420px]"
                  />
                </div>
              </div>

              <div
                className={index % 2 === 0 ? "order-2" : "order-2 md:order-1"}
              >
                <span className="inline-flex rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-rose-500">
                  {memory.date}
                </span>

                <h3 className="mt-6 text-3xl font-semibold leading-tight text-slate-900 md:text-5xl">
                  {memory.title}
                </h3>

                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                  {memory.description}
                </p>

                <div className="mt-8 h-px w-24 bg-rose-200" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
