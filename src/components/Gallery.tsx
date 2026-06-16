import { useState } from "react";
import { galleryPhotos } from "../data/gallery";
import Reveal from "./Reveal";

type SelectedItem =
  | { type: "image"; src: string }
  | { type: "video"; src: string }
  | null;

function getEmbedUrl(url: string) {
  const normalizedUrl = url.trim();

  if (/^https?:\/\/([^/]+\.)?youtube\.com\/embed\//.test(normalizedUrl)) {
    return normalizedUrl;
  }

  const match = normalizedUrl.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );

  return match
    ? `https://www.youtube.com/embed/${match[1]}`
    : normalizedUrl;
}

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<SelectedItem>(null);

  return (
    <section className="bg-[#fffdfd] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.25em] text-rose-400">
              Галерея
            </p>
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
          {galleryPhotos.map((item) => (
            <button
              key={item.id}
              onClick={() =>
                setSelectedItem(
                  item.type === "video"
                    ? { type: "video", src: getEmbedUrl(item.videoUrl) }
                    : { type: "image", src: item.image },
                )
              }
              className="group overflow-hidden rounded-[28px] bg-white text-left shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-2xl shadow-lg">
                      ▶
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5">
                <p className="text-lg font-medium text-slate-800">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl"
          >
            {selectedItem.type === "image" ? (
              <img
                src={selectedItem.src}
                alt="Үлкейтілген сурет"
                className="max-h-[90vh] max-w-[90vw] rounded-[24px] object-contain"
              />
            ) : (
              <div className="aspect-video overflow-hidden rounded-[24px] bg-black shadow-2xl">
                <iframe
                  src={selectedItem.src}
                  title="YouTube video"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
