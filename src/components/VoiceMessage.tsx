export default function VoiceMessage() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-4xl rounded-[40px] bg-rose-50 p-8 shadow-[0_20px_80px_rgba(244,114,182,0.10)] md:p-14">
        <p className="text-xs tracking-[0.35em] text-rose-400">Дауыс жазбасы</p>

        <h2 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">
          Уақытта сақталған дауыс
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Кейде бір дауыс жүздеген сөзден де әсерлі болады.
        </p>

        <div className="mt-10 rounded-[28px] bg-white p-6 shadow-sm">
          <audio controls className="w-full">
            <source src="/audio/Дауыс_251115_224124.mp3" type="audio/mpeg" />
            Сіздің браузеріңіз аудио ойнатуды қолдамайды.
          </audio>
        </div>
      </div>
    </section>
  );
}
