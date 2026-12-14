
"use client";

const schedule = [
  {
    day: "Δευτέρα",
    short: "ΔΕ",
    classes: [
      { time: "20:00–21:00", group: "Ενηλίκων", level: "Μεσαίο" },
      { time: "21:00–22:00", group: "Ενηλίκων", level: "Προχωρημένο" },
    ],
  },
  {
    day: "Τρίτη",
    short: "ΤΡ",
    classes: [
      { time: "21:00–22:00", group: "Ενηλίκων", level: "Προχωρημένο" },
    ],
  },
  {
    day: "Τετάρτη",
    short: "ΤΕ",
    classes: [
      { time: "19:00–20:00", group: "Ενηλίκων", level: "Αρχάριο" },
      { time: "20:00–21:00", group: "Γυναικείου ατομικού", level: "Αρχάριο" },
      { time: "21:00–22:00", group: "Γυναικείου ατομικού", level: "Προχωρημένο" },
    ],
  },
  {
    day: "Πέμπτη",
    short: "ΠΕ",
    classes: [
      { time: "21:00–22:00", group: "Ενηλίκων", level: "Μεσαίο" },
    ],
  },
  {
    day: "Παρασκευή",
    short: "ΠΑ",
    classes: [
      { time: "20:00–21:00", group: "Γυναικείου ατομικού", level: "Μεσαίο" },
      { time: "21:00–22:00", group: "Γυναικείου ατομικού", level: "Προχωρημένο" },
    ],
  },
  {
    day: "Σάββατο",
    short: "ΣΑ",
    classes: [
      { time: "17:00–18:00", group: "Παιδικό", level: "Αρχάριο" },
      { time: "18:00–19:00", group: "Παιδικό", level: "Προχωρημένο" },
    ],
  },
];

const teachers = [
  { name: "Νίκος Δασκαλάκης", role: "Δάσκαλος" },
  { name: "Παναγιώτα Κουρεμένου", role: "Δασκάλα" },
  { name: "Παναγιώτης Χουμάς", role: "Δάσκαλος" },
];

