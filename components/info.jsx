
"use client";

import { CardDeal } from "@/components/ui/card-deal";

/* Παλέτα της Ένωσης Κρητών Κορινθίας «Ο Ψηλορείτης». */
const settings = {
  tint: "#7b203b",
  tintInk: "#ffffff",
  curl: 100,
};

/* Γραμματοσειρά Inter με υποστήριξη ελληνικών. */
if (
  typeof document !== "undefined" &&
  !document.getElementById("card-deal-fonts")
) {
  const style = document.createElement("style");
  style.id = "card-deal-fonts";
  style.textContent =
    "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap&subset=greek'); .psil-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }";
  document.head.appendChild(style);
}

/** Απαλή είσοδος περιεχομένου. */
function Rise({ children, delay = 0, className = "" }) {
  return (
    <div
      className={className}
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
    <div className="h-full w-full bg-[var(--deal-bg,#25162f)] text-[var(--deal-ink,#ffffff)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[8cqw] leading-none font-medium tracking-[-0.03em]">
          {c.title}
        </span>

        <span className="max-w-[75%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,rgba(255,255,255,0.68))]">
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
      className="psil-sans bg-white text-[#7b203b]"
    >
      <CardDeal
        cards={CARDS}
        tint={v.tint}
        tintInk={v.tintInk}
        curl={Number(v.curl)}
      >
        {/* Λευκό φόντο με διακριτικό μπορντό και μωβ φως. */}
        <div className="absolute inset-0 bg-white" />

        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: "calc(0.06 + var(--form) * 0.42)",
            translate: "0 calc((1 - var(--form)) * 18svh)",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#f3e8ec_0%,#d9b8c3_20%,#a86b80_38%,#7b203b_55%,#51405f_72%,#25162f_88%,transparent_100%)]" />
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.18)_25%,rgba(255,255,255,0.55)_55%,rgba(255,255,255,0.9)_82%,#fff_100%)]"
          style={{
            opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)",
          }}
        />

        {/* Κεντρικός τίτλος. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <Rise>
            <h2
              className="text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-balance text-[#7b203b]"
              style={{
                opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
                translate:
                  "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
                filter:
                  "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
              }}
            >
              <span className="block">
                Η παράδοσή μας, οι δραστηριότητές μας.
              </span>

              <span className="block text-[#25162f]/60">
                Γνώρισε τον κόσμο του Ψηλορείτη.
              </span>
            </h2>
          </Rise>
        </div>
      </CardDeal>

      <section
        id="epikoinonia"
        className="flex min-h-[50svh] items-center justify-center bg-white px-5 text-center text-[#7b203b]"
      >
        <p className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.09] font-medium tracking-[-0.025em]">
          Κρατάμε την παράδοση ζωντανή.
          {" "}
          <span className="text-[#25162f]/60">
            Με χορό, μουσική και πολιτισμό.
          </span>
        </p>
      </section>
    </main>
  );
}

/** Το demo στην παλέτα του site. */
export default function Demo(props = {}) {
  return (
    <div
      className="min-h-svh w-full bg-white"
      style={{ background: "#ffffff" }}
    >
      <DemoContent {...props} />
    </div>
  );
}
