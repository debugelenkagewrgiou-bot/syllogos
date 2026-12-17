
"use client";

import { useEffect, useRef, useState } from "react";

const mod = (a, n) => ((a % n) + n) % n;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const BLEED = 12;

export function CounterStrips({
  top,
  bottom,
  angle = 9,
  band = 14,
  gap = 0,
  speed = 0.7,
  drift = 24,
  lean = 8,
  wheel = false,
  tileWidth = "clamp(10rem, 29vw, 28rem)",
  children,
  className,
}) {
  const root = useRef(null);
  const settings = useRef({ speed, drift, lean, wheel, angle, band });
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    settings.current = { speed, drift, lean, wheel, angle, band };
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setReduced(mq.matches);

    update();
    mq.addEventListener("change", update);

    return () => mq.removeEventListener("change", update);
  }, []);

  /* Περιμένει τις πρώτες φωτογραφίες κάθε σειράς. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    let cancelled = false;

    const imgs = [...el.querySelectorAll("[data-row]")].flatMap((row) =>
      [...row.querySelectorAll("img")].slice(0, 4)
    );

    const loaded = Promise.all(
      imgs.map((img) =>
        img.complete && img.naturalWidth
          ? Promise.resolve()
          : img.decode
            ? img.decode().catch(() => {})
            : new Promise((res) => {
                img.onload = img.onerror = res;
              })
      )
    );

    const timeout = new Promise((res) => setTimeout(res, 3000));

    Promise.race([loaded, timeout]).then(() => {
      if (cancelled) return;

      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!cancelled) setReady(true);
        })
      );
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;

    const [upper, lower] = [...el.querySelectorAll("[data-row]")];

    if (!upper || !lower) return;

    const tracks = [upper, lower].map((r) =>
      r.querySelector("[data-track]")
    );

    if (!tracks[0] || !tracks[1]) return;

    const state = {
      offset: 0,
      target: 0,
      dir: 1,
      skew: 0,
      lastScroll: window.scrollY,
      drag: null,
      visible: true,
    };

    let sets = [0, 0];
    let shape = "";

    const cut = {
      w: 0,
      h: 0,
      left: 0,
      right: 0,
      band: 0,
      slope: 0,
    };

    const room = (row, x) => {
      const at =
        cut.left +
        ((cut.right - cut.left) *
          Math.min(cut.w, Math.max(0, x))) /
          (cut.w || 1);

      return row === 0
        ? at - cut.band / 2
        : cut.h - at - cut.band / 2;
    };

    const least = [0, 0];
    let tiles = [[], []];

    const layout = () => {
      const { angle, band } = settings.current;

      const w = el.clientWidth;
      const h = el.clientHeight;

      const rise = (w / 2) * Math.tan((angle * Math.PI) / 180);
      const left = h / 2 - rise;
      const right = h / 2 + rise;

      const now = tracks.map(
        (t) =>
          t.firstElementChild?.getBoundingClientRect().width ?? 0
      );

      const key = `${w}|${h}|${angle}|${band}|${tracks[0].children.length}|${tracks[1].children.length}`;

      if (
        key === shape &&
        now[0] === sets[0] &&
        now[1] === sets[1]
      ) {
        return;
      }

      shape = key;
      sets = now;

      Object.assign(cut, {
        w,
        h,
        left,
        right,
        band,
        slope: Math.abs(
          Math.tan((angle * Math.PI) / 180)
        ),
      });

      upper.style.clipPath =
        `polygon(0 0, 100% 0, 100% ${right - band / 2}px, 0 ${left - band / 2}px)`;

      lower.style.clipPath =
        `polygon(0 ${left + band / 2}px, 100% ${right + band / 2}px, 100% 100%, 0 100%)`;

      tracks[0].style.height =
        `${Math.max(left, right) - band / 2 + 80}px`;

      tracks[1].style.height =
        `${h - Math.min(left, right) - band / 2 + 80}px`;

      least[0] = Math.max(1, Math.min(left, right) - band / 2);
      least[1] = Math.max(1, h - Math.max(left, right) - band / 2);

      tiles = tracks.map((t, row) =>
        [...t.querySelectorAll("[data-tile]")]
          .map((tile) => {
            const media = tile.querySelector("img,video");

            if (!media) return null;

            media.style.height = `${least[row]}px`;

            return {
              row,
              left: tile.offsetLeft,
              width: tile.offsetWidth,
              media,
              scale: 0,
            };
          })
          .filter(Boolean)
      );
    };

    layout();

    let against = 0;

    const push = (px) => {
      if (!px) return;

      state.target += px;

      if (Math.sign(px) === state.dir) {
        against = 0;
      } else if ((against += Math.abs(px)) > 40) {
        state.dir = Math.sign(px);
        against = 0;
      }
    };

    let then = performance.now();
    let frame = 0;
    let running = false;
    let onScreen = true;

    const tick = (now) => {
      if (!onScreen || !state.visible) {
        running = false;
        return;
      }

      const dt = Math.min((now - then) / 1000, 0.05);
      then = now;

      const scrolled = window.scrollY - state.lastScroll;
      state.lastScroll = window.scrollY;

      const { speed, drift, lean } = settings.current;

      push(scrolled * speed);

      if (!state.drag && !reduced && !mobile) {
        state.target += drift * state.dir * dt;
      }

      const before = state.offset;

      const easing = mobile
        ? 1 - Math.pow(0.82, dt * 60)
        : 1 - Math.pow(0.9, dt * 60);

      state.offset += (state.target - state.offset) * easing;

      const velocity = dt
        ? (state.offset - before) / dt
        : 0;

      const fast = Math.max(0, Math.abs(velocity) - drift * 2);

      const goal =
        reduced || mobile
          ? 0
          : Math.sign(velocity) *
            Math.min(1, fast / 2000) *
            lean;

      state.skew +=
        (goal - state.skew) *
        (1 - Math.pow(0.86, dt * 60));

      if (Math.abs(state.skew) < 0.005) {
        state.skew = 0;
      }

      const xs = [
        sets[0] ? -mod(state.offset, sets[0]) : 0,
        sets[1]
          ? mod(state.offset, sets[1]) - sets[1]
          : 0,
      ];

      tracks.forEach((track, row) => {
        if (!sets[row]) return;

        track.style.transform = mobile
          ? `translate3d(${xs[row]}px, 0, 0)`
          : `translate3d(${xs[row]}px, 0, 0) skewX(${state.skew}deg)`;

        const leanShift = mobile
          ? 0
          : Math.abs(
              Math.tan((state.skew * Math.PI) / 180)
            );

        for (const tile of tiles[row]) {
          const start = xs[row] + tile.left;

          if (
            start + tile.width < -tile.width ||
            start > cut.w + tile.width
          ) {
            continue;
          }

          const deep = Math.max(
            room(row, start),
            room(row, start + tile.width)
          );

          const scale =
            (deep +
              BLEED +
              leanShift * deep * cut.slope) /
            least[row];

          if (Math.abs(scale - tile.scale) < 0.0005) {
            continue;
          }

          tile.scale = scale;
          tile.media.style.transform = `scale(${scale})`;
        }
      });

      const needsMotion =
        Math.abs(state.target - state.offset) > 0.15 ||
        Math.abs(state.skew) > 0.01 ||
        (!mobile && !reduced);

      if (needsMotion && onScreen && state.visible) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (running || !onScreen || !state.visible) return;

      running = true;
      then = performance.now();

      frame = requestAnimationFrame(tick);
    };

    const watch = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;

        if (onScreen) {
          state.lastScroll = window.scrollY;
          wake();
        } else {
          cancelAnimationFrame(frame);
          running = false;
        }
      },
      { rootMargin: "100px" }
    );

    watch.observe(el);

    const onWheel = (e) => {
      if (!settings.current.wheel) return;

      e.preventDefault();

      const unit =
        e.deltaMode === 1
          ? 16
          : e.deltaMode === 2
            ? el.clientHeight
            : 1;

      push(
        (e.deltaY + e.deltaX) *
          unit *
          settings.current.speed
      );

      wake();
    };

    const onDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;

      state.drag = {
        x: e.clientX,
        start: state.target,
        moved: false,
      };

      wake();
    };

    const onMove = (e) => {
      const d = state.drag;
      if (!d) return;

      const dx = e.clientX - d.x;

      if (!d.moved && Math.abs(dx) > 8) {
        d.moved = true;

        if (e.pointerType === "mouse") {
          el.setPointerCapture(e.pointerId);
        }
      }

      if (d.moved) {
        push(d.start - dx - state.target);
        wake();
      }
    };

    const onUp = (e) => {
      const d = state.drag;
      state.drag = null;

      if (
        e.pointerType === "mouse" &&
        el.hasPointerCapture(e.pointerId)
      ) {
        el.releasePointerCapture(e.pointerId);
      }

      if (d?.moved) {
        const preventClick = (c) => c.preventDefault();

        el.addEventListener("click", preventClick, {
          capture: true,
          once: true,
        });
      }

      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;

      for (const video of el.querySelectorAll("video")) {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }

      if (state.visible) {
        state.lastScroll = window.scrollY;
        wake();
      } else {
        cancelAnimationFrame(frame);
        running = false;
      }
    });

    io.observe(el);

    const onScroll = () => {
      if (!mobile) {
        wake();
        return;
      }

      if (onScreen && state.visible) {
        push((window.scrollY - state.lastScroll) * settings.current.speed);
        state.lastScroll = window.scrollY;
        wake();
      }
    };

    const onResize = () => {
      layout();
      wake();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });

    ro.observe(el);

    wake();

    return () => {
      cancelAnimationFrame(frame);

      watch.disconnect();
      io.disconnect();
      ro.disconnect();

      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [reduced]);

  return (
    <div
      ref={root}
      data-lenis-prevent
      className={`relative isolate touch-pan-y overflow-hidden select-none ${className ?? ""}`}
      style={{
        opacity: ready ? 1 : 0,
        transition: "opacity .8s ease",
        contain: "layout paint",
      }}
    >
      <Row items={top} place="top" tileWidth={tileWidth} gap={gap} />
      <Row items={bottom} place="bottom" tileWidth={tileWidth} gap={gap} />

      {children && (
        <div className="pointer-events-none absolute inset-0 z-30 [&_a,&_button]:pointer-events-auto">
          {children}
        </div>
      )}
    </div>
  );
}

function Row({ items, place, tileWidth, gap }) {
  const box = useRef(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const el = box.current;
    if (!el) return;

    const update = () => {
      const set = el.querySelector("[data-track] > *");

      if (!set?.offsetWidth) return;

      setCopies(
        Math.max(2, Math.ceil(el.offsetWidth / set.offsetWidth) + 1)
      );
    };

    const ro = new ResizeObserver(update);

    ro.observe(el);
    update();

    return () => ro.disconnect();
  }, []);

  const bottom = place === "bottom";

  return (
    <div ref={box} data-row className="absolute inset-0">
      <div
        data-track
        className={`absolute left-0 flex w-max will-change-transform ${
          bottom ? "bottom-0 origin-bottom" : "top-0 origin-top"
        }`}
      >
        {Array.from({ length: copies }, (_, c) => (
          <div
            key={c}
            aria-hidden={c > 0 || undefined}
            className="flex h-full shrink-0"
          >
            {items.map((it, i) => (
              <Tile
                key={i}
                item={it}
                bottom={bottom}
                width={tileWidth}
                gap={gap}
                hidden={c > 0}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Tile({ item: it, bottom, width, gap, hidden }) {
  const fit =
    `absolute left-1/2 w-full max-w-none -translate-x-1/2 object-cover object-top ${
      bottom ? "bottom-0 origin-bottom" : "top-0 origin-top"
    }`;

  const media = it.video ? (
    <video
      src={it.src}
      poster={it.poster}
      muted
      loop
      playsInline
      preload="metadata"
      className={fit}
    />
  ) : (
    <img
      src={it.src}
      alt={hidden ? "" : it.alt ?? it.title ?? ""}
      draggable={false}
      decoding="async"
      loading="lazy"
      className={fit}
    />
  );

  const label = (it.title || it.meta) && (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-3 rounded-md border border-[#C7A15A]/30 bg-[#123C56]/90 px-2 py-1.5 text-[#F8F5EC] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 ${
        bottom ? "bottom-3" : "top-3"
      }`}
    >
      {it.title && (
        <span className="block text-[12px] leading-[14px] font-extrabold whitespace-nowrap uppercase tracking-wide">
          {it.title}
        </span>
      )}

      {it.meta && (
        <span className="mt-0.5 block text-[10px] leading-[12px] font-medium whitespace-nowrap uppercase tracking-wider text-[#C7A15A]">
          {it.meta}
        </span>
      )}
    </div>
  );

  const body = (
    <>
      {media}
      {label}
    </>
  );

  const tileProps = {
    "data-tile": "",
    style: { width, marginRight: gap || -1 },
    className:
      "group relative block h-full shrink-0 overflow-hidden bg-[#123C56]",
  };

  return it.href && !hidden ? (
    <a
      href={it.href}
      {...tileProps}
      draggable={false}
      aria-label={it.title ?? it.alt}
    >
      {body}
    </a>
  ) : (
    <div {...tileProps}>{body}</div>
  );
}

export default CounterStrips;
