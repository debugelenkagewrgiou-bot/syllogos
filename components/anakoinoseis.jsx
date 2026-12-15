
"use client";

import { useEffect, useMemo, useState } from "react";
import { ANAKOINOSEIS } from "@/data/anakoinoseis";
import { createClient } from "@/lib/client";

/* Ύψος του navigation σε px. */
const NAV = 84;

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fira+Sans+Extra+Condensed:wght@800&family=Inter:wght@400;500;600&display=swap&subset=greek";

const MONTHS = [
  "Ιαν", "Φεβ", "Μαρ", "Απρ", "Μαΐ", "Ιουν",
  "Ιουλ", "Αυγ", "Σεπ", "Οκτ", "Νοε", "Δεκ",
];

const DAYS = [
  "Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη",
  "Πέμπτη", "Παρασκευή", "Σάββατο",
];

/* Διαβάζει ημερομηνία ΕΕΕΕ-ΜΜ-ΗΗ χωρίς προβλήματα ζώνης ώρας. */
function parse(date) {
  const [y, m, d] = String(date).slice(0, 10).split("-").map(Number);

  if (!y || !m || !d) return null;

  return new Date(y, m - 1, d);
}

function startOfToday() {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
}

export default function Anakoinoseis({
  items = ANAKOINOSEIS,
  title = "Προσεχείς εκδηλώσεις",
  kicker = "Ανακοινώσεις",
  intro = "Οι επόμενες δράσεις της Ένωσής μας. Σε περιμένουμε!",
  max = 6,
}) {
  const [today, setToday] = useState(null);
  const [databaseItems, setDatabaseItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    setToday(startOfToday());

    if (!document.getElementById("anak-fonts")) {
      const link = document.createElement("link");
      link.id = "anak-fonts";
      link.rel = "stylesheet";
      link.href = FONT_HREF;
      document.head.appendChild(link);
    }

    async function loadEvents() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("announcements")
        .select("id, title, description, type, event_date, published")
        .eq("type", "event")
        .eq("published", true)
        .not("event_date", "is", null)
        .order("event_date", { ascending: true });

      if (!active) return;

      if (error) {
        console.error("Σφάλμα φόρτωσης εκδηλώσεων:", error.message);
        setDatabaseItems([]);
      } else {
        const formattedItems = (data || []).map((item) => ({
          id: item.id,
          title: item.title,
          text: item.description,
          date: String(item.event_date).slice(0, 10),
        }));

        setDatabaseItems(formattedItems);
      }

      setLoaded(true);
    }

    loadEvents();

    return () => {
      active = false;
    };
  }, []);

  const upcoming = useMemo(() => {
    if (!today || !loaded) return [];

    /*
      Οι εκδηλώσεις από το Supabase μπαίνουν πρώτες.
      Οι παλιές στατικές εκδηλώσεις διατηρούνται,
      εφόσον δεν υπάρχουν ήδη στο Supabase.
    */
    const combined = [...databaseItems, ...items];
    const unique = new Map();

    combined.forEach((item, index) => {
      const day = parse(item.date);

      if (!day || day < today || !item.title) return;

      const key = `${String(item.date).slice(0, 10)}-${item.title
        .trim()
        .toLowerCase()}`;

      if (!unique.has(key)) {
        unique.set(key, {
          ...item,
          day,
          id: item.id || key || index,
        });
      }
    });

    return Array.from(unique.values())
      .sort((a, b) => a.day - b.day)
      .slice(0, max);
  }, [databaseItems, items, today, loaded, max]);

  const ready = today !== null && loaded;

  return (
    <section
      id="anakoinoseis"
      lang="el"
      className="w-full bg-[#F8F5EC] px-5 py-16 text-[#123C56] md:py-24"
      style={{ scrollMarginTop: NAV }}
    >
      <style>{`
        .anak-fira {
          font-family: 'Fira Sans Extra Condensed', 'Arial Narrow', sans-serif;
          font-weight: 800;
        }

        .anak-sans {
          font-family: Inter, ui-sans-serif, system-ui, sans-serif;
        }

        @keyframes anak-rise {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }

        .anak-card {
          animation: anak-rise .8s cubic-bezier(.2,.7,.2,1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .anak-card {
            animation: none;
          }
        }
      `}</style>

      <div className="anak-sans mx-auto max-w-6xl">
        <div className="mb-10 text-center md:mb-14">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-[#9E2638]">
            {kicker}
          </p>

          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#17191B]/70 md:text-base">
            {intro}
          </p>
        </div>

        <div
          style={{
            opacity: ready ? 1 : 0,
            transition: "opacity .5s ease",
            minHeight: 220,
          }}
        >
          {ready && upcoming.length === 0 && (
            <div className="mx-auto max-w-xl rounded-2xl border border-[#123C56]/15 px-6 py-12 text-center">
              <p className="text-lg font-medium">
                Δεν υπάρχουν προσεχείς εκδηλώσεις αυτή τη στιγμή.
              </p>

              <p className="mt-2 text-sm text-[#17191B]/70">
                Επισκέψου μας ξανά σύντομα για νέες ανακοινώσεις.
              </p>
            </div>
          )}

          {upcoming.length > 0 && (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((it, i) => {
                const pinned = !!it.pinned;

                return (
                  <li
                    key={it.id || `${it.date}-${it.title}`}
                    className={
                      "anak-card flex flex-col rounded-2xl p-6 " +
                      (pinned
                        ? "bg-[#123C56] text-[#F8F5EC]"
                        : "border border-[#123C56]/15 bg-white/60 text-[#123C56]")
                    }
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 text-center leading-none">
                        <div className="anak-fira text-[3.4rem]">
                          {it.day.getDate()}
                        </div>

                        <div
                          className={
                            "mt-1 text-xs font-semibold uppercase tracking-[0.18em] " +
                            (pinned
                              ? "text-[#C7A15A]"
                              : "text-[#9E2638]")
                          }
                        >
                          {MONTHS[it.day.getMonth()]}
                        </div>
                      </div>

                      <div className="min-w-0 pt-1">
                        <p
                          className={
                            "text-xs uppercase tracking-[0.14em] " +
                            (pinned
                              ? "text-[#F8F5EC]/65"
                              : "text-[#123C56]/60")
                          }
                        >
                          {DAYS[it.day.getDay()]}
                          {it.time ? ` · ${it.time}` : ""}
                        </p>

                        <h3 className="mt-1 text-xl font-semibold leading-tight tracking-tight">
                          {it.title}
                        </h3>
                      </div>
                    </div>

                    {it.place && (
                      <p
                        className={
                          "mt-4 text-sm font-medium " +
                          (pinned
                            ? "text-[#F8F5EC]"
                            : "text-[#123C56]")
                        }
                      >
                        {it.place}
                      </p>
                    )}

                    {it.text && (
                      <p
                        className={
                          "mt-2 text-sm leading-6 " +
                          (pinned
                            ? "text-[#F8F5EC]/75"
                            : "text-[#17191B]/70")
                        }
                      >
                        {it.text}
                      </p>
                    )}

                    {it.href && (
                      <a
                        href={it.href}
                        className={
                          "mt-5 inline-flex w-fit items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70 " +
                          (pinned
                            ? "text-[#C7A15A]"
                            : "text-[#9E2638]")
                        }
                      >
                        {it.linkLabel || "Περισσότερα"}
                        <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
