
"use client"

import React, { useEffect, useRef } from "react"
import ClothWorksGallery from "@/components/ui/cloth-works-gallery"

const departments = [
  {
    src: "/images/tmimata/1.jpg",
    title: "Χοροί Ενηλίκων",
    description:
      "Γνώρισε την κρητική παράδοση μέσα από τον χορό. Τμήματα για αρχάριους, μεσαίους και προχωρημένους.",
    tags: ["Αρχάριοι", "Μεσαίο", "Προχωρημένοι"],
  },
  {
    src: "/images/tmimata/2.jpg",
    title: "Γυναικείος Σόλο Χορός",
    description:
      "Ένα ξεχωριστό τμήμα αφιερωμένο στον γυναικείο ατομικό χορό, με μαθήματα για διαφορετικά επίπεδα.",
    tags: ["Αρχάριο", "Μεσαίο", "Προχωρημένο"],
  },
  {
    src: "/images/tmimata/3.jpg",
    title: "Παιδικό Τμήμα",
    description:
      "Τα παιδιά έρχονται σε επαφή με την κρητική παράδοση, μαθαίνουν τα βήματα και γνωρίζουν τη χαρά της ομάδας.",
    tags: ["Παιδιά", "Αρχάριοι", "Προχωρημένοι"],
  },
]

const schedule = [
  {
    day: "Δευτέρα",
    classes: [
      { time: "20:00 – 21:00", name: "Ενηλίκων", level: "Μεσαίο" },
      { time: "21:00 – 22:00", name: "Ενηλίκων", level: "Προχωρημένο" },
    ],
  },
  {
    day: "Τρίτη",
    classes: [
      { time: "21:00 – 22:00", name: "Ενηλίκων", level: "Προχωρημένο" },
    ],
  },
  {
    day: "Τετάρτη",
    classes: [
      { time: "19:00 – 20:00", name: "Ενηλίκων", level: "Αρχάριο" },
      {
        time: "20:00 – 21:00",
        name: "Γυναικείου ατομικού",
        level: "Αρχάριο",
      },
      {
        time: "21:00 – 22:00",
        name: "Γυναικείου ατομικού",
        level: "Προχωρημένο",
      },
    ],
  },
  {
    day: "Πέμπτη",
    classes: [
      { time: "21:00 – 22:00", name: "Ενηλίκων", level: "Μεσαίο" },
    ],
  },
  {
    day: "Παρασκευή",
    classes: [
      {
        time: "20:00 – 21:00",
        name: "Γυναικείου ατομικού",
        level: "Μεσαίο",
      },
      {
        time: "21:00 – 22:00",
        name: "Γυναικείου ατομικού",
        level: "Προχωρημένο",
      },
    ],
  },
  {
    day: "Σάββατο",
    classes: [
      { time: "17:00 – 18:00", name: "Παιδικό", level: "Αρχάριο" },
      { time: "18:00 – 19:00", name: "Παιδικό", level: "Προχωρημένο" },
    ],
  },
]

