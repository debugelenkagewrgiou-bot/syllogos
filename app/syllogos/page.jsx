
"use client";

import IrisScroll from "@/components/ui/iris-scroll";

const photo = {
  src: "/images/syllogos/1.jpg",
  alt: "Μέλη της Ένωσης Κρητών Κορινθίας σε παραδοσιακό χορό",
};

const values = [
  {
    number: "01",
    title: "Η ιστορία μας",
    description:
      "Από το 1949, η Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης» αποτελεί έναν ζωντανό πυρήνα κρητικής παράδοσης και πολιτισμού στην Κόρινθο.",
    detail: "Από το 1949",
  },
  {
    number: "02",
    title: "Η αποστολή μας",
    description:
      "Σκοπός μας είναι να διατηρούμε και να μεταδίδουμε την κρητική παράδοση, την ιστορία, τη μουσική και τους παραδοσιακούς χορούς στις επόμενες γενιές.",
    detail: "Παράδοση · Πολιτισμός",
  },
  {
    number: "03",
    title: "Η κοινότητά μας",
    description:
      "Δημιουργούμε μια μεγάλη παρέα ανθρώπων που μοιράζονται την αγάπη τους για την Κρήτη, ανεξάρτητα από την καταγωγή τους.",
    detail: "Μαζί · Μια παρέα",
  },
];

export default function SyllogosPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EC] text-[#17191B]">
      <IrisScroll
        text="Η παράδοση περνά από γενιά σε γενιά."
        at={4}
        image={photo}
        length={2}
        ground="#123C56"
        ink="#F8F5EC"
        weight={500}
      >
        <div className="flex h-full flex-col justify-end bg-[linear-gradient(0deg,rgba(10,25,36,0.82),transparent_75%)] p-[6vw] pb-[9vh] text-[#F8F5EC]">
          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#C7A15A]">
            Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»
          </p>

          <h1 className="max-w-[12ch] text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] font-medium tracking-[-0.05em]">
            Μια ιστορία.
            <br />
            Μια παράδοση.
            <br />
            Μια οικογένεια.
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-white/80">
            Από το 1949 κρατάμε ζωντανή την κρητική παράδοση
            στην Κόρινθο, με αγάπη για τον χορό, τη μουσική
            και τον πολιτισμό μας.
          </p>

          <a
            href="#istoria"
            className="mt-8 inline-flex w-fit items-center gap-4 border-b border-[#C7A15A]/70 pb-2 text-sm transition-colors hover:border-[#C7A15A]"
          >
            Γνώρισε τον σύλλογό μας
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </IrisScroll>

      <section
        id="istoria"
        className="px-[6vw] py-28 md:py-36"
      >
        <div className="mb-20 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#9E2638]">
              Η ταυτότητά μας
            </p>

            <h2 className="max-w-xl text-[clamp(2.7rem,5vw,5rem)] leading-[0.98] font-medium tracking-[-0.045em] text-[#123C56]">
              Οι ρίζες μας είναι η δύναμή μας.
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#555B60] md:justify-self-end">
            Ο «Ψηλορείτης» είναι κάτι περισσότερο από ένας
            πολιτιστικός σύλλογος. Είναι ένας χώρος συνάντησης,
            συμμετοχής και σύνδεσης με τις ρίζες μας.
            Ένας τρόπος να κρατάμε την παράδοση ζωντανή
            και να τη μοιραζόμαστε με όλους.
          </p>
        </div>

        <div className="border-t border-[#123C56]/20">
          {values.map((item) => (
            <article
              key={item.number}
              className="grid gap-5 border-b border-[#123C56]/20 py-9 md:grid-cols-[80px_1fr_1fr] md:items-center md:gap-10"
            >
              <span className="text-sm text-[#9E2638]">
                {item.number}
              </span>

              <h3 className="text-[clamp(1.7rem,3vw,2.7rem)] font-medium tracking-[-0.04em] text-[#123C56]">
                {item.title}
              </h3>

              <div>
                <p className="max-w-md text-sm leading-7 text-[#555B60]">
                  {item.description}
                </p>

                <p className="mt-3 text-xs uppercase tracking-[0.15em] text-[#9E2638]">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#123C56] px-[6vw] py-24 text-[#F8F5EC] md:py-32">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#C7A15A]">
          Η παράδοση μας ενώνει
        </p>

        <h2 className="max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.045em]">
          Δεν χρειάζεται να είσαι από την Κρήτη για να νιώσεις κομμάτι της παρέας μας.
        </h2>

        <p className="mt-8 max-w-xl text-base leading-7 text-white/75">
          Η αγάπη για τον πολιτισμό δεν έχει σύνορα.
          Στον σύλλογό μας όλοι είναι ευπρόσδεκτοι να
          γνωρίσουν την κρητική παράδοση, να συμμετέχουν
          στις δράσεις μας και να γίνουν μέρος της κοινότητάς μας.
        </p>

        <a
          href="/epikoinonia"
          className="mt-10 inline-flex items-center gap-4 border-b border-[#C7A15A]/70 pb-2 text-sm transition-colors hover:border-[#C7A15A]"
        >
          Έλα στην παρέα μας
          <span aria-hidden="true">→</span>
        </a>
      </section>
    </main>
  );
}
