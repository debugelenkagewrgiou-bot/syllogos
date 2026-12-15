"use client";

import { CardDeal } from "@/components/ui/card-deal";

/* Ύψος του navigation σε px. Ρύθμισέ το αν χρειάζεται. */
const NAV = 84;

/* Παλέτα της Ένωσης Κρητών Κορινθίας «Ο Ψηλορείτης». */
const settings = {
  tint: "#123C56",
  tintInk: "#F8F5EC",
  curl: 100,
};

/* Γραμματοσειρά Inter με υποστήριξη ελληνικών.
   Το promise λύνεται όταν φορτώσει το stylesheet, ώστε το CardDeal
   να περιμένει τη γραμματοσειρά πριν εμφανιστεί. */
const fontsReady =
  typeof document !== "undefined"
    ? new Promise((resolve) => {
        if (document.getElementById("psil-inter")) return resolve();

        const style = document.createElement("style");
        style.textContent =
          ".psil-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }";
        document.head.appendChild(style);

        const link = document.createElement("link");
        link.id = "psil-inter";
        link.rel = "stylesheet";
        link.href =
          "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap&subset=greek";
        link.onload = link.onerror = () => resolve();
        document.head.appendChild(link);
      })
    : Promise.resolve();

/** Απαλή είσοδος περιεχομένου. Περιμένει μέχρι να είναι έτοιμο το CardDeal. */
function Rise({ children, delay = 0, className = "" }) {
  return (
    <div
      className={`rh-rise ${className}`}
      style={{
        animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
      }}
    >
      <style>{`
        @keyframes rh-rise {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
        }

        [data-ready="false"] .rh-rise {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          @keyframes rh-rise {
            from { opacity: 0; }
          }
        }
      `}</style>
      {children}
    </div>
  );
}

/* Οι πραγματικές δραστηριότητες της Ένωσης. */
const ITEMS = [
  {
    title: "Κρητικοί Χοροί",
    line: "Τμήματα για παιδιά και ενήλικες, αρχάριους και προχωρημένους.",
  },
  {
    title: "Χοροί Πόντου",
    line: "Χοροί Πόντου και γυναικείος ατομικός χορός.",
  },
  {
    title: "Μουσική",
    line: "Μαθήματα μουσικών οργάνων για όσους αγαπούν την κρητική μουσική.",
  },
  {
    title: "Εκδηλώσεις",
    line: "Ετήσιοι χοροί, μουσικές βραδιές, καζανέματα και Κρητικό Αντάμωμα.",
  },
];

const CARDS = ITEMS.map((c) => ({
  label: `${c.title}: ${c.line}`,
  content: (
    <div className="h-full w-full bg-[var(--deal-bg,#123C56)] text-[var(--deal-ink,#F8F5EC)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[8cqw] leading-none font-medium tracking-[-0.03em]">
          {c.title}
        </span>

        <span className="max-w-[75%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,rgba(248,245,236,0.72))]">
          {c.line}
        </span>
      </div>
    </div>
  ),
}));

function DemoContent(props = {}) {
  const v = { ...settings, ...props };

  return (
    <main
      id="tmimata"
      lang="el"
      className="psil-sans bg-[#F8F5EC] text-[#123C56]"
    >
      <CardDeal
        cards={CARDS}
        tint={v.tint}
        tintInk={v.tintInk}
        curl={Number(v.curl)}
        navOffset={NAV}
        waitFor={fontsReady}
      >
        {/* Υπόλευκο φόντο με διακριτικό μπλε και κόκκινο φως. */}
        <div className="absolute inset-0 bg-[#F8F5EC]" />

        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: "calc(0.06 + var(--form) * 0.42)",
            translate: "0 calc((1 - var(--form)) * 18svh)",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#F8F5EC_0%,#D9E3E8_20%,#8FAFBD_38%,#123C56_55%,#9E2638_72%,#123C56_88%,transparent_100%)]" />
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(248,245,236,0)_0%,rgba(248,245,236,0.18)_25%,rgba(248,245,236,0.55)_55%,rgba(248,245,236,0.9)_82%,#F8F5EC_100%)]"
          style={{
            opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)",
          }}
        />

        {/* Κεντρικός τίτλος. */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center"
          style={{ paddingTop: NAV }}
        >
          <Rise>
            <h2
              className="text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-balance text-[#123C56]"
              style={{
                opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
                translate:
                  "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
                filter:
                  "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
              }}
            >
              <span className="block">
                Η Κρήτη ζει μέσα από τις δράσεις μας.
              </span>

              <span className="block text-[#9E2638]/75">
                Χορός, μουσική και παράδοση στην Κόρινθο.
              </span>
            </h2>
          </Rise>
        </div>
      </CardDeal>

      {/* Τελικό μήνυμα και κουμπί προς τα τμήματα. */}
      <section
        id="epikoinonia"
        className="flex min-h-[50svh] flex-col items-center justify-center bg-[#F8F5EC] px-5 py-20 text-center text-[#123C56]"
      >
        <Rise>
          <p className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.09] font-medium tracking-[-0.025em]">
            Κρατάμε την παράδοση ζωντανή.
            {" "}
            <span className="text-[#9E2638]/75">
              Με χορό, μουσική και πολιτισμό.
            </span>
          </p>

          <a
            href="/tmimata#tmimata"
            className="mt-10 inline-flex items-center justify-center rounded-full border border-[#C7A15A] px-8 py-4 text-sm font-medium text-[#b44949] transition-all duration-300 hover:bg-[#37617a] hover:text-[#F8F5EC]"
          >
            Γνώρισε τα τμήματά μας
          </a>
        </Rise>
      </section>
    </main>
  );
}

/** Το demo στην παλέτα του site. */
export default function Demo(props = {}) {
  return (
    <div
      className="min-h-svh w-full bg-[#F8F5EC]"
      style={{ background: "#F8F5EC" }}
    >
      <DemoContent {...props} />
    </div>
  );
}