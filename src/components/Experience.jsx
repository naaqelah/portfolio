import { useEffect, useRef, useState } from 'react'
import { experience, profile } from '../data'
import { ScrollTrigger, gsap, scrollTo, useGSAP } from '../lib/motion'

const { entries, labels } = experience
const rows = Object.keys(labels)

/** The competition's logo, or its initials in a black tile. */
const Mark = ({ entry, className = '', text }) =>
  entry.logo ? (
    <img src={entry.logo} alt="" className={className} />
  ) : (
    <span aria-hidden className={`grid place-items-center rounded-[28%] bg-ink font-semibold tracking-[-0.05em] text-paper ${text} ${className}`}>{entry.initials}</span>
  )

/** All competitions stacked in one grid cell, with only the active one visible. */
const Swap = ({ active, i = 0, className = '', children }) => (
  <div className={`swap ${className}`} style={{ '--i': i }}>
    {entries.map((c, n) => (
      <div key={c.name} data-on={n === active} data-past={n < active} aria-hidden={n !== active}>{children(c)}</div>
    ))}
  </div>
)

const Rows = ({ active, itemRef }) => (
  <dl className="flex flex-col gap-2.5 [@media(max-height:760px)]:gap-1.5">
    {rows.map((key, i) => (
      <div key={key} ref={itemRef?.(i)} className="rounded-[18px] bg-white px-4 py-2.5 lg:[@media(max-height:760px)]:py-1.5">
        <dt className="text-[13px] text-soft">{labels[key]}</dt>
        <dd className="mt-0.5 leading-snug">
          <Swap active={active} i={i}>{(c) => c[key]}</Swap>
        </dd>
      </div>
    ))}
  </dl>
)

const Title = ({ className = '' }) => (
  <h2 id="exp-title" className={`headline ${className}`}>
    {experience.title[0]}
    <span className="block text-faint">{experience.title[1]}</span>
  </h2>
)

const DottedRing = ({ className = '' }) => (
  <svg aria-hidden viewBox="0 0 100 100" className={`spin-slow absolute ${className}`}>
    <circle cx="50" cy="50" r="48" fill="none" stroke="#0e0e0f" strokeWidth="1" strokeLinecap="round" strokeDasharray="0.01 4.18" />
    <circle cx="50" cy="50" r="43.500" fill="none" stroke="#8a898b" strokeWidth=".8" strokeLinecap="round" strokeDasharray="0.01 5.46" />
  </svg>
)

