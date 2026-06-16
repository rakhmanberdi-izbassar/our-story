import { useState } from "react";

const declarationSections = [
  {
    title: "1. Сөйлесу тәртібі",
    content:
      "• Біз бір-бірімізбен ашық сөйлесуге келісеміз. Егер бір нәрсе ұнамаса немесе көңілімізге тисе, оны бір күннің ішінде айтуға тырысамыз. \n• Бір-бірімізді тыңдаймыз, сөзін бөлмейміз. Айқайламаймыз және әдейі үндемей жазаламаймыз.",
  },
  {
    title: "2. Бір-біріне көңіл бөлу және жоспарлау",
    content:
      "• Біз бір-бірімізді маңызды адам ретінде қабылдаймыз. \n• Аптасына кемінде бір рет бірге уақыт өткіземіз. \n• Маңызды істер алдын ала талқыланады.",
  },
  {
    title: "3. Шекаралар",
    content:
      "• Қорлау, кемсіту, ауыр сөз айтуға болмайды. \n• Өтірік айтуға және бір нәрсені жасыруға болмайды. \n• Рұқсатсыз телефон қарау және бақылау жасау болмайды.",
  },
  {
    title: "4. Екі жақтың да еңбегі",
    content:
      "• Қарым-қатынас екі адамның да еңбегімен жүреді. \n• Екеуміз де уақыт пен көңіл бөлуге міндеттіміз.",
  },
  {
    title: "5. Маңызды шектеулер",
    content:
      "• Құрметсіздік, өтірік және опасыздыққа жол берілмейді. \n• Бірінші рет – сөйлесу. \n• Екінші рет – уақытша арақашықтық. \n• Үшінші рет – қарым-қатынасты тоқтату қарастырылады. \n (Опасыздық жасалған жағдайда бірінші, екінші деген қарастырылмайды. Сол жердеқарым-қатынас тоқтатылады.)",
  },
  {
    title: "6. Басқа адамдарға қатысты ереже",
    content:
      "• Қарым-қатынас мәселелерін сыртқа шығармаймыз. \n• Басқа адамдармен флирт жасамаймыз.",
  },
  {
    title: "7. Ренжісуді ұзаққа созбау",
    content:
      "• Мүмкіндігінше сол күні татуласамыз. \n• Егер қиын болса, тынышталып алып, кейін сөйлесеміз.",
  },
  {
    title: "8. Ақша мәселесі",
    content:
      "• Үлкен шығындарды алдын ала айтамыз. \n• Ақшаға байланысты жасырын әрекеттер болмайды.",
  },
  {
    title: "9. Үй шаруасы мен көмек",
    content:
      "• Үйдегі істерді бөлісеміз. \n• Барлық жүктемені бір адамға тастамаймыз.",
  },
  {
    title: "10. Жеке уақыт пен даму",
    content:
      "• Әркімнің жеке уақыты болуы керек. \n• Бір-біріміздің дамуына кедергі болмаймыз.",
  },
  {
    title: "11. Сын және жақсы сөз",
    content:
      "• Сынды дұрыс түрде айтамыз. \n• Жақсы нәрселерді де атап өтеміз.",
  },
  {
    title: "12. Ереже бұзылған жағдайда",
    content:
      "• 1-рет – сөйлесу. \n• 2-рет – уақытша арақашықтық. \n• 3-рет – шешім қабылдау. \n(Қарым-қатынасқа аса залал келтірмейтін ережелер бұзылса, оның қалауын орындауға міндетті.)",
  },
  {
    title: "13. Өзгерту",
    content:
      "• Ережелер уақыт өте өзгеруі мүмкін. \n• Қажет болса, бірге өзгерістер енгіземіз.",
  },
];

export default function Declaration() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#fffafc] px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.35em] text-rose-400 uppercase">
            Декларация
          </p>

          <h2 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">
            Біздің қарым-қатынас декларациямыз
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            <i><b>Бұл декларация:</b></i><br/>
            • Бақылау немесе қысым жасау құралы емес <br/>
            • Екі адамның қауіпсіздігі мен тұрақтылығы үшін<br/>
            • Өзара құрмет пен дауапкершілікке негізделген келісім
          </p>
        </div>

        <div className="space-y-4">
          {declarationSections.map((section, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-[24px] border border-rose-100 bg-white shadow-sm"
              >
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-lg font-medium text-slate-900">
                    {section.title}
                  </span>

                  <span className="text-2xl text-rose-400">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                <div className="border-t border-rose-100 px-6 py-5">
                    <p className="leading-8 text-slate-600 whitespace-pre-line">
                    {section.content}
                    </p>
                </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-[24px] bg-rose-50 p-6 text-center">
          <p className="text-slate-700">
            Қабылданған күні: <strong>11 маусым 2026</strong>
          </p>

          <div className="mt-6 flex justify-center gap-10">
            <div>
              <p className="text-sm text-slate-500">Рахманберді</p>
              <p className="mt-2 text-2xl">✍️</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Балғын</p>
              <p className="mt-2 text-2xl">✍️</p>
            </div>
          </div>
        </div>
        <a
        href="/public/docs/declaration.pdf"
        download
        className="mt-6 inline-block rounded-xl bg-rose-500 px-4 py-2 text-white"
        >
        Құжатты жүктеу
        </a>
      </div>
    </section>
  );
}