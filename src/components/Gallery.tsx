import { useState } from "react";
import { galleryPhotos } from "../data/gallery";
import Reveal from "./Reveal";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="bg-[#fffdfd] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <p className="text-xs tracking-[0.35em] text-rose-400">Галерея</p>
            <h2 className="mt-4 text-4xl font-semibold text-slate-900 md:text-6xl">
              Сақтауға тұрарлық сәттер
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Қайта оралған сайын бұрынғыдан да қымбат сезілетін естеліктердің
              шағын жинағы.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPhotos.map((photo) => (
            <button
              key={photo.id}
              onClick={() => setSelectedImage(photo.image)}
              className="group overflow-hidden rounded-[28px] bg-white text-left shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
            >
              <div className="overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-lg font-medium text-slate-800">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
        >
          <img
            src={selectedImage}
            alt="Үлкейтілген сурет"
            className="max-h-[90vh] max-w-[90vw] rounded-[24px] object-contain"
          />
        </div>
      )}
    </section>
  );
}