/** Desktop: pinned diagram. Details, curved lines, portrait, competition mark. */
function Diagram() {
  const root = useRef(null)
  const stage = useRef(null)
  const face = useRef(null)
  const mark = useRef(null)
  const rowEls = useRef([])
  const progress = useRef(null)
  const trigger = useRef(null)
  const [active, setActive] = useState(0)
  const [lines, setLines] = useState([])

  useGSAP(
    () => {
      trigger.current = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (s) => {
          gsap.set(progress.current, { scaleX: s.progress })
          setActive(Math.min(entries.length - 1, Math.floor(s.progress * entries.length)))
        },
      })
    },
    { scope: root },
  )

  // Measure the layout and draw the connectors to fit it
  useEffect(() => {
    const draw = () => {
      const box = stage.current.getBoundingClientRect()
      const at = (el) => {
        const r = el.getBoundingClientRect()
        return { l: r.left - box.left, r: r.right - box.left, y: r.top - box.top + r.height / 2 }
      }
      const f = at(face.current)
      const m = at(mark.current)
      const curves = rowEls.current.map((el) => {
        const a = at(el)
        const x1 = a.r + 8
        const x2 = f.l - 10
        const mid = x1 + (x2 - x1) * 0.55
        return `M${x1} ${a.y}C${mid} ${a.y} ${mid} ${f.y} ${x2} ${f.y}`
      })
      setLines([...curves, `M${f.r + 10} ${f.y}L${m.l - 34} ${f.y}`])
    }
    const ro = new ResizeObserver(draw)
    ro.observe(stage.current)
    rowEls.current.forEach((el) => ro.observe(el))
    return () => ro.disconnect()
  }, [])

  // A dark pulse runs along the lines each time the competition changes
  useGSAP(
    () => {
      if (!lines.length) return
      gsap.timeline()
        .fromTo('[data-pulse]:not(:last-of-type)', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.05, ease: 'power2.inOut' })
        .fromTo('[data-pulse]:last-of-type', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 0.6)
    },
    { scope: stage, dependencies: [active, lines], revertOnUpdate: false },
  )

  const goTo = (i) => {
    const { start, end } = trigger.current
    scrollTo(start + ((end - start) * (i + 0.5)) / entries.length)
  }

  return (
    <section ref={root} id="experience" tabIndex={-1} aria-labelledby="exp-title" style={{ height: `${entries.length * 90}vh` }}>
      <div className="sticky top-0 flex h-svh min-h-[660px] flex-col px-8 pt-[12svh] pb-8 [@media(max-height:760px)]:pb-3">
        <Title className="text-center" />
        <div ref={stage} className="relative mx-auto my-auto grid w-full max-w-[1240px] grid-cols-[minmax(320px,400px)_1fr_auto_1fr_220px] items-center">
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" strokeWidth="1.5" strokeLinecap="round">
            {lines.map((d, i) => <path key={i} d={d} stroke="#cfcdcc" />)}
            <g stroke="#0e0e0f">
              {lines.map((d, i) => <path key={i} data-pulse d={d} pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />)}
            </g>
          </svg>
          <Rows active={active} itemRef={(i) => (el) => { rowEls.current[i] = el }} />
          <span />
          <div ref={face} className="relative size-[clamp(150px,13vw,196px)]">
            <DottedRing className="inset-0" />
            <img src={profile.avatar} alt="" className="absolute inset-[13%] size-[74%] rounded-full object-cover" />
          </div>
          <span />
          <div ref={mark}>
            <Swap active={active} className="justify-items-center text-center">
              {(c) => (
                <>
                  <Mark entry={c} className="mx-auto size-28" text="text-[2.6rem]" />
                  <p className="mt-5 text-2xl font-semibold tracking-[-0.045em]">{c.name}</p>
                  <p className="text-soft">{c.result}</p>
                </>
              )}
            </Swap>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[1240px]">
          <div className="h-[2px] rounded-full bg-line"><div ref={progress} className="h-full origin-left scale-x-0 rounded-full bg-ink" /></div>
          <ul className="mt-1 grid" style={{ gridTemplateColumns: `repeat(${entries.length}, 1fr)` }}>
            {entries.map((c, i) => (
              <li key={c.name}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === active ? 'true' : undefined} className={`min-h-11 text-[15px] transition-colors ${i === active ? 'font-medium text-ink' : 'text-soft hover:text-ink'}`}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Phone and tablet: swipeable logo tabs with the details below. Also the reduced-motion layout. */
function Tabs() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])

  const select = (i) => {
    setActive(i)
    const el = tabs.current[i]
    el.parentElement.scrollTo({ left: el.offsetLeft - 60, behavior: 'smooth' })
  }
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = (active + step + entries.length) % entries.length
    select(next)
    tabs.current[next].focus()
  }

  return (
    <section id="experience" tabIndex={-1} aria-labelledby="exp-title" className="mx-auto max-w-[680px] pt-20 pb-20">
      <Title className="px-4" />
      <div role="tablist" aria-label="Competitions" onKeyDown={onKeyDown} className="relative mt-6 flex gap-2.5 overflow-x-auto px-4 py-1 [scrollbar-width:none]">
        {entries.map((c, i) => (
          <button
            key={c.name}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-controls="exp-panel"
            aria-selected={i === active}
            aria-label={c.name}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={`grid size-[72px] shrink-0 place-items-center rounded-[22px] bg-white transition-[box-shadow] duration-300 ${i === active ? 'shadow-[inset_0_0_0_2px_#0e0e0f]' : ''}`}
          >
            <Mark entry={c} className={`size-10 transition-opacity duration-300 ${i === active ? '' : 'opacity-45'}`} text="text-[15px]" />
          </button>
        ))}
      </div>
      <div role="tabpanel" id="exp-panel" aria-labelledby={`tab-${active}`} className="px-4">
        <div className="mt-6 mb-4 flex items-center gap-3">
          <img src={profile.avatar} alt="" className="size-12 rounded-full" />
          <svg aria-hidden className="h-1 min-w-0 flex-1"><line x1="2" y1="2" x2="100%" y2="2" stroke="#0e0e0f" strokeWidth="2.500" strokeLinecap="round" strokeDasharray="0.01 8" /></svg>
          <Swap active={active}>
            {(c) => (
              <span className="flex items-center justify-end gap-2.5 text-lg font-semibold tracking-[-0.035em]">
                <Mark entry={c} className="size-10" text="text-[15px]" />{c.name}
              </span>
            )}
          </Swap>
        </div>
        <Rows active={active} />
      </div>
    </section>
  )
}

export default function Experience({ desktop, reduced }) {
  return desktop && !reduced ? <Diagram /> : <Tabs />
}
