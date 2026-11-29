import Reveal from "./Reveal";
export default function MusicSection() {
  return (
    <Reveal>
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[40px] bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-[0_20px_100px_rgba(15,23,42,0.18)] md:p-14">
          <p className="text-xs tracking-[0.35em] text-rose-300">Біздің ән</p>

          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Естеліктермен байланысты әуен
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Кейбір естеліктер көз алдымызға сурет болып келеді. Ал кейбірі дәл
            осы музыка арқылы қайта оралады.
          </p>

          <div className="mt-10 overflow-hidden rounded-[24px] bg-white/5 p-4">
            {/* <iframe
              style={{ borderRadius: "16px" }}
              src="https://music.yandex.kz/album/35610918?utm_source=web&utm_medium=copy_link"
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Біздің ән"
            /> */}
            <iframe
              allow="clipboard-write"
              style={{ borderRadius: "16px" }}
              width="100%"
              height="152"
              src="https://music.yandex.ru/iframe/album/5445468/track/41530069"
            >
              Яндекс Музыкадан{" "}
              <a href="https://music.yandex.kz/album/35610918?utm_source=web&utm_medium=copy_link">
                Ekeumiz zhaily
              </a>{" "}
              — <a href="https://music.yandex.kz/artist/6899907">ARShAT</a>{" "}
              тыңдаңыз
            </iframe>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
