"use client";

import { CounterStrips } from "@/components/ui/counter-strips";

/* Ύψος του navigation σε px. Ρύθμισέ το αν χρειάζεται. */
const NAV = 84;

const settings = {
  angle: 9,
  band: 14,
  gap: 0,
  speed: 0.7,
  drift: 24,
  lean: 8,
};

// Φωτογραφίες από τον φάκελο public/images/events/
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

  return (
    <section
      id="drasis"
      lang="el"
      className="w-full overflow-hidden bg-[#F8F5EC] pb-12 md:pb-16"
      style={{
        /* Όταν πατάς σύνδεσμο προς το #drasis, ο τίτλος μένει κάτω από το navigation */
        scrollMarginTop: NAV,
        /* Και όταν η ενότητα είναι στην κορυφή της σελίδας */
        paddingTop: NAV + 24,
      }}
    >
      <div className="mx-auto mb-8 max-w-6xl px-5 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-[#9E2638]">
          Οι στιγμές μας
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-[#123C56] md:text-5xl">
          Από τις εκδηλώσεις μας
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#17191B]/70 md:text-base">
          Χορός, μουσική, παράδοση και όμορφες στιγμές
          από τη δράση της Ένωσής μας.
        </p>
      </div>

      <CounterStrips
        className="h-[68svh] min-h-[420px] w-full bg-[#F8F5EC]"
        top={top}
        bottom={bottom}
        angle={Number(v.angle)}
        band={Number(v.band)}
        gap={Number(v.gap)}
        speed={Number(v.speed)}
        drift={Number(v.drift)}
        lean={Number(v.lean)}
      />
    </section>
  );
}