
'use client'

import { useEffect, useRef, useState } from 'react'

const STRIPS = 7

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap&subset=greek'

const DEFAULT_CARDS = [
  {
    name: 'Χορευτικά Τμήματα',
    role: 'Κρητικοί χοροί για παιδιά και ενήλικες',
    place: 'Αρχάριοι · Προχωρημένοι',
    photo: '/images/1.png',
  },
  {
    name: 'Χορευτική Παράδοση',
    role: 'Χοροί Πόντου · Γυναικείος ατομικός χορός',
    place: 'Παράδοση χωρίς σύνορα',
    photo: '/images/8.png',
  },
  {
    name: 'Μουσική',
    role: 'Μαθήματα μουσικών οργάνων',
    place: 'Η μουσική μας παράδοση',
    photo: '/images/4.png',
  },
]

const POSE = [
  { x: -1.08, y: 0.1, z: -60, rz: -16, ry: 22, curl: 7 },
  { x: 0, y: -0.02, z: 0, rz: -4, ry: 4, curl: -6 },
  { x: 1.02, y: -0.16, z: 60, rz: 12, ry: -20, curl: 8 },
]

const CSS = `
.wch-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  container-type: size;
  background: var(--wch-field);
  color: var(--wch-type);
  font-family: 'Manrope', sans-serif;
  isolation: isolate;
}

.wch-root *,
.wch-root *::before,
.wch-root *::after {
  box-sizing: border-box;
}

.wch-root img {
  max-width: none;
  display: block;
}

.wch-top {
  position: absolute;
  top: calc(var(--wch-nav) + clamp(10px,1.8cqh,18px));
  left: var(--wch-g);
  right: var(--wch-g);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  font-size: 12px;
  z-index: 6;
  color: var(--wch-type);
}

.wch-top nav {
  display: flex;
  gap: 20px;
}

.wch-top a {
  color: inherit;
  text-decoration: none;
  opacity: .8;
  transition: opacity .2s ease;
}

.wch-top a:hover {
  opacity: 1;
}

.wch-mark {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(var(--wch-nav) + clamp(10px,1.8cqh,18px) + 26px);
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.wch-line {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.wch-line text {
  font-family: 'Manrope', sans-serif;
  font-weight: 800;
  letter-spacing: -0.07em;
  fill: var(--wch-type);
}

.wch-slam {
  animation: wch-slam 1s cubic-bezier(.16,.84,.3,1) both;
  animation-delay: var(--d,0s);
}

.wch-narrow {
  display: none;
}

.wch-stage {
  position: absolute;
  left: 0;
  right: 0;
  top: var(--wch-ct);
  height: var(--wch-ch);
  z-index: 3;
  perspective: 1200px;
  perspective-origin: 50% 30%;
}

.wch-shadows {
  position: absolute;
  inset: 0;
  z-index: 2;
  filter: blur(var(--wch-blur));
  opacity: .42;
  mix-blend-mode: multiply;
  pointer-events: none;
  will-change: transform;
  transform: translate(
    calc(var(--wch-px) * -22px + 3cqw),
    calc(var(--wch-py) * -10px + 4.6cqh)
  ) skewX(-14deg);
}

.wch-fan {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  will-change: transform;
  transform:
    rotateX(calc(18deg + var(--wch-py) * -5deg))
    rotateY(calc(var(--wch-px) * 9deg));
}

.wch-shadows .wch-fan {
  transform: rotateX(18deg);
}

.wch-slot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--wch-cw);
  height: calc(var(--wch-cw) * 1.32);
  transform-style: preserve-3d;
}

.wch-ghost {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  animation: wch-fly 1.5s cubic-bezier(.2,.75,.25,1) both;
  animation-delay: var(--d,0s);
}

.wch-shadows .wch-ghost {
  animation-name: wch-fly-s;
}

.wch-bob {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  animation: wch-bob 7s ease-in-out infinite;
  animation-delay: var(--b,0s);
}

.wch-root:not(.wch-ready) .wch-slam,
.wch-root:not(.wch-ready) .wch-ghost,
.wch-root:not(.wch-ready) .wch-bob,
.wch-root:not(.wch-ready) .wch-in {
  animation-play-state: paused;
}

.wch-strip {
  position: absolute;
  top: 0;
  height: 100%;
  width: calc(var(--wch-cw) / ${STRIPS} + .6px);
  transform-style: preserve-3d;
  transform-origin: 0 50%;
}

.wch-face {
  position: absolute;
  top: 0;
  height: 100%;
  width: var(--wch-cw);
  background: #123C56;
  color: #ffffff;
  overflow: hidden;
  backface-visibility: hidden;
}

.wch-clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.wch-shadows .wch-face {
  background: #123C56;
}

.wch-shadows .wch-face > * {
  display: none;
}

.wch-name {
  position: absolute;
  left: 9%;
  top: 7%;
  right: 9%;
  font-weight: 700;
  font-size: calc(var(--wch-cw) * .105);
  line-height: 1.02;
  letter-spacing: -.04em;
}

.wch-rule {
  position: absolute;
  left: 9%;
  right: 9%;
  top: 47%;
  height: 1px;
  background: rgba(255,255,255,.18);
}

.wch-role {
  position: absolute;
  left: 9%;
  top: 36%;
  right: 7%;
  font-size: calc(var(--wch-cw) * .05);
  line-height: 1.3;
  color: rgba(243,241,238,.7);
}

.wch-role b {
  display: block;
  font-weight: 600;
  color: #ffffff;
}

.wch-photo {
  position: absolute;
  right: 9%;
  top: 52%;
  width: 52%;
  aspect-ratio: 1;
  overflow: hidden;
  background: #222;
}

.wch-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wch-foot {
  position: absolute;
  left: var(--wch-g);
  right: var(--wch-g);
  bottom: clamp(12px,2.4cqh,24px);
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  z-index: 6;
}

.wch-note {
  margin: 0;
  max-width: 390px;
  font-size: clamp(11px,1.55cqh,13px);
  line-height: 1.6;
  color: var(--wch-type);
  font-weight: 500;
}

.wch-cta {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 46px;
  padding: 0 10px 0 18px;
  background: #9E2638;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: transform .25s;
  white-space: nowrap;
}

.wch-cta i {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 50%;
  font-style: normal;
  transition: transform .25s;
}

.wch-cta:hover {
  transform: translateY(-2px);
}

.wch-cta:hover i {
  transform: rotate(-45deg);
}

.wch-in {
  animation: wch-rise .9s cubic-bezier(.2,.7,.2,1) both;
  animation-delay: var(--d,0s);
}

@keyframes wch-slam {
  0% {
    opacity: 0;
    transform: translateY(34%) scaleY(1.18);
    clip-path: inset(100% 0 0 0);
  }
  60% {
    opacity: 1;
  }
  100% {
    opacity: 1;
    transform: none;
    clip-path: inset(0 0 0 0);
  }
}

@keyframes wch-fly {
  0% {
    opacity: 0;
    transform: translate3d(0,60%,-500px) rotateZ(-30deg);
    filter: blur(10px);
  }
  45% {
    opacity: .35;
    filter: blur(6px);
  }
  100% {
    opacity: 1;
    transform: none;
    filter: none;
  }
}

@keyframes wch-fly-s {
  0% {
    opacity: 0;
    transform: translate3d(0,60%,-500px) rotateZ(-30deg);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}

@keyframes wch-bob {
  0%,100% {
    transform: translate3d(0,0,0) rotateZ(0);
  }
  50% {
    transform: translate3d(0,-2.2%,18px) rotateZ(.8deg);
  }
}

@keyframes wch-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@container (max-aspect-ratio:1/1) {
  .wch-wide {
    display: none;
  }

  .wch-narrow {
    display: block;
  }

  .wch-stage {
    --wch-cw: min(28cqw,24cqh);
    top: calc(27cqh + var(--wch-nav)) !important;
    height: 46cqh;
  }
}

@container (max-width:640px) {
  .wch-note {
    display: none;
  }
}

@media (prefers-reduced-motion:reduce) {
  .wch-slam,
  .wch-ghost,
  .wch-bob,
  .wch-in {
    animation: none;
  }
}
`

