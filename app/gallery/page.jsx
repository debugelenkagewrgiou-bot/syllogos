
"use client";

import WindowGrid from "@/components/ui/window-grid";

const photos = [
  {
    id: 1,
    src: "/images/gallery/1.jpg",
    alt: "Μέλη του συλλόγου σε εκδήλωση",
    title: "Ετήσιος χορός του συλλόγου",
  },
  {
    id: 2,
    src: "/images/gallery/2.jpg",
    alt: "Μουσική και κρητική παράδοση",
    title: "Μουσική βραδιά",
  },
  {
    id: 3,
    src: "/images/gallery/3.jpg",
    alt: "Κρητικό πανηγύρι",
    title: "Κρητικό πανηγύρι",
  },
  {
    id: 4,
    src: "/images/gallery/4.jpg",
    alt: "Παιδικό χορευτικό",
    title: "Τα παιδιά του συλλόγου",
  },
  {
    id: 5,
    src: "/images/gallery/5.jpg",
    alt: "Εκδήλωση του συλλόγου",
    title: "Γιορτή του Ψηλορείτη",
  },
  {
    id: 6,
    src: "/images/gallery/6.jpg",
    alt: "Παραδοσιακό κρητικό τραπέζι",
    title: "Κρητική φιλοξενία",
  },
  {
    id: 7,
    src: "/images/gallery/7.jpg",
    alt: "Παρουσία του συλλόγου σε παρέλαση",
    title: "Παρέλαση",
  },
  {
    id: 8,
    src: "/images/gallery/8.jpg",
    alt: "Μουσικό σύνολο",
    title: "Μουσική παράδοση",
  },
  {
    id: 9,
    src: "/psiloreitis/events/event-09.webp",
    alt: "Μέλη και φίλοι του συλλόγου",
    title: "Όλοι μαζί",
  },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EC] px-[3vw] pb-32 text-[#17191B]">
      {/* HEADER */}
      <header className="relative flex min-h-[48svh] flex-col justify-end overflow-hidden px-[1vw] pb-12 pt-32">
        <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full border border-[#C7A15A]/30" />

        <div className="pointer-events-none absolute right-10 top-24 h-56 w-56 rounded-full bg-[#9E2638]/5 blur-3xl" />

        <div className="relative z-10">
          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#9E2638]">
            Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»
          </p>

          <h1 className="max-w-5xl text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.95] tracking-[-0.055em] text-[#123C56]">
            Οι στιγμές μας.
            <span className="block text-[#9E2638]">
              Η ιστορία μας.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-[#555B60]">
            Φωτογραφίες από τις εκδηλώσεις, τις συναντήσεις και τις
            δράσεις της Ένωσής μας. Στιγμές παράδοσης, χορού και
            συλλογικής δημιουργίας.
          </p>
        </div>
      </header>

      {/* GALLERY INFO */}
      <div className="mb-12 flex items-center justify-between border-y border-[#123C56]/20 py-5">
        <span className="text-sm font-medium tracking-wide text-[#123C56]">
          Φωτογραφικό αρχείο
        </span>

        <span className="text-xs text-[#9E2638]">
          {photos.length} φωτογραφίες
        </span>
      </div>

      {/* PHOTOS */}
      <WindowGrid
        items={photos}
        start={0.26}
        duration={1.4}
      />

      {/* FOOTER */}
      <footer className="mt-32 border-t border-[#123C56]/20 pt-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <p className="text-sm text-[#555B60]">
            Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»
          </p>

          <p className="text-xs uppercase tracking-[0.18em] text-[#9E2638]">
            Από το 1949
          </p>
        </div>

        <div className="mt-6 h-1 w-20 rounded-full bg-[#C7A15A]" />
      </footer>
    </main>
  );
}
