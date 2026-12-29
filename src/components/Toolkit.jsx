import { useRef, useState } from 'react'
import { toolkit } from '../data'
import { ScrollTrigger, clamp, gsap, useGSAP } from '../lib/motion'

const { tools } = toolkit
const icon = (t) => `/tools/${t.icon}.svg`

/** Uneven starting spots, as fractions of the stage from its centre: half left, half right. */
const scatter = [
  [0.27, -0.36], [0.42, -0.27], [0.33, -0.1], [0.45, 0.03], [0.24, 0.12], [0.39, 0.22], [0.28, 0.36], [0.44, 0.4],
  [-0.24, 0.38], [-0.42, 0.36], [-0.32, 0.22], [-0.45, 0.1], [-0.25, 0.03], [-0.38, -0.12], [-0.27, -0.3], [-0.44, -0.33],
]

const Label = ({ className }) => (
  <p className={className}>
    {tools.length} {toolkit.center[0]}
    <span className="block">{toolkit.center[1]}</span>
  </p>
)

/** Desktop: icons start scattered and gather into a ring as you scroll. */
function Ring({ reduced }) {
  const root = useRef(null)
  const stage = useRef(null)
  const [hovered, setHovered] = useState(null)

  useGSAP(
    () => {
      const icons = gsap.utils.toArray('[data-tool]')
      const spokes = gsap.utils.toArray('[data-spoke]')
      const render = (p) => {
        const { offsetWidth: w, offsetHeight: h } = stage.current
        const radius = Math.min(h * 0.41, w * 0.36)
        const inner = radius * 0.52
        const outer = radius - 50
        const turn = (1 - p) * 0.5
        icons.forEach((el, i) => {
          // each icon leaves a little later than the one before it
          const t = gsap.parseEase('power2.inOut')(clamp((p - i * 0.018) / 0.62))
          const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2 + turn * (1 - t)
          const [sx, sy] = scatter[i % scatter.length]
          gsap.set(el, {
            x: gsap.utils.interpolate(sx * w, Math.cos(a) * radius, t),
            y: gsap.utils.interpolate(sy * h, Math.sin(a) * radius, t),
            scale: gsap.utils.interpolate(i % 3 === 0 ? 1.35 : i % 3 === 1 ? 1.1 : 0.95, 1, t),
          })
          const reach = clamp((p - 0.45 - i * 0.012) / 0.3)
          const s = (i / tools.length) * Math.PI * 2 - Math.PI / 2
          const end = inner + (outer - inner) * reach
          gsap.set(spokes[i], {
            attr: { x1: Math.cos(s) * inner, y1: Math.sin(s) * inner, x2: Math.cos(s) * end, y2: Math.sin(s) * end },
            opacity: reach > 0 ? 1 : 0,
          })
        })
      }
      if (reduced) {
        const ro = new ResizeObserver(() => render(1))
        ro.observe(stage.current)
        return () => ro.disconnect()
      }
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (s) => render(s.progress),
        onRefresh: (s) => render(s.progress),
      })
      render(0)
      gsap.from('[data-tool] > *', {
        scale: 0, autoAlpha: 0, duration: 0.7, stagger: 0.03, ease: 'back.out(1.6)',
        scrollTrigger: { trigger: root.current, start: 'top 45%' },
      })
    },
    { scope: root },
  )

  const tool = hovered === null ? null : tools[hovered]

  return (
    <section ref={root} id="toolkit" tabIndex={-1} aria-labelledby="kit-title" style={{ height: reduced ? undefined : '280vh' }}>
      <div className="sticky top-0 h-svh min-h-[660px] overflow-clip">
        <h2 id="kit-title" className="absolute inset-x-0 top-[11svh] text-center text-[1.6rem] font-semibold tracking-[-0.045em]">
          {toolkit.title[0]} <span className="text-faint">{toolkit.title[1]}</span>
        </h2>
        <div ref={stage} className="absolute inset-x-0 top-[17svh] bottom-[3svh]">
          <svg aria-hidden className="absolute top-1/2 left-1/2 size-px overflow-visible" stroke="#0e0e0f" strokeWidth="2.500" strokeLinecap="round" strokeDasharray="0.01 8">
            {tools.map((t) => <line key={t.name} data-spoke x1="0" y1="0" x2="0" y2="0" />)}
          </svg>
          <div aria-live="polite" className="absolute top-1/2 left-1/2 w-60 -translate-1/2 text-center">
            {tool ? (
              <>
                <p className="text-[1.7rem] leading-tight font-semibold tracking-[-0.045em]">{tool.name}</p>
                <p className="mx-auto mt-1 max-w-[24ch] leading-snug text-soft">{tool.note}</p>
              </>
            ) : (
              <Label className="text-[2rem] leading-[1.05] font-semibold tracking-[-0.05em]" />
            )}
          </div>
          <ul>
            {tools.map((t, i) => (
              <li key={t.name} data-tool className="absolute top-1/2 left-1/2 -mt-10 -ml-10 size-20 will-change-transform">
                <button
                  type="button"
                  aria-label={`${t.name}: ${t.note}`}
                  onPointerEnter={() => setHovered(i)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className="group flex size-full flex-col items-center justify-center gap-1.5 rounded-2xl"
                >
                  <img src={icon(t)} alt="" className="size-10 transition-transform duration-300 ease-out-soft group-hover:scale-125" />
                  <span className="text-[13px] whitespace-nowrap text-soft">{t.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Phone and tablet: two orbits of tools and a card for the one you tap. */
function Cloud({ reduced }) {
  const root = useRef(null)
  const [picked, setPicked] = useState(0)
  const outerCount = Math.ceil(tools.length * 0.62)
  const tool = tools[picked]

  useGSAP(
    () => {
      const els = gsap.utils.toArray('[data-tool]')
      const render = (turn) => {
        const w = root.current.querySelector('[data-cloud]').offsetWidth
        els.forEach((el, i) => {
          const outer = i < outerCount
          const n = outer ? outerCount : tools.length - outerCount
          const a = ((outer ? i : i - outerCount) / n) * Math.PI * 2 + (outer ? turn : -turn * 1.4) - Math.PI / 2
          const r = w * (outer ? 0.425 : 0.245)
          gsap.set(el, { x: Math.cos(a) * r, y: Math.sin(a) * r })
        })
      }
      render(0)
      if (reduced) return
      ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: (s) => render(s.progress * 1.8 - 0.9), onRefresh: (s) => render(s.progress * 1.8 - 0.9) })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="toolkit" tabIndex={-1} aria-labelledby="kit-title" className="mx-auto max-w-[560px] px-4 pt-20 pb-20">
      <h2 id="kit-title" className="headline">
        {toolkit.title[0]}
        <span className="block text-faint">{toolkit.title[1]}</span>
      </h2>
      <div data-cloud className="relative mt-5 aspect-square w-full">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0" fill="none" stroke="#c4c2c1" strokeWidth=".5" strokeLinecap="round" strokeDasharray=".01 2">
          <circle cx="50" cy="50" r="42.500" /><circle cx="50" cy="50" r="24.500" />
        </svg>
        <p className="absolute top-1/2 left-1/2 -translate-1/2 text-center text-[2.4rem] leading-none font-semibold tracking-[-0.05em]">
          {tools.length}
          <span className="mt-1 block text-[13px] leading-tight font-normal tracking-[-0.01em] text-soft">{toolkit.center[0]}<br />{toolkit.center[1]}</span>
        </p>
        <ul>
          {tools.map((t, i) => (
            <li key={t.name} data-tool className="absolute top-1/2 left-1/2 -mt-6 -ml-6">
              <button
                type="button"
                aria-label={t.name}
                aria-pressed={i === picked}
                onClick={() => setPicked(i)}
                className={`grid size-12 place-items-center rounded-2xl bg-white transition-[box-shadow,transform] duration-300 ${i === picked ? 'scale-110 shadow-[inset_0_0_0_2px_#0e0e0f]' : ''}`}
              >
                <img src={icon(t)} alt="" className="size-6" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div aria-live="polite" className="mt-4 flex items-center gap-4 rounded-[24px] bg-ink p-3 text-paper">
        <span className="grid size-16 shrink-0 place-items-center rounded-[16px] bg-white"><img src={icon(tool)} alt="" className="size-8" /></span>
        <p className="min-h-16 leading-snug">
          <span className="text-lg font-semibold tracking-[-0.035em]">{tool.name}</span>
          <span className="ml-2 text-[13px] text-[#a5a4a3]">{tool.kind}</span>
          <span className="block text-[15px] text-[#d2d1d0]">{tool.note}</span>
        </p>
      </div>
    </section>
  )
}

export default function Toolkit({ desktop, reduced }) {
  return desktop ? <Ring reduced={reduced} /> : <Cloud reduced={reduced} />
}
