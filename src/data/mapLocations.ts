export type MapLocation = {
  id: number;
  title: string;
  description: string;
  date: string;
  position: [number, number];
};

export const mapLocations: MapLocation[] = [
  {
    id: 1,
    title: "Алғашқы кездескен жер",
    description: "Біздің тарихымыз тыныш басталған ерекше орын.",
    date: "15 Қаңтар 2024",
    position: [43.238949, 76.889709],
  },
  {
    id: 2,
    title: "Есте қалған серуен",
    description:
      "Қарапайым күн болса да, жүректе сақталып қалған сәттердің бірі.",
    date: "02 Наурыз 2024",
    position: [43.25654, 76.92848],
  },
  {
    id: 3,
    title: "Ерекше кеш",
    description: "Кейін қайта еске алғың келетін әдемі кештердің бірі.",
    date: "21 Маусым 2024",
    position: [43.222015, 76.851248],
  },
];