const teachers = [
  {
    name: "Νίκος Δασκαλάκης",
    role: "Δάσκαλος",
  },
  {
    name: "Παναγιώτα Κουρεμένου",
    role: "Δασκάλα",
  },
  {
    name: "Παναγιώτης Χουμάς",
    role: "Δάσκαλος",
  },
]

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("tm-visible")
          observer.unobserve(element)
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`tm-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`tm-heading ${centered ? "tm-centered" : ""}`}>
      {eyebrow && <span className="tm-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default function TmimataPage() {
  return (
    <main className="tm-page">
      <style jsx global>{`
        .tm-page {
          --tm-blue: #123c56;
          --tm-cream: #f8f5ec;
          --tm-red: #9e2638;
          --tm-black: #17191b;
          --tm-gold: #c7a15a;
          background: var(--tm-cream);
          color: var(--tm-black);
          overflow: hidden;
        }

        .tm-page * {
          box-sizing: border-box;
        }

        .tm-hero {
          position: relative;
          min-height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 100px 24px 80px;
          background: var(--tm-blue);
          color: var(--tm-cream);
          text-align: center;
          overflow: hidden;
        }

        .tm-hero::before,
        .tm-hero::after {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(248, 245, 236, 0.13);
          border-radius: 50%;
          pointer-events: none;
        }

        .tm-hero::before {
          top: -260px;
          left: -100px;
        }

        .tm-hero::after {
          bottom: -300px;
          right: -100px;
        }

        .tm-hero-content {
          position: relative;
          z-index: 1;
          max-width: 900px;
        }

        .tm-hero-label {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
          color: var(--tm-gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .tm-hero-label::before,
        .tm-hero-label::after {
          content: "";
          width: 30px;
          height: 1px;
          background: var(--tm-gold);
        }

        .tm-hero h1 {
          margin: 0;
          font-size: clamp(42px, 7vw, 88px);
          line-height: 1.04;
          font-weight: 800;
          letter-spacing: -0.055em;
        }

        .tm-hero h1 span {
          display: block;
          color: var(--tm-gold);
        }

        .tm-hero p {
          max-width: 580px;
          margin: 28px auto 0;
          color: rgba(248, 245, 236, 0.76);
          font-size: 16px;
          line-height: 1.9;
        }

        .tm-intro {
          padding: 110px 24px;
        }

        .tm-container {
          width: min(1120px, 100%);
          margin: 0 auto;
        }

        .tm-intro-grid {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 80px;
          align-items: start;
        }

        .tm-side-label {
          color: var(--tm-red);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .tm-intro h2 {
          max-width: 420px;
          margin: 18px 0 0;
          color: var(--tm-blue);
          font-size: clamp(32px, 4vw, 52px);
          line-height: 1.12;
          letter-spacing: -0.045em;
        }

        .tm-intro-copy p {
          margin: 0 0 20px;
          color: rgba(23, 25, 27, 0.76);
          font-size: 16px;
          line-height: 1.95;
        }

        .tm-intro-copy p:last-child {
          margin-bottom: 0;
        }

        .tm-gallery-section {
          background: var(--tm-blue);
          padding: 90px 0 0;
          color: var(--tm-cream);
        }

        .tm-gallery-heading {
          padding: 0 24px;
          text-align: center;
          margin-bottom: 35px;
        }

        .tm-gallery-heading span {
          color: var(--tm-gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .tm-gallery-heading h2 {
          margin: 15px 0 0;
          font-size: clamp(34px, 5vw, 58px);
          letter-spacing: -0.045em;
        }

        .tm-gallery-heading p {
          max-width: 600px;
          margin: 16px auto 0;
          color: rgba(248, 245, 236, 0.72);
          font-size: 15px;
          line-height: 1.8;
        }

        .tm-gallery-wrap {
          width: 100%;
        }

        .tm-schedule {
          padding: 110px 24px;
        }

        .tm-heading {
          max-width: 680px;
          margin-bottom: 52px;
        }

        .tm-heading.tm-centered {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .tm-eyebrow {
          display: inline-block;
          color: var(--tm-red);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .tm-heading h2 {
          margin: 16px 0;
          color: var(--tm-blue);
          font-size: clamp(34px, 5vw, 58px);
          line-height: 1.1;
          letter-spacing: -0.05em;
        }

        .tm-heading p {
          margin: 0;
          color: rgba(23, 25, 27, 0.68);
          font-size: 15px;
          line-height: 1.8;
        }

        .tm-schedule-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .tm-day {
          padding: 28px;
          border: 1px solid rgba(18, 60, 86, 0.12);
          background: rgba(255, 255, 255, 0.46);
          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            background 0.35s ease;
        }

        .tm-day:hover {
          transform: translateY(-4px);
          border-color: var(--tm-gold);
          background: #fffdf7;
        }

        .tm-day h3 {
          margin: 0 0 22px;
          color: var(--tm-blue);
          font-size: 22px;
          letter-spacing: -0.03em;
        }

        .tm-class {
          display: grid;
          grid-template-columns: 125px 1fr;
          gap: 14px;
          padding: 15px 0;
          border-top: 1px solid rgba(18, 60, 86, 0.12);
        }

        .tm-class-time {
          color: var(--tm-red);
          font-size: 13px;
          font-weight: 800;
          white-space: nowrap;
        }

        .tm-class-name {
          color: var(--tm-black);
          font-size: 14px;
          font-weight: 700;
        }

        .tm-class-level {
          display: block;
          margin-top: 5px;
          color: rgba(23, 25, 27, 0.58);
          font-size: 12px;
          font-weight: 500;
        }

        .tm-invitation {
          position: relative;
          padding: 105px 24px;
          background: var(--tm-blue);
          color: var(--tm-cream);
          text-align: center;
          overflow: hidden;
        }

        .tm-invitation::before {
          content: "";
          position: absolute;
          width: 500px;
          height: 500px;
          top: -350px;
          left: 50%;
          transform: translateX(-50%);
          border: 1px solid rgba(248, 245, 236, 0.14);
          border-radius: 50%;
        }

        .tm-invitation-content {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 0 auto;
        }

        .tm-invitation .tm-eyebrow {
          color: var(--tm-gold);
        }

        .tm-invitation h2 {
          margin: 18px 0;
          font-size: clamp(34px, 5vw, 58px);
          line-height: 1.1;
          letter-spacing: -0.05em;
        }

        .tm-invitation p {
          max-width: 600px;
          margin: 0 auto;
          color: rgba(248, 245, 236, 0.75);
          font-size: 15px;
          line-height: 1.9;
        }

        .tm-teachers {
          padding: 110px 24px;
        }

        .tm-teacher-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .tm-teacher {
          position: relative;
          min-height: 210px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          background: var(--tm-blue);
          color: var(--tm-cream);
          overflow: hidden;
          transition: transform 0.35s ease;
        }

        .tm-teacher:hover {
          transform: translateY(-6px);
        }

        .tm-teacher::before {
          content: "";
          position: absolute;
          width: 170px;
          height: 170px;
          top: -100px;
          right: -50px;
          border: 1px solid rgba(248, 245, 236, 0.22);
          border-radius: 50%;
          transition: transform 0.5s ease;
        }

        .tm-teacher:hover::before {
          transform: scale(1.3);
        }

        .tm-teacher-role {
          position: relative;
          z-index: 1;
          margin-bottom: 12px;
          color: var(--tm-gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .tm-teacher h3 {
          position: relative;
          z-index: 1;
          margin: 0;
          font-size: clamp(20px, 2.2vw, 26px);
          letter-spacing: -0.035em;
        }

        .tm-contact {
          padding: 90px 24px;
          background: #eee9dc;
          text-align: center;
        }

        .tm-contact h2 {
          margin: 15px 0;
          color: var(--tm-blue);
          font-size: clamp(32px, 5vw, 54px);
          letter-spacing: -0.05em;
        }

        .tm-contact p {
          max-width: 580px;
          margin: 0 auto 28px;
          color: rgba(23, 25, 27, 0.7);
          font-size: 15px;
          line-height: 1.8;
        }

        .tm-contact-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          padding: 0 28px;
          background: var(--tm-red);
          color: white;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.04em;
          transition:
            background 0.25s ease,
            transform 0.25s ease;
        }

        .tm-contact-button:hover {
          background: var(--tm-blue);
          transform: translateY(-3px);
        }

        .tm-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.8s ease,
            transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .tm-reveal.tm-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 760px) {
          .tm-hero {
            min-height: 420px;
            padding: 100px 20px 70px;
          }

          .tm-intro {
            padding: 75px 22px;
          }

          .tm-intro-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .tm-gallery-section {
            padding-top: 70px;
          }

          .tm-schedule {
            padding: 75px 22px;
          }

          .tm-schedule-list {
            grid-template-columns: 1fr;
          }

          .tm-teachers {
            padding: 75px 22px;
          }

          .tm-teacher-grid {
            grid-template-columns: 1fr;
          }

          .tm-teacher {
            min-height: 170px;
          }

          .tm-class {
            grid-template-columns: 115px 1fr;
            gap: 10px;
          }

          .tm-day {
            padding: 23px;
          }
        }

        @media (max-width: 380px) {
          .tm-class {
            grid-template-columns: 1fr;
            gap: 6px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tm-reveal,
          .tm-day,
          .tm-teacher,
          .tm-contact-button {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="tm-hero">
        <div className="tm-hero-content">
          <div className="tm-hero-label">
            Τα τμήματά μας
          </div>

          <h1>
            Η παράδοση μαθαίνεται.
            <span>Χορεύεται.</span>
          </h1>

          <p>
            Κάθε βήμα είναι μια ιστορία. Κάθε χορός ένας τρόπος
            να κρατάμε ζωντανή την κρητική μας ταυτότητα.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="tm-intro">
        <div className="tm-container tm-intro-grid">
          <Reveal>
            <span className="tm-side-label">
              Η φιλοσοφία μας
            </span>

            <h2>
              Παράδοση που περνά από γενιά σε γενιά.
            </h2>
          </Reveal>

          <Reveal className="tm-intro-copy" delay={120}>
            <p>
              Στην Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»,
              ο χορός είναι κάτι περισσότερο από μια δραστηριότητα.
              Είναι ένας τρόπος να γνωρίσουμε τις ρίζες μας,
              να συναντηθούμε και να μοιραστούμε την αγάπη μας
              για την Κρήτη.
            </p>

            <p>
              Τα τμήματά μας απευθύνονται σε παιδιά και ενήλικες,
              σε αρχάριους αλλά και σε όσους έχουν ήδη εμπειρία.
              Με σεβασμό στην παράδοση και διάθεση για μάθηση,
              κάθε μέλος βρίσκει τη θέση του στην ομάδα.
            </p>

            <p>
              Η συμμετοχή είναι ανοιχτή σε όλους, ανεξάρτητα
              από την καταγωγή τους. Αυτό που μας ενώνει είναι
              η αγάπη για τον χορό, τη μουσική και τον πολιτισμό.
            </p>
          </Reveal>
        </div>
      </section>

      {/* DEPARTMENTS GALLERY */}

      <section className="tm-gallery-section">
        <div className="tm-gallery-heading">
          <span>Βρες το τμήμα σου</span>

          <h2>Τα τμήματά μας</h2>

          <p>
            Ανακάλυψε τις δραστηριότητές μας και βρες το
            τμήμα που σου ταιριάζει.
          </p>
        </div>

        <div className="tm-gallery-wrap">
          <ClothWorksGallery
            works={departments}
            links={[]}
            cta={null}
            autoPlay
          />
        </div>
      </section>

      {/* WEEKLY SCHEDULE */}

      <section className="tm-schedule">
        <div className="tm-container">
          <Reveal>
            <SectionHeading
              eyebrow="Εβδομαδιαίο πρόγραμμα"
              title="Οι ώρες των μαθημάτων"
              description="Δες το εβδομαδιαίο πρόγραμμα των χορευτικών μας τμημάτων."
            />
          </Reveal>

          <div className="tm-schedule-list">
            {schedule.map((day, i) => (
              <Reveal key={day.day} delay={i * 70}>
                <article className="tm-day">
                  <h3>{day.day}</h3>

                  {day.classes.map((item, index) => (
                    <div
                      className="tm-class"
                      key={`${day.day}-${index}`}
                    >
                      <span className="tm-class-time">
                        {item.time}
                      </span>

                      <div>
                        <span className="tm-class-name">
                          {item.name}
                        </span>

                        <span className="tm-class-level">
                          {item.level}
                        </span>
                      </div>
                    </div>
                  ))}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INVITATION */}

      <section className="tm-invitation">
        <Reveal className="tm-invitation-content">
          <span className="tm-eyebrow">
            Μια θέση για όλους
          </span>

          <h2>
            Δεν χρειάζεται να είσαι Κρητικός για να αγαπήσεις
            την Κρήτη.
          </h2>

          <p>
            Τα μαθήματά μας είναι ανοιχτά σε όλους όσοι θέλουν
            να γνωρίσουν την κρητική παράδοση. Είτε κάνεις
            τα πρώτα σου βήματα είτε χορεύεις ήδη, θα βρεις
            μια παρέα που μοιράζεται την ίδια αγάπη.
          </p>
        </Reveal>
      </section>

      {/* TEACHERS */}

      <section className="tm-teachers">
        <div className="tm-container">
          <Reveal>
            <SectionHeading
              eyebrow="Οι άνθρωποί μας"
              title="Οι δάσκαλοί μας"
              description="Με γνώση, εμπειρία και αγάπη για την παράδοση, οι δάσκαλοί μας μεταδίδουν τα βήματα και το πνεύμα του κρητικού χορού."
              centered
            />
          </Reveal>

          <div className="tm-teacher-grid">
            {teachers.map((teacher, i) => (
              <Reveal key={teacher.name} delay={i * 100}>
                <article className="tm-teacher">
                  <span className="tm-teacher-role">
                    {teacher.role}
                  </span>

                  <h3>{teacher.name}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section className="tm-contact">
        <Reveal>
          <span className="tm-eyebrow">
            Έλα στην παρέα μας
          </span>

          <h2>Το επόμενο βήμα ξεκινά εδώ.</h2>

          <p>
            Επικοινώνησε μαζί μας για πληροφορίες σχετικά
            με τα τμήματα, το πρόγραμμα και τη συμμετοχή σου
            στις δραστηριότητες του συλλόγου.
          </p>

          <a
            href="/epikoinonia"
            className="tm-contact-button"
          >
            ΕΠΙΚΟΙΝΩΝΗΣΕ ΜΑΖΙ ΜΑΣ
          </a>
        </Reveal>
      </section>
    </main>
  )
}
