
"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const THREE = [
  { col: 1, width: 100, align: "start", drop: 0, corner: "right" },
  { col: 2, width: 100, align: "end", drop: 0, corner: "left" },
  { col: 3, width: 100, align: "start", drop: 0, corner: "left" },
  { col: 1, width: 72.4, align: "start", drop: 0, corner: "left" },
  { col: 2, width: 100, align: "start", drop: 18.8, corner: "right" },
  { col: 3, width: 100, align: "start", drop: 4.5, corner: "left" },
];

const TWO = [
  { col: 1, width: 100, align: "start", drop: 0, corner: "right" },
  { col: 2, width: 100, align: "start", drop: 12, corner: "left" },
];

const ONE = [
  { col: 1, width: 100, align: "start", drop: 0, corner: "right" },
  { col: 1, width: 78, align: "start", drop: 0, corner: "left" },
];

export function WindowGrid({
  items,
  start = 0.26,
  duration = 1.4,
  className = "",
}) {
  const list = useRef(null);

  useGSAP(
    () => {
      const frames = gsap.utils.toArray("[data-window]", list.current);
      const mm = gsap.matchMedia();

      mm.add(
        {
          three: "(min-width: 1024px)",
          two: "(min-width: 640px) and (max-width: 1023.98px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { three, two, motion } = ctx.conditions;

          if (!motion) return;

          const key = three ? "three" : two ? "two" : "one";

          frames.forEach((el) => {
            const origin =
              el.dataset[key] === "right" ? "100% 100%" : "0% 100%";

            const pane = el.firstElementChild;
            const pic = pane.firstElementChild;

            gsap.set([pane, pic], {
              transformOrigin: origin,
              force3D: true,
            });

            const paneX = gsap.quickSetter(pane, "scaleX");
            const paneY = gsap.quickSetter(pane, "scaleY");
            const picX = gsap.quickSetter(pic, "scaleX");
            const picY = gsap.quickSetter(pic, "scaleY");

            const state = { p: 0 };

            const render = () => {
              const frame = start + (1 - start) * state.p;
              const inner = (1.12 - 0.12 * state.p) / frame;

              paneX(frame);
              paneY(frame);
              picX(inner);
              picY(inner);
            };

            render();

            const reveal = gsap.to(state, {
              p: 1,
              duration,
              ease: "power3.out",
              onUpdate: render,
              paused: true,
            });

            const play = () => reveal.restart();

            const reset = () => {
              reveal.pause(0);
              state.p = 0;
              render();
            };

            ScrollTrigger.create({
              trigger: el,
              start: "top 85%",
              end: "bottom 15%",
              onEnter: play,
              onEnterBack: play,
            });

            ScrollTrigger.create({
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              onLeave: reset,
              onLeaveBack: reset,
            });
          });
        }
      );
    },
    {
      scope: list,
      dependencies: [items, start, duration],
      revertOnUpdate: true,
    }
  );

  return (
    <ul
      ref={list}
      className={`grid grid-cols-1 gap-x-[0.65vw] gap-y-[12vw] sm:grid-cols-[7fr_5fr] sm:gap-x-[1.6vw] sm:gap-y-[7vw] lg:grid-cols-[35.65fr_25.8fr_35.65fr] lg:gap-x-[0.65vw] lg:gap-y-[6vw] ${className}`}
    >
      {items.map((it, i) => {
        const t = THREE[i % THREE.length];
        const w = TWO[i % TWO.length];
        const o = ONE[i % ONE.length];

        const vars = {
          "--c1": `${o.col}`,
          "--r1": `${i + 1}`,
          "--w1": `${o.width}%`,
          "--s1": o.align,
          "--d1": `${o.drop}vw`,
          "--j1": i % 2 ? "end" : "start`",
          "--c2": `${w.col}`,
          "--r2": `${Math.floor(i / 2) + 1}`,
          "--w2": `${w.width}%`,
          "--s2": w.align,
          "--d2": `${w.drop}vw`,
          "--j2": "start",
          "--c3": `${t.col}`,
          "--r3": `${Math.floor(i / 3) + 1}`,
          "--w3": `${t.width}%`,
          "--s3": t.align,
          "--d3": `${t.drop}vw`,
          "--j3": "start",
        };

        const body = (
          <>
            <div
              data-window
              data-one={o.corner}
              data-two={w.corner}
              data-three={t.corner}
              className="relative aspect-square w-full"
            >
              <div className="absolute inset-0 overflow-hidden will-change-transform">
                <div className="absolute inset-0 will-change-transform">
                  <img
                    src={it.src}
                    alt={it.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>

            <p className="mt-3 text-[13px] leading-5 tracking-[0.01em] text-current/70 transition-colors duration-500 group-hover:text-current">
              {it.title}
            </p>
          </>
        );

        return (
          <li
            key={it.id || it.src + i}
            style={vars}
            className="[align-self:var(--s1)] [grid-column:var(--c1)] [grid-row:var(--r1)] [justify-self:var(--j1)] [margin-top:var(--d1)] [width:var(--w1)] sm:[align-self:var(--s2)] sm:[grid-column:var(--c2)] sm:[grid-row:var(--r2)] sm:[justify-self:var(--j2)] sm:[margin-top:var(--d2)] sm:[width:var(--w2)] lg:[align-self:var(--s3)] lg:[grid-column:var(--c3)] lg:[grid-row:var(--r3)] lg:[justify-self:var(--j3)] lg:[margin-top:var(--d3)] lg:[width:var(--w3)]"
          >
            {it.href ? (
              <a
                href={it.href}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                {body}
              </a>
            ) : (
              <div className="group">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default WindowGrid;