function Card({ c, i }) {
  const sw = 'calc(var(--wch-cw) / ' + STRIPS + ')'
  const pose = POSE[i % POSE.length]

  let inner = null

  for (let s = STRIPS - 1; s >= 0; s--) {
    inner = (
      <div
        className="wch-strip"
        style={{
          left: s === 0 ? 0 : sw,
          transform:
            s === 0
              ? 'rotateY(' + -pose.curl * 1.5 + 'deg)'
              : 'rotateY(' + pose.curl + 'deg)',
        }}
      >
        <div className="wch-clip">
          <div
            className="wch-face"
            style={{ left: 'calc(' + sw + ' * ' + -s + ')' }}
          >
            <div className="wch-name">{c.name}</div>

            <div className="wch-role">
              <b>{c.role}</b>
              {c.place}
            </div>

            <div className="wch-rule" />

            <div className="wch-photo">
              <img
                src={c.photo}
                alt={c.name}
                width="420"
                height="420"
                draggable="false"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {inner}
      </div>
    )
  }

  return inner
}

function Fan({ cards, delay }) {
  return (
    <div className="wch-fan">
      {cards.map((c, i) => {
        const p = POSE[i % POSE.length]

        return (
          <div
            key={c.name + i}
            className="wch-slot"
            style={{
              transform:
                'translate(-50%,-50%) translate3d(calc(var(--wch-cw) * ' +
                p.x +
                '),calc(var(--wch-cw) * ' +
                p.y +
                '),' +
                p.z +
                'px) rotateZ(' +
                p.rz +
                'deg) rotateY(' +
                p.ry +
                'deg)',
            }}
          >
            <div
              className="wch-ghost"
              style={{ '--d': delay + i * 0.16 + 's' }}
            >
              <div
                className="wch-bob"
                style={{ '--b': -i * 2.1 + 's' }}
              >
                <Card c={c} i={i} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Ασφαλές Line: δεν σπάει αν λείπει ή είναι κενό το text.
function Line({ text, d }) {
  const safeText = String(text ?? '')
  const fs = 200
  const w = Math.max(1, Math.round(safeText.length * fs * 0.52))
  const h = Math.round(fs * 0.72)

  if (!safeText.trim()) return null

  return (
    <svg
      className="wch-line wch-slam"
      style={{ '--d': d + 's' }}
      viewBox={'0 0 ' + w + ' ' + h}
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
    >
      <text
        x="0"
        y={Math.round(fs * 0.7)}
        fontSize={fs}
        textLength={w}
        lengthAdjust="spacingAndGlyphs"
      >
        {safeText}
      </text>
    </svg>
  )
}

export default function WordmarkCardHero({
  word = 'ΑΠΟ ΤΙΣ ΡΙΖΕΣ ΣΤΟ ΜΕΛΛΟΝ',
  lines = ['ΑΠΟ ΤΙΣ ΡΙΖΕΣ', 'ΣΤΟ ΜΕΛΛΟΝ'],
  cards = DEFAULT_CARDS,

  note = 'Από το 1949, η Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης» διατηρεί ζωντανή την κρητική παράδοση, τον χορό, τη μουσική και τον πολιτισμό.',

  ctaLabel = 'Γίνε μέλος',
  ctaHref = '/epikoinonia',

  field = '#F8F5EC',
  type = '#123C56',

  height = '100svh',
  className = '',
}) {
  const rootRef = useRef(null)
  const [ready, setReady] = useState(false)

  // Ασφαλείς γραμμές για την εμφάνιση σε κινητά.
  const mobileLines =
    Array.isArray(lines) && lines.length
      ? lines.filter((line) => line != null && String(line).trim() !== '')
      : [word]

  // Περιμένει γραμματοσειρά και εικόνες πριν ξεκινήσουν τα animations.
  useEffect(() => {
    let cancelled = false

    const fontP = document.fonts
      ? document.fonts.load(
          '800 200px "Manrope"',
          word
        )
      : Promise.resolve()

    const imgP = cards.map(
      (c) =>
        new Promise((res) => {
          const im = new Image()
          im.src = c.photo

          if (im.decode) im.decode().then(res, res)
          else im.onload = im.onerror = res
        })
    )

    const timeout = new Promise((res) => setTimeout(res, 2500))

    Promise.race([Promise.all([fontP, ...imgP]), timeout]).then(() => {
      if (cancelled) return

      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!cancelled) setReady(true)
        })
      )
    })

    return () => {
      cancelled = true
    }
  }, [cards, word])

  // Ελαφριά κίνηση των καρτών ανάλογα με τη θέση του δείκτη.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    let raf = 0
    let visible = true

    const tick = () => {
      raf = 0

      x += (tx - x) * 0.06
      y += (ty - y) * 0.06

      root.style.setProperty('--wch-px', x.toFixed(4))
      root.style.setProperty('--wch-py', y.toFixed(4))

      if (
        visible &&
        (Math.abs(tx - x) > 0.0005 ||
          Math.abs(ty - y) > 0.0005)
      ) {
        raf = requestAnimationFrame(tick)
      }
    }

    const kick = () => {
      if (!raf && visible) {
        raf = requestAnimationFrame(tick)
      }
    }

    const move = (e) => {
      const r = root.getBoundingClientRect()

      if (!r.width || !r.height) return

      tx = ((e.clientX - r.left) / r.width) * 2 - 1
      ty = ((e.clientY - r.top) / r.height) * 2 - 1

      kick()
    }

    const leave = () => {
      tx = 0
      ty = 0
      kick()
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting

      if (visible) kick()
      else if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })

    io.observe(root)

    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', leave)

    return () => {
      io.disconnect()
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)

      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const vars = {
    height: typeof height === 'number' ? height + 'px' : height,

    '--wch-nav': 'clamp(56px, 9cqh, 84px)',
    '--wch-field': field,
    '--wch-type': type,
    '--wch-g': 'clamp(14px, 2.4cqw, 36px)',
    '--wch-cw': 'clamp(120px, min(17cqw, 30cqh), 300px)',
    '--wch-ct': 'calc(14cqh + var(--wch-nav))',
    '--wch-ch': 'calc(68cqh - var(--wch-nav) * .6)',
    '--wch-blur': 'clamp(6px, 1.2cqw, 16px)',
    '--wch-px': '0',
    '--wch-py': '0',
  }

  return (
    <section
      id="arxikh"
      ref={rootRef}
      className={'wch-root ' + (ready ? 'wch-ready ' : '') + className}
      style={vars}
      aria-label={word}
      lang="el"
    >
      <link rel="stylesheet" href={FONT_HREF} />
      <style>{CSS}</style>

      <div className="wch-top wch-in" style={{ '--d': '0.1s' }}>
        <span>Ένωση Κρητών Κορινθίας «Ο Ψηλορείτης»</span>
        <span>ΑΠΟ ΤΟ 1949</span>
      </div>

      <h1 className="wch-mark" style={{ margin: 0 }}>
        <span className="wch-wide">
          <Line text={word} d={1.25} />
        </span>

        <span className="wch-narrow">
          {mobileLines.map((line, index) => (
            <Line
              key={index}
              text={line}
              d={1.25 + index * 0.25}
            />
          ))}
        </span>

        <span
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clip: 'rect(0 0 0 0)',
          }}
        >
          {word}
        </span>
      </h1>

      <div className="wch-shadows" aria-hidden="true">
        <div className="wch-stage" style={{ top: 'var(--wch-ct)' }}>
          <Fan cards={cards} delay={2.05} />
        </div>
      </div>

      <div className="wch-stage">
        <Fan cards={cards} delay={2.05} />
      </div>

      <div className="wch-foot">
        <p className="wch-note wch-in" style={{ '--d': '2.9s' }}>
          {note}
        </p>

        <a
          className="wch-cta wch-in"
          style={{ '--d': '3.1s' }}
          href={ctaHref}
        >
          {ctaLabel}
          <i aria-hidden="true">→</i>
        </a>
      </div>
    </section>
  )
}
