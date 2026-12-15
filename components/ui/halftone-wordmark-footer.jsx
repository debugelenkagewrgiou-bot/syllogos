"use client"

import * as React from "react"

const PRESETS = {
  /* Βαθύ μπλε του Ψηλορείτη με κρεμ τελίτσες και χρυσό όταν σπρώχνονται. */
  psiloritis: { background: "#123C56", ink: "#F8F5EC", warm: "#C7A15A" },
  /* Αντίστροφη εκδοχή, αν το footer θέλεις σε κρεμ φόντο. */
  cream: { background: "#F8F5EC", ink: "#123C56", warm: "#9E2638" },
}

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
]

const WORD_STACK = '"Fira Sans Extra Condensed", "Arial Narrow", Arial, sans-serif'
const SANS_STACK = 'Inter, ui-sans-serif, system-ui, sans-serif'

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fira+Sans+Extra+Condensed:wght@800&family=Inter:wght@400;500;600&display=swap&subset=greek"

/* ---------- βοηθητικές συναρτήσεις ---------- */

export function hwfHex(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim())
  if (!m) return null
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1]
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

export function hwfRadius(coverage, gap) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage
  return Math.sqrt(c) * gap * 0.56
}

export function hwfStep(x, y, vx, vy, hx, hy, px, py, r) {
  const dx = x - px
  const dy = y - py
  const d2 = dx * dx + dy * dy
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001
    const f = (1 - d / r) * 2.6
    vx += (dx / d) * f
    vy += (dy / d) * f
  }
  vx = (vx + (hx - x) * 0.05) * 0.84
  vy = (vy + (hy - y) * 0.05) * 0.84
  return [x + vx, y + vy, vx, vy]
}

export function hwfWarmth(x, y, hx, hy, span) {
  const d = Math.hypot(x - hx, y - hy)
  return span > 0 ? Math.min(1, d / span) : 0
}

export function hwfFitSize(measured, width) {
  return measured > 0 ? (width / measured) * 100 : 0
}

