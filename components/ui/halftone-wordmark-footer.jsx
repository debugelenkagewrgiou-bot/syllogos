
"use client";

import * as React from "react";

const PRESETS = {
  psiloritis: {
    background: "#123C56",
    ink: "#F8F5EC",
    warm: "#C7A15A",
  },
  cream: {
    background: "#F8F5EC",
    ink: "#123C56",
    warm: "#9E2638",
  },
};

const DEFAULT_COLUMNS = [
  {
    title: "Η Ένωση",
    links: [
      { label: "Αρχική", href: "/" },
      { label: "Τμήματα", href: "/tmimata" },
    ],
  },
  {
    title: "Δράσεις",
    links: [
      { label: "Εκδηλώσεις", href: "/#drasis" },
      { label: "Χορός & Μουσική", href: "/tmimata#tmimata" },
    ],
  },
  {
    title: "Επικοινωνία",
    links: [
      { label: "Γίνε μέλος", href: "/epikoinonia" },
      { label: "Επικοινωνία", href: "/epikoinonia" },
    ],
  },
];

const WORD_STACK = '"Manrope", sans-serif';
const SANS_STACK = '"Manrope", sans-serif';

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/enwsi_kritwn_korinthias/",
    color: "#C13584",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/groups/enosikritonkorinthias/?locale=el_GR",
    color: "#1877F2",
    icon: "facebook",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UC8tzuxUjW5jkPJkDOmFSiEQ",
    color: "#FF0000",
    icon: "youtube",
  },
];

export function hwfHex(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(
    (hex || "").trim()
  );

  if (!m) return null;

  const h =
    m[1].length === 3
      ? m[1].split("").map((c) => c + c).join("")
      : m[1];

  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

export function hwfRadius(coverage, gap) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}

export function hwfStep(x, y, vx, vy, hx, hy, px, py, r) {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;

  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 2.6;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }

  vx = (vx + (hx - x) * 0.05) * 0.84;
  vy = (vy + (hy - y) * 0.05) * 0.84;

  return [x + vx, y + vy, vx, vy];
}

export function hwfWarmth(x, y, hx, hy, span) {
  const d = Math.hypot(x - hx, y - hy);
  return span > 0 ? Math.min(1, d / span) : 0;
}

export function hwfFitSize(measured, width) {
  return measured > 0 ? (width / measured) * 100 : 0;
}

