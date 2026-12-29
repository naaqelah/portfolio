import { useRef, useState } from 'react'
import { work } from '../data'
import { ScrollTrigger, clamp, dwell, gsap, scrollTo, useGSAP } from '../lib/motion'

const { comingSoon } = work
const projects = comingSoon ? [...work.projects, comingSoon] : work.projects

/** Fills the picture area of the coming-soon card */
const Teaser = ({ word, className = '' }) => (
  <div aria-hidden className={`grid place-items-center bg-line [container-type:size] ${className}`}>
    <p className="roll -ml-[0.055em] flex text-[min(33cqw,60cqh)]">
      {[...word].map((letter, i) => (
        <span key={i} className="roll-mask"><span className="roll-letter peek" style={{ '--i': i }}>{letter}</span></span>
      ))}
    </p>
  </div>
)

const Type = ({ children, className = '' }) => (
  <p className={`rounded-full bg-white px-3.5 py-2 text-[15px] leading-none font-medium text-ink ${className}`}>{children}</p>
)

const Tags = ({ tags }) => (
  <ul className="flex flex-wrap gap-1.5 text-[13px]">
    {tags.map((t) => <li key={t} className="rounded-full bg-[#262627] px-3 py-1 text-[#d2d1d0]">{t}</li>)}
  </ul>
)

/** Desktop: the section stays pinned while a column of cards moves past the list of names. */
function Pinned({ onOpen }) {
  const root = useRef(null)
  const trigger = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('[data-card]')
      const names = gsap.utils.toArray('[data-name]')
      gsap.set(names, { yPercent: -50 })
      const render = (progress) => {
        const pos = dwell(progress, projects.length)
        const step = cards[0].offsetHeight + window.innerHeight * 0.045
        cards.forEach((el, i) => {
          const d = i - pos
          const near = 1 - Math.min(1, Math.abs(d))
          gsap.set(el, { y: d * step, scale: 0.92 + 0.08 * near, opacity: 0.28 + 0.72 * near, rotate: d * -1.2 })
        })
        const room = window.innerHeight * 0.43 - 115 // space between the heading and the active name
        names.forEach((el, i) => {
          const d = i - pos
          gsap.set(el, { y: d * 66, x: Math.min(d * d * 7, 70), autoAlpha: d < 0 ? Math.max(0, 1 + (d * 66) / room) : Math.max(0.16 * clamp(6 - d), 1 - d * 0.24) })
        })
        setActive(Math.round(pos))
      }
      trigger.current = ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (s) => render(s.progress),
        onRefresh: (s) => render(s.progress),
      })
      render(0)
    },
    { scope: root },
  )

  const goTo = (i) => {
    const { start, end } = trigger.current
    scrollTo(start + ((end - start) * i) / (projects.length - 1))
  }

  return (
    <section ref={root} id="work" tabIndex={-1} aria-label={work.title} style={{ height: `${projects.length * 85}vh` }}>
      <div className="sticky top-0 h-svh min-h-[620px] overflow-clip">
        <div className="absolute inset-y-0 left-[7vw] flex w-[min(46vw,104svh)] items-center">
          <div className="relative h-[min(68svh,46vw)] w-full">
            {projects.map((p, i) => (
              <article
                key={p.id}
                data-card
                inert={i !== active}
                className="absolute inset-0 flex flex-col rounded-[32px] bg-ink p-3 text-paper will-change-transform"
              >
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-[22px]">
                  {p.word
                    ? <Teaser word={p.word} className="size-full" />
                    : <img src={p.cardImage ?? p.image} alt={p.alt} style={{ objectPosition: p.focus }} className="size-full object-cover" />}
                  <Type className="float-shadow absolute top-4 right-4">{p.type}</Type>
                </div>
                <div className="flex items-end justify-between gap-6 px-4 pt-5 pb-3">
                  <div>
                    <Tags tags={p.tags} />
                    <h3 className="mt-3 text-[1.75rem] leading-none font-semibold tracking-[-0.045em]">{p.name}</h3>
                    <p className="mt-2 text-[#b5b4b3]">{p.summary}</p>
                  </div>
                  <button type="button" onClick={() => (p.word ? scrollTo('#contact') : onOpen(p.id))} className="pill shrink-0 bg-paper text-ink hover:bg-white">{p.button ?? work.button}</button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="absolute top-[14svh] right-8 text-right">
          <h2 className="headline">{work.title}</h2>
          <p className="mt-3 text-lg text-soft">{work.intro}</p>
        </div>

        <ul className="absolute top-[57svh] left-[62vw]">
          {projects.map((p, i) => (
            <li key={p.id} data-name className="absolute">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === active ? 'true' : undefined}
                className={`pill px-6 text-[1.35rem] tracking-[-0.035em] ${i === active ? 'min-h-14 bg-ink text-paper' : 'text-soft hover:text-ink'}`}
              >
                {p.short ?? p.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const picture = 'aspect-[1/1.02] max-h-[max(9rem,calc(100svh-17rem))] w-full sm:aspect-[4/3]'

/** Phone and tablet: cards stick near the top and stack on each other. The picture is capped by window height, or the next card would cover the title. Also the reduced-motion layout. */
function Stack({ onOpen, desktop, reduced }) {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="px-3 pt-24 pb-24 lg:px-8">
      <h2 id="work-title" className="headline px-1">
        {work.mobileTitle[0]}
        <span className="block text-faint">{work.mobileTitle[1]}</span>
      </h2>
      <div className={`mt-7 grid gap-4 ${desktop ? 'grid-cols-2' : 'mx-auto max-w-[620px]'}`}>
        {projects.map((p, i) => (
          <article
            key={p.id}
            className={`relative rounded-[30px] bg-ink p-2.5 text-paper ${reduced ? '' : 'sticky'} ${desktop && p.word ? 'col-span-2' : ''}`}
            style={reduced ? undefined : { top: 72 + i * 9 }}
          >
            <div className="relative overflow-hidden rounded-[22px]">
              {p.word
                ? <Teaser word={p.word} className={picture} />
                : <img src={p.cardImage ?? p.image} alt={p.alt} style={{ objectPosition: p.focus }} loading="lazy" className={`object-cover ${picture}`} />}
              <Type className="absolute top-3 right-3">{p.type}</Type>
            </div>
            <div className="flex items-end justify-between gap-4 px-2.5 pt-4 pb-2.5">
              <div>
                <Tags tags={p.tags} />
                <h3 className="mt-3 text-[1.6rem] leading-none font-semibold tracking-[-0.045em]">{p.name}</h3>
              </div>
              {/* the button covers the whole card, so anywhere is tappable */}
              <button
                type="button"
                aria-label={p.button ?? `${work.button}: ${p.name}`}
                onClick={() => (p.word ? scrollTo('#contact') : onOpen(p.id))}
                className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-ink after:absolute after:inset-0"
              >
                <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3.500 10h13M11 4.500 16.500 10 11 15.500" /></svg>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function Work(props) {
  return props.desktop && !props.reduced ? <Pinned {...props} /> : <Stack {...props} />
}