const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
}
.hwf-root canvas {
  position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none;
  opacity: 0; transition: opacity .9s ease;
}
.hwf-root.hwf-ready canvas { opacity: 1; }
.hwf-top {
  position: relative; z-index: 1; display: grid;
  grid-template-columns: minmax(0, 1.25fr) repeat(3, minmax(0, 1fr));
  gap: 24px; padding: clamp(22px, 3.4vw, 40px) clamp(20px, 3.4vw, 44px) 0;
  font-family: var(--hwf-sans); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; line-height: 1.8;
  opacity: 0; transform: translateY(8px);
  transition: opacity .9s ease .15s, transform .9s cubic-bezier(.2,.7,.2,1) .15s;
}
.hwf-root.hwf-ready .hwf-top { opacity: 1; transform: none; }
.hwf-brand strong { display: block; font-weight: 600; letter-spacing: .08em; }
.hwf-brand span { opacity: .55; }
.hwf-col h3 { margin: 0; font: inherit; opacity: .5; font-weight: 500; }
.hwf-col ul { list-style: none; margin: 0; padding: 0; }
.hwf-col a, .hwf-up {
  color: inherit; text-decoration: none; opacity: .82; background: none; border: 0; padding: 0;
  font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%;
  transition: opacity .25s ease, background-size .35s cubic-bezier(.2,.7,.1,1);
}
.hwf-col a:hover, .hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-col a:focus-visible, .hwf-up:focus-visible { outline: 1px solid currentColor; outline-offset: 3px; opacity: 1; }
.hwf-rule {
  position: relative; z-index: 1; display: flex; justify-content: flex-end; align-items: center; gap: 16px;
  margin: clamp(18px, 2.6vw, 30px) clamp(20px, 3.4vw, 44px) 0; padding-top: 12px;
  border-top: 0.5px solid color-mix(in srgb, var(--hwf-ink) 22%, transparent);
  font-family: var(--hwf-sans); font-size: 11px; letter-spacing: .14em; text-transform: uppercase;
  opacity: 0; transition: opacity .9s ease .3s;
}
.hwf-root.hwf-ready .hwf-rule { opacity: 1; }
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 720px) {
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 18px; }
  .hwf-brand { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-root canvas, .hwf-top, .hwf-rule, .hwf-col a, .hwf-up { transition: none; }
}
`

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
  const colors = { ...(PRESETS[preset] || PRESETS.psiloritis), ...(palette || {}) }
  const rootRef = React.useRef(null)
  const canvasRef = React.useRef(null)
  const [ready, setReady] = React.useState(false)

  const opts = React.useRef({})
  opts.current = { colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark }

  const key = [wordmark, dotGap, crop, grain, fontFamily, fontWeight, colors.background, colors.ink, colors.warm].join("|")

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    /* Φορτώνει τη γραμματοσειρά αν δεν υπάρχει ήδη στη σελίδα. */
    if (!document.getElementById("hwf-fonts")) {
      const link = document.createElement("link")
      link.id = "hwf-fonts"
      link.rel = "stylesheet"
      link.href = FONT_HREF
      document.head.appendChild(link)
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let dpr = 1
    let px = -1e5
    let py = -1e5
    let raf = 0
    let visible = true
    let awake = true
    let started = false
    let alive = true
    let ring = { x: 0, y: 0, t: -1 }
    let dots = new Float32Array(0)
    let count = 0
    let grainTile = null
    const ink = hwfHex(opts.current.colors.ink) || [248, 245, 236]
    const warm = hwfHex(opts.current.colors.warm) || [199, 161, 90]

    const layout = () => {
      const o = opts.current
      const rect = root.getBoundingClientRect()
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)

      const mask = document.createElement("canvas")
      mask.width = w
      mask.height = h
      const m = mask.getContext("2d", { willReadFrequently: true })
      if (!m) return
      const word = o.wordmark || " "
      m.font = o.fontWeight + " 100px " + o.fontFamily
      const fit = hwfFitSize(m.measureText(word).width, w * 1.02)
      m.font = o.fontWeight + " " + fit + "px " + o.fontFamily
      const box = m.measureText(word)
      const cap = box.actualBoundingBoxAscent || fit * 0.72
      const c = Math.max(0, Math.min(0.6, o.crop))
      m.fillStyle = "#000"
      m.textBaseline = "alphabetic"
      m.fillText(word, (w - box.width) / 2, h + cap * c)
      const img = m.getImageData(0, 0, w, h).data

      /* Πιο μικρό βήμα στο κινητό, ώστε το γράμμα να μένει καθαρό. */
      const gap = Math.max(3, w < 640 ? Math.min(o.dotGap, 4) : o.dotGap)
      const cols = Math.ceil(w / gap)
      const rows = Math.ceil(h / gap)
      const tmp = []
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3))
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3))
              sum += img[(y * w + x) * 4 + 3]
            }
          }
          const cov = sum / (9 * 255)
          if (cov < 0.06) continue
          const hx = gx * gap + gap / 2
          const hy = gy * gap + gap / 2
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap))
        }
      }
      dots = new Float32Array(tmp)
      count = tmp.length / 7

      grainTile = document.createElement("canvas")
      grainTile.width = 256
      grainTile.height = 256
      const g = grainTile.getContext("2d")
      if (g) {
        const id = g.createImageData(256, 256)
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255
        }
        g.putImageData(id, 0, 0)
      }
      awake = true
    }

    const draw = (now) => {
      const o = opts.current
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = o.colors.background
      ctx.fillRect(0, 0, w, h)

      const r = o.interactive && !reduced ? Math.max(0, o.radius) : 0
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t
      const ringR = ringAge * 0.9
      let moving = false

      for (let i = 0; i < count; i++) {
        const j = i * 7
        let x = dots[j]
        let y = dots[j + 1]
        let vx = dots[j + 2]
        let vy = dots[j + 3]
        const hx = dots[j + 4]
        const hy = dots[j + 5]

        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x
            const dy = hy - ring.y
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26)
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900)
              vx += (dx / d) * f
              vy += (dy / d) * f
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r)
          x = s[0]
          y = s[1]
          vx = s[2]
          vy = s[3]
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true
          else {
            x = hx
            y = hy
            vx = 0
            vy = 0
          }
          dots[j] = x
          dots[j + 1] = y
          dots[j + 2] = vx
          dots[j + 3] = vy
        }

        const k = hwfWarmth(x, y, hx, hy, 28)
        ctx.fillStyle =
          k > 0.02
            ? "rgb(" +
              Math.round(ink[0] + (warm[0] - ink[0]) * k) + "," +
              Math.round(ink[1] + (warm[1] - ink[1]) * k) + "," +
              Math.round(ink[2] + (warm[2] - ink[2]) * k) + ")"
            : o.colors.ink
        ctx.beginPath()
        ctx.arc(x, y, dots[j + 6], 0, 6.2832)
        ctx.fill()
      }

      if (grainTile && o.grain > 0) {
        ctx.globalAlpha = Math.min(1, o.grain) * 0.09
        ctx.globalCompositeOperation = "overlay"
        const pattern = ctx.createPattern(grainTile, "repeat")
        if (pattern) {
          ctx.fillStyle = pattern
          ctx.fillRect(0, 0, w, h)
        }
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "source-over"
      }

      awake = moving || ringAge < 900 || px > -1e4
    }

    const loop = (now) => {
      raf = 0
      if (!visible) return
      draw(now)
      if (awake) raf = requestAnimationFrame(loop)
    }

    const wake = () => {
      awake = true
      if (!raf && visible) raf = requestAnimationFrame(loop)
    }

    const toLocal = (e) => {
      const b = canvas.getBoundingClientRect()
      return [e.clientX - b.left, e.clientY - b.top]
    }

    const onMove = (e) => {
      if (!opts.current.interactive) return
      const p = toLocal(e)
      px = p[0]
      py = p[1]
      wake()
    }

    const onLeave = () => {
      px = -1e5
      py = -1e5
      wake()
    }

    const onDown = (e) => {
      if (!opts.current.interactive || reduced) return
      if (e.target.closest("a,button")) return
      const p = toLocal(e)
      ring = { x: p[0], y: p[1], t: performance.now() }
      wake()
    }

    /* Ξεκινά μόνο όταν είναι έτοιμη η γραμματοσειρά, ώστε το γράμμα να σχεδιάζεται σωστά με την πρώτη. */
    const start = () => {
      if (!alive || started) return
      started = true
      layout()
      draw(performance.now())
      wake()
      requestAnimationFrame(() => alive && setReady(true))
    }

    const o0 = opts.current
    const fontP = document.fonts
      ? Promise.all([
          document.fonts.load(o0.fontWeight + " 100px " + o0.fontFamily, o0.wordmark),
          document.fonts.load("500 12px Inter", "Ένωση"),
        ]).catch(() => {})
      : Promise.resolve()
    const timeout = new Promise((res) => setTimeout(res, 2500))
    Promise.race([fontP, timeout]).then(start)

    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)
    root.addEventListener("pointerdown", onDown)

    const ro = new ResizeObserver(() => {
      if (!started) return
      layout()
      wake()
    })
    ro.observe(root)

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true
      if (visible) wake()
    })
    io.observe(root)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      root.removeEventListener("pointerdown", onDown)
    }
  }, [key])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      ref={rootRef}
      lang="el"
      className={"hwf-root " + (ready ? "hwf-ready " : "") + className}
      style={{
        height,
        "--hwf-bg": colors.background,
        "--hwf-ink": colors.ink,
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
          <nav className="hwf-col" key={col.title} aria-label={col.title}>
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

      <div className="hwf-rule">
        {backToTop ? (
          <button type="button" className="hwf-up" onClick={toTop}>
            Επιστροφή πάνω ↑
          </button>
        ) : null}
      </div>
    </footer>
  )
}