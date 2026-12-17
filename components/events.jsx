
"use client";

import { useEffect } from "react";
import { CounterStrips } from "@/components/ui/counter-strips";

const NAV = 84;

const settings = {
  angle: 9,
  band: 14,
  gap: 0,
  speed: 0.7,
  drift: 24,
  lean: 8,
};

const photos = [
  "event-01.png",
  "event-02.png",
  "event-03.png",
  "event-04.jpeg",
  "event-05.jpeg",
  "event-06.jpeg",
  "event-07.jpeg",
  "event-08.jpeg",
  "event-09.jpeg",
  "event-10.jpeg",
  "event-11.jpeg",
  "event-12.jpeg",
  "event-13.jpeg",
  "event-14.jpg",
  "event-15.jpeg",
  "event-16.jpeg",
];

const photo = (n) => ({
  src: `/images/events/${photos[n - 1]}`,
  alt: "Εκδήλωση της Ένωσης Κρητών Κορινθίας",
  title: "Στιγμές από τις εκδηλώσεις μας",
  meta: "Ο Ψηλορείτης",
});

const top = Array.from({ length: 8 }, (_, i) => photo(i + 1));
const bottom = Array.from({ length: 8 }, (_, i) => photo(i + 9));

export default function EventsGallery(props) {
  const v = { ...settings, ...props };

  useEffect(() => {
    if (document.getElementById("psil-events-manrope")) return;

    const link = document.createElement("link");
    link.id = "psil-events-manrope";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap";

    document.head.appendChild(link);
  }, []);

  return (
    <section
      id="drasis"
      lang="el"
      className="w-full overflow-hidden bg-[#F8F5EC] pb-12 text-[#123C56] md:pb-16"
      style={{
        scrollMarginTop: NAV,
        paddingTop: NAV + 24,
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <div className="mx-auto mb-8 max-w-6xl px-5 text-center">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#9E2638] md:text-sm">
          Οι στιγμές μας
        </p>

        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.055em] text-[#123C56]">
          Από τις εκδηλώσεις μας
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-7 text-[#17191B]/70 md:text-base">
          Χορός, μουσική, παράδοση και όμορφες στιγμές
          από τη δράση της Ένωσής μας.
        </p>

        <div className="mx-auto mt-5 h-[3px] w-12 rounded-full bg-[#C7A15A]" />
      </div>

      <CounterStrips
        className="h-[58svh] min-h-[340px] w-full bg-[#F8F5EC] md:h-[68svh] md:min-h-[420px]"
        top={top}
        bottom={bottom}
        angle={Number(v.angle)}
        band={Number(v.band)}
        gap={Number(v.gap)}
        speed={Number(v.speed)}
        drift={Number(v.drift)}
        lean={Number(v.lean)}
        wheel={false}
      />
    </section>
  );
}
