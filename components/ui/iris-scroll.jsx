"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smooth = (t) => t * t * (3 - 2 * t);

export function IrisScroll({
  text,
  at,
  image,
  children,
  length = 2,
  ground = "#f1efe9",
  ink = "#151515",
  weight = 600,
  className = "",
}) {
  const host = useRef(null);
  const frameRef = useRef(null);
  const dot = useRef(null);
  const layer = useRef(null);
  const photo = useRef(null);
  const lines = useRef([]);
  const hint = useRef(null);
  const [arrived, setArrived] = useState(false);

  const words = text.split(" ");
  const slot = clamp(at ?? words.length - 1, 0, words.length);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let p = 0;
    let frame = 0;
    let landed = false;
    let then = performance.now();
    let onScreen = false;
    let running = false;

    const wake = () => {
      if (running || !onScreen) return;

      running = true;
      then = performance.now();
      frame = requestAnimationFrame(tick);
    };

    function tick() {
      if (!onScreen) {
        running = false;
        return;
      }

      const now = performance.now();
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;

      const bounds = el.getBoundingClientRect();
      const width = window.innerWidth;
      const height = window.innerHeight;

      const target = clamp(
        -bounds.top / Math.max(1, bounds.height - height),
        0,
        1
      );

      p =
        reduced ||
        Math.abs(target - p) > 0.5 ||
        Math.abs(target - p) < 0.0001
          ? target
          : p + (target - p) * (1 - Math.exp(-dt * 7));

      const k = clamp(p / 0.88, 0, 1);

      const frameBounds = frameRef.current.getBoundingClientRect();
      const dotBounds = dot.current.getBoundingClientRect();

      const r0 = dotBounds.width / 2;
      const x0 = dotBounds.left - frameBounds.left + r0;
      const y0 = dotBounds.top - frameBounds.top + dotBounds.height / 2;

      const m = smooth(k);
      const x = x0 + (width / 2 - x0) * m;
      const y = y0 + (height / 2 - y0) * m;

      const rEnd = Math.hypot(width / 2, height / 2) + 2;
      const r = r0 * (rEnd / r0) ** (k * 0.75 + k * k * 0.25);

      layer.current.style.clipPath =
        `circle(${r.toFixed(2)}px at ${x.toFixed(2)}px ${y.toFixed(2)}px)`;

      const img = photo.current;
      img.style.transformOrigin = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      img.style.transform = `scale(${(
        1.28 - 0.28 * (k * 0.6 + m * 0.4)
      ).toFixed(4)})`;

      if (lines.current[0]) {
        lines.current[0].style.opacity = (
          1 - clamp((k - 0.3) / 0.4, 0, 1)
        ).toFixed(3);
      }

      if (lines.current[1]) {
        lines.current[1].style.opacity = (
          1 - clamp((k - 0.2) / 0.35, 0, 1)
        ).toFixed(3);
      }

      if (hint.current) {
        hint.current.style.opacity = (
          0.75 * (1 - clamp(p / 0.05, 0, 1))
        ).toFixed(3);
      }

      if (!landed && p > 0.93) {
        landed = true;
        setArrived(true);
      } else if (landed && p < 0.88) {
        landed = false;
        setArrived(false);
      }

      if (Math.abs(p - target) < 0.0001) {
        running = false;
        return;
      }

      frame = requestAnimationFrame(tick);
    }

    const onScroll = () => wake();
    const onResize = () => wake();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      wake();
    });

    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [text, slot]);

  const renderLine = (copy) => (
    <p
      ref={(el) => {
        lines.current[copy] = el;
      }}
      aria-hidden={copy === 1}
      className="absolute inset-0 flex items-center justify-center px-[6vw] text-center"
      style={{ color: copy === 0 ? ink : "#ffffff" }}
    >
      <span
        className="max-w-[15ch] text-[clamp(2.6rem,7vw,7rem)] leading-[0.98] tracking-[-0.05em] text-balance"
        style={{ fontWeight: weight }}
      >
        {words.map((word, i) => (
          <span key={i}>
            {i === slot && (
              <>
                <span
                  ref={copy === 0 ? dot : undefined}
                  aria-hidden="true"
                  className="inline-block size-[0.68em] rounded-full align-[-0.02em]"
                />{" "}
              </>
            )}

            <span className="inline-block py-[0.08em] [clip-path:inset(0_-0.5em)]">
              <span
                className="iris-rise inline-block"
                style={{ animationDelay: `${0.15 + i * 0.06}s` }}
              >
                {word}
              </span>
            </span>

            {i < words.length - 1 ? " " : null}
          </span>
        ))}

        {slot >= words.length && (
          <>
            {" "}
            <span
              ref={copy === 0 ? dot : undefined}
              aria-hidden="true"
              className="inline-block size-[0.68em] rounded-full align-[-0.02em]"
            />
          </>
        )}
      </span>
    </p>
  );

  return (
    <section
      ref={host}
      className={`relative ${className}`}
      style={{
        height: `${(length + 1) * 100}svh`,
        background: ground,
      }}
    >
      <div
        ref={frameRef}
        className="sticky top-0 h-svh overflow-hidden"
      >
        {renderLine(0)}

        <div
          ref={layer}
          className="iris-open absolute inset-0"
          style={{ clipPath: "circle(0px at 50% 50%)" }}
        >
          <img
            ref={photo}
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 size-full object-cover will-change-transform"
          />

          {renderLine(1)}
        </div>

        <p
          ref={hint}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[5vh] left-1/2 -translate-x-1/2 text-[14px] font-medium"
          style={{ color: ink }}
        >
          Scroll
        </p>

        <div
          data-arrived={arrived}
          className="iris-outro pointer-events-none absolute inset-0 z-10 [&_a,&_button]:pointer-events-auto"
        >
          {children}
        </div>

        <style>{`
          .iris-rise {
            animation: iris-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) backwards;
          }

          .iris-open {
            animation: iris-pop 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.55s backwards;
          }

          @keyframes iris-up {
            from { transform: translateY(110%); }
          }

          @keyframes iris-pop {
            from { opacity: 0; }
          }

          .iris-outro {
            opacity: 0;
            transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1);
          }

          .iris-outro[data-arrived="true"] {
            opacity: 1;
          }

          .iris-outro :is(h1, h2, h3, p, a, button) {
            transform: translateY(32px);
            opacity: 0;
            transition:
              transform 1.1s cubic-bezier(0.22, 1, 0.36, 1),
              opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          }

          .iris-outro[data-arrived="true"] :is(h1, h2, h3, p, a, button) {
            transform: none;
            opacity: 1;
          }

          .iris-outro[data-arrived="true"] p {
            transition-delay: 0.2s;
          }

          .iris-outro[data-arrived="true"] :is(a, button) {
            transition-delay: 0.32s;
          }

          @media (prefers-reduced-motion: reduce) {
            .iris-rise,
            .iris-open {
              animation: none;
            }

            .iris-outro,
            .iris-outro * {
              transition: none !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}

export default IrisScroll;