export default function TmimataPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F5EC] text-[#17191B]">
      <style jsx global>{`
        @keyframes riseIn {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatSoft {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes pulseRing {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(158, 38, 56, 0.18);
          }
          50% {
            box-shadow: 0 0 0 12px rgba(158, 38, 56, 0);
          }
        }

        .rise-in {
          animation: riseIn 0.8s ease both;
        }

        .schedule-card {
          animation: riseIn 0.75s ease both;
          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .schedule-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 22px 45px rgba(18, 60, 86, 0.12);
          border-color: rgba(158, 38, 56, 0.45);
        }

        .time-row {
          transition: background 0.25s ease, padding 0.25s ease;
        }

        .time-row:hover {
          background: rgba(199, 161, 90, 0.12);
          padding-left: 12px;
          padding-right: 12px;
        }

        .floating-decoration {
          animation: floatSoft 6s ease-in-out infinite;
        }

        .start-pulse {
          animation: pulseRing 2.8s ease-in-out infinite;
        }

        .teacher-card {
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .teacher-card:hover {
          transform: translateY(-6px);
          background: #ffffff;
        }

        @media (prefers-reduced-motion: reduce) {
          .rise-in,
          .schedule-card,
          .floating-decoration,
          .start-pulse {
            animation: none !important;
          }

          .schedule-card,
          .time-row,
          .teacher-card {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-[#F8F5EC] px-[6vw] py-28">
        <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full border border-[#C7A15A]/30" />

        <div className="pointer-events-none absolute -right-10 top-20 h-72 w-72 rounded-full bg-[#9E2638]/5 blur-3xl" />

        <div className="relative z-10 max-w-5xl rise-in">
          <p className="mb-7 text-xs uppercase tracking-[0.25em] text-[#9E2638]">
            Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»
          </p>

          <h1 className="max-w-4xl text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.91] tracking-[-0.055em] text-[#123C56]">
            Τα τμήματά
            <br />
            μας.
            <span className="text-[#9E2638]"> Μαζί.</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#555B60] md:text-lg">
            Για μικρούς και μεγάλους, αρχάριους και προχωρημένους.
            Γνωρίζουμε την παράδοση, μαθαίνουμε, χορεύουμε
            και γινόμαστε μια μεγάλη παρέα.
          </p>

          <a
            href="#programma"
            className="mt-9 inline-flex items-center gap-5 border-b border-[#9E2638] pb-3 text-sm text-[#123C56] transition-all hover:gap-8"
          >
            Δες το πρόγραμμα
            <span className="text-[#9E2638]">↓</span>
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="relative px-[6vw] py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <div className="rise-in">
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#9E2638]">
              Πρόγραμμα μαθημάτων 2026–2027
            </p>

            <h2 className="max-w-xl text-[clamp(2.7rem,5.5vw,5.2rem)] font-medium leading-[0.96] tracking-[-0.05em] text-[#123C56]">
              Κάθε βήμα,
              <br />
              μια νέα εμπειρία.
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-[#555B60] md:justify-self-end">
            Τα τμήματά μας είναι σχεδιασμένα για διαφορετικές ηλικίες
            και επίπεδα εμπειρίας. Είτε κάνεις τα πρώτα σου βήματα
            είτε έχεις ήδη εμπειρία, υπάρχει μια θέση για σένα
            στην παρέα μας.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          {[
            "Παιδικό",
            "Ενηλίκων",
            "Γυναικείο",
            "Αρχάριο",
            "Μεσαίο",
            "Προχωρημένο",
          ].map((tag, index) => (
            <span
              key={tag}
              className="rounded-full border border-[#123C56]/20 px-5 py-2.5 text-xs tracking-wide text-[#123C56] transition-all duration-300 hover:border-[#9E2638] hover:bg-[#9E2638] hover:text-white"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* SCHEDULE */}
      <section
        id="programma"
        className="relative bg-[#E8EDF0] px-[6vw] py-24 md:py-32"
      >
        <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full border border-[#123C56]/10" />

        <div className="relative z-10 mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#9E2638]">
              Βρες το τμήμα σου
            </p>

            <h2 className="text-[clamp(2.7rem,5vw,5rem)] font-medium leading-none tracking-[-0.05em] text-[#123C56]">
              Εβδομαδιαίο πρόγραμμα
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#555B60]">
            Έξι ημέρες γεμάτες χορό, μουσική και παράδοση.
            Διάλεξε την ημέρα και το επίπεδο που σου ταιριάζει.
          </p>
        </div>

        <div className="relative z-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {schedule.map((day, index) => (
            <article
              key={day.day}
              className="schedule-card rounded-2xl border border-[#123C56]/10 bg-[#F8F5EC] p-6 md:p-7"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#9E2638]">
                    Πρόγραμμα μαθημάτων
                  </p>

                  <h3 className="text-2xl font-semibold tracking-tight text-[#123C56]">
                    {day.day}
                  </h3>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#123C56] text-xs font-semibold tracking-wider text-[#F8F5EC]">
                  {day.short}
                </span>
              </div>

              <div className="space-y-2">
                {day.classes.map((lesson) => (
                  <div
                    key={`${day.day}-${lesson.time}`}
                    className="time-row rounded-xl border border-[#123C56]/10 px-3 py-4"
                  >
                    <p className="mb-2 text-sm font-bold tabular-nums text-[#9E2638]">
                      {lesson.time}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#17191B]">
                        {lesson.group}
                      </span>

                      <span className="rounded-full bg-[#123C56]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#123C56]">
                        {lesson.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-[#777F84]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C7A15A]" />
                {day.classes.length}{" "}
                {day.classes.length === 1 ? "μάθημα" : "μαθήματα"}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* START DATE */}
      <section className="relative overflow-hidden bg-[#123C56] px-[6vw] py-24 text-[#F8F5EC] md:py-32">
        <div className="floating-decoration pointer-events-none absolute -right-10 -top-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[#9E2638]/20 blur-3xl" />

        <div className="relative z-10 grid gap-12 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#C7A15A]">
              Σεζόν 2026–2027
            </p>

            <h2 className="max-w-2xl text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[0.98] tracking-[-0.045em]">
              Η παράδοση συνεχίζεται.
              <br />
              Έλα μαζί μας!
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/70">
              Δεν χρειάζεται να είσαι από την Κρήτη.
              Αρκεί να αγαπάς τον χορό, τη μουσική και την
              παράδοση. Όλοι είναι ευπρόσδεκτοι!
            </p>
          </div>

          <div className="start-pulse flex min-w-[190px] flex-col items-center rounded-3xl border border-[#C7A15A]/40 bg-white/5 px-9 py-8 text-center backdrop-blur-sm">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C7A15A]">
              Έναρξη μαθημάτων
            </span>

            <span className="mt-3 text-5xl font-bold tracking-tight text-white">
              07/09
            </span>

            <span className="mt-2 text-xs text-white/60">
              Πρόγραμμα 2026–2027
            </span>
          </div>
        </div>
      </section>

      {/* TEACHERS */}
      <section className="px-[6vw] py-24 md:py-32">
        <div className="mb-14 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#9E2638]">
            Οι άνθρωποι πίσω από τα μαθήματα
          </p>

          <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.05em] text-[#123C56]">
            Οι δάσκαλοί μας
          </h2>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {teachers.map((teacher) => (
            <article
              key={teacher.name}
              className="teacher-card rounded-2xl border border-[#123C56]/10 bg-white/60 p-8 text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#123C56] text-xl font-semibold text-[#C7A15A]">
                {teacher.name.charAt(0)}
              </div>

              <h3 className="text-lg font-semibold text-[#123C56]">
                {teacher.name}
              </h3>

              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#9E2638]">
                {teacher.role}
              </p>

              <div className="mx-auto mt-6 h-px w-12 bg-[#C7A15A]" />
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-[6vw] pb-24 md:pb-32">
        <div className="relative overflow-hidden rounded-3xl bg-[#9E2638] px-8 py-16 text-center text-white md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/15" />

          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-white/70">
            Γίνε μέλος της παρέας μας
          </p>

          <h2 className="mx-auto max-w-3xl text-[clamp(2.3rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.045em]">
            Το επόμενο βήμα ξεκινά από εσένα.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/80">
            Επικοινώνησε μαζί μας για πληροφορίες σχετικά με
            τα τμήματα και τη συμμετοχή σου στις δραστηριότητές μας.
          </p>

          <a
            href="/epikoinonia"
            className="mt-9 inline-flex items-center gap-4 rounded-full bg-[#F8F5EC] px-7 py-4 text-sm font-semibold text-[#123C56] transition-all hover:-translate-y-1 hover:bg-[#C7A15A]"
          >
            Επικοινώνησε μαζί μας
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
