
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
    <main
      className="min-h-screen bg-[#F8F5EC] text-[#17191B]"
      style={{ fontFamily: '"Manrope", sans-serif' }}
    >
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
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C7A15A]">
            Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»
          </p>

          <h1 className="max-w-[12ch] text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] font-extrabold tracking-[-0.065em]">
            Μια ιστορία.
            <br />
            Μια παράδοση.
            <br />
            Μια οικογένεια.
          </h1>

          <p className="mt-6 max-w-md text-base font-medium leading-8 text-white/80">
            Από το 1949 κρατάμε ζωντανή την κρητική παράδοση
            στην Κόρινθο, με αγάπη για τον χορό, τη μουσική
            και τον πολιτισμό μας.
          </p>

          <a
            href="#istoria"
            className="mt-8 inline-flex w-fit items-center gap-4 border-b border-[#C7A15A]/70 pb-2 text-sm font-bold transition-colors hover:border-[#C7A15A]"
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
            <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.25em] text-[#9E2638]">
              Η ταυτότητά μας
            </p>

            <h2 className="max-w-xl text-[clamp(2.7rem,5vw,5rem)] leading-[0.98] font-extrabold tracking-[-0.065em] text-[#123C56]">
              Οι ρίζες μας είναι η δύναμή μας.
            </h2>
          </div>

          <p className="max-w-md text-base font-medium leading-8 text-[#555B60] md:justify-self-end">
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
              <span className="text-sm font-extrabold text-[#9E2638]">
                {item.number}
              </span>

              <h3 className="text-[clamp(1.7rem,3vw,2.7rem)] font-extrabold tracking-[-0.055em] text-[#123C56]">
                {item.title}
              </h3>

              <div>
                <p className="max-w-md text-sm font-medium leading-8 text-[#555B60]">
                  {item.description}
                </p>

                <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.15em] text-[#9E2638]">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>


<section
  id="istoria"
  className="px-[6vw] py-28 md:py-36"
>
  {/* Εισαγωγή */}
  <div className="mb-20 grid gap-8 md:grid-cols-2 md:items-end">
    <div>
      <p className="mb-6 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#9E2638]">
        <span className="h-px w-8 bg-[#C7A15A]" />
        Η ταυτότητά μας
      </p>

      <h2 className="max-w-xl text-[clamp(2.7rem,5vw,5rem)] leading-[0.98] font-extrabold tracking-[-0.065em] text-[#123C56]">
        Οι ρίζες μας είναι η δύναμή μας.
      </h2>
    </div>

    <p className="max-w-md text-base font-medium leading-8 text-[#555B60] md:justify-self-end">
      Ο «Ψηλορείτης» είναι κάτι περισσότερο από ένας
      πολιτιστικός σύλλογος. Είναι ένας χώρος συνάντησης,
      συμμετοχής και σύνδεσης με τις ρίζες μας.
      Ένας τρόπος να κρατάμε την παράδοση ζωντανή
      και να τη μοιραζόμαστε με όλους.
    </p>
  </div>

  {/* Οι αξίες μας */}
  <div className="grid gap-5 md:grid-cols-3">
    {values.map((item, index) => (
      <article
        key={item.title}
        className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[4px] border border-[#123C56]/15 bg-white/40 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#C7A15A]/70 hover:bg-white/80 md:p-8"
      >
        <div>
          <div className="mb-10 flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9E2638]">
              {["Η διαδρομή μας", "Ο σκοπός μας", "Οι άνθρωποί μας"][index]}
            </span>

            <span className="h-2 w-2 rounded-full bg-[#C7A15A] transition-transform duration-500 group-hover:scale-[1.8]" />
          </div>

          <h3 className="mb-5 text-[clamp(1.8rem,2.5vw,2.5rem)] font-extrabold tracking-[-0.055em] text-[#123C56]">
            {item.title}
          </h3>

          <p className="text-sm font-medium leading-8 text-[#555B60]">
            {item.description}
          </p>
        </div>

        <div className="mt-10 flex items-center gap-3 border-t border-[#123C56]/15 pt-5">
          <span className="h-1 w-7 bg-[#C7A15A] transition-all duration-500 group-hover:w-12" />
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#9E2638]">
            {item.detail}
          </p>
        </div>

        <span className="pointer-events-none absolute -bottom-12 -right-4 text-[150px] font-extrabold leading-none tracking-[-0.1em] text-[#123C56]/[0.025]">
          {["Ρ", "Π", "Μ"][index]}
        </span>
      </article>
    ))}
  </div>
</section>

{/* Κλείσιμο */}
<section className="relative overflow-hidden  px-[6vw] py-28 text-[#123C56] md:py-40">
  <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#F8F5EC]/10" />
  <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#F8F5EC]/10" />

  <div className="relative z-10 max-w-5xl">
    <p className="mb-8 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#123C56]">
      <span className="h-px w-8 bg-[#C7A15A]" />
      Η παράδοση μας ενώνει
    </p>

    <h2 className="max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] font-extrabold tracking-[-0.065em]">
      Δεν χρειάζεται να είσαι από την Κρήτη για να νιώσεις κομμάτι της παρέας μας.
    </h2>

    <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
      <p className="max-w-xl text-base font-medium leading-8 text-[#123C56]">
        Η αγάπη για τον πολιτισμό δεν έχει σύνορα.
        Στον σύλλογό μας όλοι είναι ευπρόσδεκτοι να
        γνωρίσουν την κρητική παράδοση, να συμμετέχουν
        στις δράσεις μας και να γίνουν μέρος της κοινότητάς μας.
      </p>

      <a
        href="/epikoinonia"
        className="group inline-flex min-h-14 w-fit items-center gap-8 border-b border-[#C7A15A] pb-3 text-sm font-extrabold text-[#F8F5EC] transition-colors hover:text-[#C7A15A]"
      >
        Γίνε μέλος
        <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
          →
        </span>
      </a>
    </div>
  </div>
</section>

    </main>
  );
}
