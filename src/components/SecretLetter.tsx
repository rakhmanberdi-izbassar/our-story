import { useState } from "react";

export default function SecretLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section id="letter" className="px-6 py-24">
      <div className="mx-auto max-w-4xl rounded-[40px] bg-gradient-to-br from-[#fff1f6] via-white to-[#fff7fb] p-8 shadow-[0_20px_100px_rgba(244,114,182,0.12)] md:p-14">
        <div className="text-center">
          <p className="text-xs tracking-[0.35em] text-rose-400">Жеке хат</p>

          <h2 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">
            Саған сақтап қойғым келген сөздер
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Кейбір сезімдер жай ғана хабарлама болып қалмауы керек. Оларға
            арнайы орын керек.
          </p>
        </div>

        <div className="mt-10">
          {!opened ? (
            <div className="rounded-[32px] border border-white/70 bg-white/80 p-10 text-center backdrop-blur">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-rose-100 text-3xl">
                💌
              </div>

              <p className="mx-auto max-w-xl text-lg leading-8 text-slate-600">
                Бұл хат тыныш бір сәт үшін. Жүрегіңмен сезінгің келген кезде
                ашуға арналған.
              </p>

              <button
                onClick={() => setOpened(true)}
                className="mt-8 rounded-full bg-slate-900 px-8 py-4 text-sm font-medium text-white transition hover:scale-[1.02]"
              >
                Хатты ашу
              </button>
            </div>
          ) : (
            <div className="rounded-[32px] border border-white/70 bg-white/85 p-8 shadow-sm backdrop-blur md:p-10">
              <p className="text-lg leading-8 text-slate-700">Жаным,</p>

              <p className="mt-5 text-lg leading-8 text-slate-700">
                Саған сақтап қойғым келген сөздер Кейбір сезімдер жай ғана
                күнделікті әңгімеде айтылып, ұмытылып кетпеуі керек. Кейбірі
                жүректе қалып, бір күні қайта оқылатын сөзге айналуы тиіс.
              </p>

              <p className="mt-5 text-lg leading-8 text-slate-700">
                Жаным, Сені кездестіргенім – менің өмірімдегі ерекше сәттердің
                бірі. Кейде бір адамның жанында бәрі күрделенбей, керісінше
                жеңілдей түседі ғой. Сенің жаныңда мен дәл сондай тыныштықты
                сеземін. Сенің күлкің, ойланған кездерің, кейде ештеңе айтпай
                жай ғана қасыңда отырған сәттердің өзі мен үшін ерекше мәнге ие.
                Осындай қарапайым, бірақ шынайы сәттер адамның жүрегінде ұзақ
                сақталады екен.
              </p>

              <p className="mt-5 text-lg leading-8 text-slate-700">
                Бұл хатты жазуымның себебі – сол сәттер жоғалып кетпесін деген
                ниет. Уақыт өтеді, күндер ауысады, өмір әртүрлі кезеңнен
                өткізеді. Бірақ бір күні осы жолдарды қайта оқып отырып, біздің
                осы күндерімізді, осы сезімдерді еске түсірсек екен деймін. Мен
                болашақты толық болжай алмаймын. Бірақ бір нәрсені анық білемін:
                менің өмір жолымда сенің болғаныңның өзі – үлкен сый. Егер
                жылдар өткен соң осы сөздерге қайта оралсақ, сол кезде де
                бір-бірімізге деген құрмет пен жылылық сол күйі сақталса екен.
              </p>

              <p className="mt-8 text-lg font-medium text-slate-900">
                Әрқашан махаббатпен.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
