import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { mapLocations } from "../data/mapLocations";
import Reveal from "./Reveal";

delete (L.Icon.Default.prototype as L.Icon.Default & { _getIconUrl?: unknown })
  ._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MemoryMap() {
  return (
    <section className="bg-[#fffafc] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-14 max-w-2xl">
            <p className="text-xs tracking-[0.35em] text-rose-400">Карта</p>

            <h2 className="mt-4 text-4xl font-semibold text-slate-900 md:text-6xl">
              Біз үшін ерекше болған орындар
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Бұл жай ғана күндер мен суреттер емес. Бұл — естеліктерге айналған
              шынайы орындар.
            </p>
          </div>
        </Reveal>

        <div className="overflow-hidden rounded-[32px] shadow-[0_20px_80px_rgba(15,23,42,0.10)]">
          <MapContainer
            center={[43.238949, 76.889709]}
            zoom={12}
            scrollWheelZoom={false}
            className="h-[500px] w-full"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {mapLocations.map((location) => (
              <Marker key={location.id} position={location.position}>
                <Popup>
                  <div className="space-y-2">
                    <p className="font-semibold">{location.title}</p>
                    <p>{location.description}</p>
                    <p className="text-sm text-slate-500">{location.date}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