const HWF_CSS = `
.hwf-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  isolation: isolate;
  background: var(--hwf-bg);
  color: var(--hwf-ink);
  -webkit-font-smoothing: antialiased;
}

.hwf-root canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  max-width: none;
  opacity: 0;
  transition: opacity .9s ease;
}

.hwf-root.hwf-ready canvas {
  opacity: 1;
}

.hwf-top {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding: clamp(22px, 3.4vw, 40px) clamp(20px, 3.4vw, 44px) 0;
  font-family: var(--hwf-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.9;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .9s ease .15s, transform .9s cubic-bezier(.2,.7,.2,1) .15s;
}

.hwf-root.hwf-ready .hwf-top {
  opacity: 1;
  transform: none;
}

.hwf-brand strong {
  display: block;
  font-weight: 800;
  letter-spacing: -.025em;
  font-size: 14px;
}

.hwf-brand span {
  display: block;
  margin-top: 5px;
  opacity: .6;
  font-size: 11px;
  font-weight: 500;
}

.hwf-col h3 {
  margin: 0 0 5px;
  font: inherit;
  font-weight: 800;
  color: var(--hwf-warm);
  letter-spacing: .12em;
  text-transform: uppercase;
  font-size: 10px;
}

.hwf-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.hwf-col a,
.hwf-up {
  color: inherit;
  text-decoration: none;
  opacity: .78;
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  letter-spacing: inherit;
  cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor);
  background-size: 0% 1px;
  background-repeat: no-repeat;
  background-position: 0 100%;
  transition: opacity .25s ease, background-size .35s ease;
}

.hwf-col a:hover,
.hwf-up:hover {
  opacity: 1;
  background-size: 100% 1px;
}

.hwf-col a:focus-visible,
.hwf-up:focus-visible,
.hwf-social a:focus-visible {
  outline: 2px solid var(--hwf-warm);
  outline-offset: 4px;
}

.hwf-social {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin: 30px clamp(20px, 3.4vw, 44px) 0;
  padding-top: 20px;
  border-top: 1px solid color-mix(in srgb, var(--hwf-ink) 22%, transparent);
  font-family: var(--hwf-sans);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .9s ease .25s, transform .9s ease .25s;
}

.hwf-root.hwf-ready .hwf-social {
  opacity: 1;
  transform: none;
}

.hwf-social-label {
  display: block;
  margin-bottom: 12px;
  color: var(--hwf-warm);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.hwf-social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hwf-social a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  padding: 10px 17px;
  border: 1px solid color-mix(in srgb, var(--hwf-ink) 28%, transparent);
  border-radius: 999px;
  color: var(--hwf-ink);
  background: color-mix(in srgb, var(--hwf-ink) 7%, transparent);
  text-decoration: none;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .015em;
  transition: transform .25s ease, background .25s ease, border-color .25s ease;
}

.hwf-social a:hover {
  transform: translateY(-3px);
  background: var(--social-color);
  border-color: var(--social-color);
  color: white;
}

.hwf-social svg {
  width: 18px;
  height: 18px;
  flex: 0 0 auto;
}

.hwf-rule {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin: 20px clamp(20px, 3.4vw, 44px) 0;
  padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, var(--hwf-ink) 18%, transparent);
  font-family: var(--hwf-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .08em;
  opacity: 0;
  transition: opacity .9s ease .3s;
}

.hwf-root.hwf-ready .hwf-rule {
  opacity: 1;
}

/* Copyright κάτω από τη μεγάλη επιγραφή */
.hwf-wordmark-caption {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  bottom: 10px;
  padding: 0 16px;
  text-align: center;
  font-family: var(--hwf-sans);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .04em;
  line-height: 1.7;
  color: var(--hwf-ink);
  opacity: .55;
  pointer-events: none;
}

.hwf-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 720px) {
  .hwf-root {
    height: auto !important;
    min-height: 580px;
    padding-bottom: 55px;
  }

  .hwf-top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    row-gap: 22px;
  }

  .hwf-brand {
    grid-column: 1 / -1;
  }

  .hwf-social {
    align-items: flex-start;
    flex-direction: column;
  }

  .hwf-social-links {
    gap: 8px;
  }

  .hwf-social a {
    padding: 10px 13px;
    font-size: 11px;
  }

  .hwf-wordmark-caption {
    bottom: 10px;
    font-size: 9px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hwf-root canvas,
  .hwf-top,
  .hwf-rule,
  .hwf-social,
  .hwf-col a,
  .hwf-up,
  .hwf-social a {
    transition: none;
  }
}
`;

