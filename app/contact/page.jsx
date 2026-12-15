"use client";

import { useEffect, useState } from "react";

/* Ύψος του navigation σε px. */
const NAV = 84;

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap&subset=greek";

const SUBJECTS = [
  "Εγγραφή σε τμήμα",
  "Γίνε μέλος",
  "Εκδηλώσεις",
  "Άλλο",
];

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  subject: SUBJECTS[0],
  message: "",
  consent: false,
  website: "", // honeypot: οι άνθρωποι δεν το βλέπουν, τα bots το γεμίζουν
};

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Γράψε το όνομά σου.";
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim()))
    e.email = "Γράψε ένα έγκυρο email.";
  if (v.phone && !/^[0-9+\s().-]{8,20}$/.test(v.phone.trim()))
    e.phone = "Το τηλέφωνο δεν φαίνεται σωστό.";
  if (v.message.trim().length < 10)
    e.message = "Γράψε λίγα λόγια παραπάνω (τουλάχιστον 10 χαρακτήρες).";
  if (!v.consent) e.consent = "Χρειάζεται η συγκατάθεσή σου.";
  return e;
}

const field =
  "w-full rounded-xl border bg-white/70 px-4 py-3 text-sm text-[#123C56] " +
  "placeholder:text-[#123C56]/40 outline-none transition " +
  "focus:border-[#123C56] focus:ring-2 focus:ring-[#123C56]/15";

export default function ContactForm({
  title = "Επικοινωνία",
  kicker = "Μιλήστε μαζί μας",
  intro = "Θες να γραφτείς σε τμήμα ή να γίνεις μέλος; Στείλε μας μήνυμα και θα επικοινωνήσουμε μαζί σου.",
}) {
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!document.getElementById("cf-fonts")) {
      const link = document.createElement("link");
      link.id = "cf-fonts";
      link.rel = "stylesheet";
      link.href = FONT_HREF;
      document.head.appendChild(link);
    }

    const done = () => requestAnimationFrame(() => setShown(true));

    if (document.fonts) {
      Promise.race([
        document.fonts.load("500 14px Inter", "Επικοινωνία"),
        new Promise((r) => setTimeout(r, 1500)),
      ]).then(done, done);
    } else {
      done();
    }
  }, []);

  const set = (k) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  async function onSubmit(ev) {
    ev.preventDefault();
    if (status === "sending") return;

    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });

      if (!res.ok) throw new Error("fail");

      setStatus("success");
      setV(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="epikoinonia"
      lang="el"
      className="w-full bg-[#F8F5EC] px-5 py-16 text-[#123C56] md:py-24"
      style={{ scrollMarginTop: NAV }}
    >
      <style>{`
        .cf-sans { font-family: Inter, ui-sans-serif, system-ui, sans-serif; }
        .cf-wrap {
          opacity: 0; transform: translateY(14px);
          transition: opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1);
        }
        .cf-wrap.cf-shown { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) {
          .cf-wrap { transition: none; transform: none; }
        }
      `}</style>

      <div className={"cf-sans cf-wrap mx-auto max-w-2xl " + (shown ? "cf-shown" : "")}>
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-[#9E2638]">
            {kicker}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#17191B]/70 md:text-base">
            {intro}
          </p>
        </div>

        {status === "success" ? (
          <div
            role="status"
            className="rounded-2xl bg-[#123C56] px-6 py-12 text-center text-[#F8F5EC]"
          >
            <p className="text-2xl font-semibold tracking-tight">
              Ευχαριστούμε!
            </p>
            <p className="mt-3 text-sm leading-6 text-[#F8F5EC]/75">
              Το μήνυμά σου στάλθηκε. Θα επικοινωνήσουμε μαζί σου σύντομα.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 rounded-full border border-[#C7A15A] px-6 py-3 text-sm font-medium text-[#C7A15A] transition hover:bg-[#C7A15A] hover:text-[#123C56]"
            >
              Νέο μήνυμα
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Ονοματεπώνυμο *" error={errors.name}>
                <input
                  type="text"
                  autoComplete="name"
                  value={v.name}
                  onChange={set("name")}
                  aria-invalid={!!errors.name}
                  className={field + (errors.name ? " border-[#9E2638]" : " border-[#123C56]/20")}
                />
              </Field>

              <Field label="Email *" error={errors.email}>
                <input
                  type="email"
                  autoComplete="email"
                  value={v.email}
                  onChange={set("email")}
                  aria-invalid={!!errors.email}
                  className={field + (errors.email ? " border-[#9E2638]" : " border-[#123C56]/20")}
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Τηλέφωνο (προαιρετικό)" error={errors.phone}>
                <input
                  type="tel"
                  autoComplete="tel"
                  value={v.phone}
                  onChange={set("phone")}
                  aria-invalid={!!errors.phone}
                  className={field + (errors.phone ? " border-[#9E2638]" : " border-[#123C56]/20")}
                />
              </Field>

              <Field label="Θέμα">
                <select
                  value={v.subject}
                  onChange={set("subject")}
                  className={field + " border-[#123C56]/20"}
                >
                  {SUBJECTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Μήνυμα *" error={errors.message}>
              <textarea
                rows={6}
                value={v.message}
                onChange={set("message")}
                aria-invalid={!!errors.message}
                className={field + " resize-y" + (errors.message ? " border-[#9E2638]" : " border-[#123C56]/20")}
              />
            </Field>

            {/* Honeypot: κρυμμένο από ανθρώπους και screen readers */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
              <label>
                Μην συμπληρώσεις αυτό το πεδίο
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={v.website}
                  onChange={set("website")}
                />
              </label>
            </div>

            <div>
              <label className="flex items-start gap-3 text-sm leading-6 text-[#17191B]/75">
                <input
                  type="checkbox"
                  checked={v.consent}
                  onChange={set("consent")}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#123C56]"
                />
                <span>
                  Συμφωνώ να χρησιμοποιηθούν τα στοιχεία μου μόνο για να
                  απαντήσει η Ένωση στο μήνυμά μου. *
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1 text-sm text-[#9E2638]">{errors.consent}</p>
              )}
            </div>

            {status === "error" && (
              <p role="alert" className="rounded-xl border border-[#9E2638]/40 bg-[#9E2638]/5 px-4 py-3 text-sm text-[#9E2638]">
                Δεν στάλθηκε το μήνυμα. Δοκίμασε ξανά σε λίγο.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#9E2638] px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-fit"
            >
              {status === "sending" ? "Αποστολή…" : "Αποστολή μηνύματος"}
              {status !== "sending" && <span aria-hidden="true">→</span>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-[#9E2638]">{error}</span>}
    </label>
  );
}