function SocialIcon({ type }) {
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.6 1.6-1.6h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

export default function HalftoneWordmarkFooter({
  wordmark = "ΨΗΛΟΡΕΙΤΗΣ",
  label = "Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»",
  meta = "Από το 1949 · Κόρινθος",
  columns = DEFAULT_COLUMNS,
  backToTop = true,
  preset = "psiloritis",
  palette,
  dotGap = 6,
  radius = 80,
  crop = 0.2,
  grain = 0.5,
  interactive = true,
  fontFamily = WORD_STACK,
  fontWeight = 800,
  sansFamily = SANS_STACK,
  height = "clamp(400px, 64svh, 620px)",
  className = "",
}) {
  const colors = {
    ...(PRESETS[preset] || PRESETS.psiloritis),
    ...(palette || {}),
  };

  const rootRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const [ready, setReady] = React.useState(false);

  const opts = React.useRef({});
  opts.current = {
    colors,
    dotGap,
    radius,
    crop,
    grain,
    interactive,
    fontFamily,
    fontWeight,
    wordmark,
  };

  const key = [
    wordmark,
    dotGap,
    crop,
    grain,
    fontFamily,
    fontWeight,
    colors.background,
    colors.ink,
    colors.warm,
  ].join("|");

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;

    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!document.getElementById("hwf-fonts")) {
      const link = document.createElement("link");
      link.id = "hwf-fonts";
      link.rel = "stylesheet";
      link.href = FONT_HREF;
      document.head.appendChild(link);
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let awake = true;
    let started = false;
    let alive = true;

    let ring = { x: 0, y: 0, t: -1 };
    let dots = new Float32Array(0);
    let count = 0;
    let grainTile = null;

    const ink = hwfHex(opts.current.colors.ink) || [248, 245, 236];
    const warm = hwfHex(opts.current.colors.warm) || [199, 161, 90];

    const layout = () => {
      const o = opts.current;
      const rect = root.getBoundingClientRect();

      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const mask = document.createElement("canvas");
      mask.width = w;
      mask.height = h;

      const m = mask.getContext("2d", {
        willReadFrequently: true,
      });

      if (!m) return;

      const word = o.wordmark || " ";

      m.font = o.fontWeight + " 100px " + o.fontFamily;

      const fit = hwfFitSize(m.measureText(word).width, w * 1.02);

      m.font = o.fontWeight + " " + fit + "px " + o.fontFamily;

      const box = m.measureText(word);
      const cap = box.actualBoundingBoxAscent || fit * 0.72;

      const c = Math.max(0, Math.min(0.6, o.crop));

      m.fillStyle = "#000";
      m.textBaseline = "alphabetic";

      m.fillText(word, (w - box.width) / 2, h + cap * c);

      const img = m.getImageData(0, 0, w, h).data;

      const gap = Math.max(
        3,
        w < 640 ? Math.min(o.dotGap, 4) : o.dotGap
      );

      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp = [];

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;

          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(
                w - 1,
                Math.floor(gx * gap + ((sx + 0.5) * gap) / 3)
              );

              const y = Math.min(
                h - 1,
                Math.floor(gy * gap + ((sy + 0.5) * gap) / 3)
              );

              sum += img[(y * w + x) * 4 + 3];
            }
          }

          const cov = sum / (9 * 255);

          if (cov < 0.06) continue;

          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;

          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }

      dots = new Float32Array(tmp);
      count = tmp.length / 7;

      grainTile = document.createElement("canvas");
      grainTile.width = 256;
      grainTile.height = 256;

      const g = grainTile.getContext("2d");

      if (g) {
        const id = g.createImageData(256, 256);

        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255;

          id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
        }

        g.putImageData(id, 0, 0);
      }

      awake = true;
    };

    const draw = (now) => {
      const o = opts.current;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = o.colors.background;
      ctx.fillRect(0, 0, w, h);

      const r =
        o.interactive && !reduced ? Math.max(0, o.radius) : 0;

      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.9;

      let moving = false;

      for (let i = 0; i < count; i++) {
        const j = i * 7;

        let x = dots[j];
        let y = dots[j + 1];
        let vx = dots[j + 2];
        let vy = dots[j + 3];

        const hx = dots[j + 4];
        const hy = dots[j + 5];

        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001;

            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);

            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900);
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }

          const s = hwfStep(
            x, y, vx, vy, hx, hy, px, py, r
          );

          x = s[0];
          y = s[1];
          vx = s[2];
          vy = s[3];

          if (
            Math.abs(vx) + Math.abs(vy) > 0.02 ||
            Math.abs(x - hx) + Math.abs(y - hy) > 0.05
          ) {
            moving = true;
          } else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }

          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }

        const k = hwfWarmth(x, y, hx, hy, 28);

        ctx.fillStyle =
          k > 0.02
            ? "rgb(" +
              Math.round(ink[0] + (warm[0] - ink[0]) * k) +
              "," +
              Math.round(ink[1] + (warm[1] - ink[1]) * k) +
              "," +
              Math.round(ink[2] + (warm[2] - ink[2]) * k) +
              ")"
            : o.colors.ink;

        ctx.beginPath();
        ctx.arc(x, y, dots[j + 6], 0, 6.2832);
        ctx.fill();
      }

      if (grainTile && o.grain > 0) {
        ctx.globalAlpha = Math.min(1, o.grain) * 0.09;
        ctx.globalCompositeOperation = "overlay";

        const pattern = ctx.createPattern(grainTile, "repeat");

        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }

      awake = moving || ringAge < 900 || px > -1e4;
    };

    const loop = (now) => {
      raf = 0;

      if (!visible) return;

      draw(now);

      if (awake) {
        raf = requestAnimationFrame(loop);
      }
    };

    const wake = () => {
      awake = true;

      if (!raf && visible) {
        raf = requestAnimationFrame(loop);
      }
    };

    const toLocal = (e) => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };

    const onMove = (e) => {
      if (!opts.current.interactive) return;

      const p = toLocal(e);
      px = p[0];
      py = p[1];

      wake();
    };

    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };

    const onDown = (e) => {
      if (!opts.current.interactive || reduced) return;
      if (e.target.closest("a,button")) return;

      const p = toLocal(e);

      ring = {
        x: p[0],
        y: p[1],
        t: performance.now(),
      };

      wake();
    };

    const start = () => {
      if (!alive || started) return;

      started = true;

      layout();
      draw(performance.now());
      wake();

      requestAnimationFrame(() => {
        if (alive) setReady(true);
      });
    };

    const fontP = document.fonts
      ? Promise.all([
          document.fonts.load("800 100px Manrope", opts.current.wordmark),
          document.fonts.load("600 12px Manrope", "Ένωση"),
        ]).catch(() => {})
      : Promise.resolve();

    const timeout = new Promise((res) => setTimeout(res, 2500));

    Promise.race([fontP, timeout]).then(start);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);

    const ro = new ResizeObserver(() => {
      if (!started) return;

      layout();
      wake();
    });

    ro.observe(root);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;

      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });

    io.observe(root);

    return () => {
      alive = false;

      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();

      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [key]);

  const toTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      ref={rootRef}
      lang="el"
      className={"hwf-root " + (ready ? "hwf-ready " : "") + className}
      style={{
        height,
        "--hwf-bg": colors.background,
        "--hwf-ink": colors.ink,
        "--hwf-warm": colors.warm,
        "--hwf-sans": sansFamily,
      }}
    >
      <style>{HWF_CSS}</style>

      <canvas ref={canvasRef} aria-hidden="true" />

      <span className="hwf-sr">{wordmark}</span>

      <div className="hwf-top">
        <div className="hwf-brand">
          <strong>{label}</strong>
          <span>{meta}</span>
        </div>

        {columns.map((col) => (
          <nav
            className="hwf-col"
            key={col.title}
            aria-label={col.title}
          >
            <h3>{col.title}</h3>

            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href || "#"}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Social media */}
      <div className="hwf-social">
        <div>
          <span className="hwf-social-label">
            Ακολουθήστε μας
          </span>

          <div className="hwf-social-links">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                style={{ "--social-color": social.color }}
              >
                <SocialIcon type={social.icon} />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        <span
          style={{
            fontSize: "11px",
            fontWeight: 700,
            opacity: 0.55,
            letterSpacing: ".08em",
          }}
        >
          Παράδοση · Πολιτισμός · Ενότητα
        </span>
      </div>

      <div className="hwf-rule">
        {backToTop ? (
          <button
            type="button"
            className="hwf-up"
            onClick={toTop}
          >
            Επιστροφή πάνω ↑
          </button>
        ) : null}
      </div>

      {/* Copyright ακριβώς κάτω από το μεγάλο wordmark */}
      <div className="hwf-wordmark-caption">
        © {new Date().getFullYear()} Ένωση Κρητών Κορινθίας
        «Ο Ψηλορείτης». Με επιφύλαξη παντός δικαιώματος.
      </div>
    </footer>
  );
}
