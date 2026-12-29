import { useRef } from 'react'
import { testimonials } from '../data'
import { gsap, scrollTo, useGSAP } from '../lib/motion'

const { people } = testimonials
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const cities = new Set(people.map((p) => p.city)).size
const count = words[cities] ?? cities

const Title = () => (
  <div className="text-center">
    <h2 id="people-title" className="headline">
      {testimonials.title[0]}
      <span className="block text-faint">{testimonials.title[1].replace('{count}', count)}</span>
    </h2>
    <p className="mx-auto mt-3 max-w-[34ch] text-balance text-soft max-lg:[@media(max-height:760px)]:hidden lg:max-w-none">{testimonials.intro}</p>
  </div>
)

const Polaroid = ({ p, className = '' }) => (
  <figure className={`bg-white p-3 pb-5 text-left shadow-[0_24px_60px_-24px_rgb(14_14_15/0.45),0_2px_6px_rgb(14_14_15/0.08)] ${className}`}>
    <img src={p.photo} alt="" className="aspect-square w-full object-cover object-[50%_20%] max-lg:[@media(max-height:760px)]:aspect-[16/10]" />
    <blockquote className="mt-4 px-1 text-[1.05rem] leading-snug font-medium tracking-[-0.025em]">“{p.quote}”</blockquote>
    <figcaption className="mt-3 px-1 text-sm leading-snug text-soft">
      <span className="block font-semibold text-ink">{p.name}</span>
      {p.role}
    </figcaption>
  </figure>
)

const Map = ({ children, className = '', ...rest }) => (
  <div {...rest} className={`relative aspect-[1000/419] ${className}`}>
    <img src={testimonials.map} alt="" className="absolute inset-0 size-full" />
    {children}
  </div>
)

const at = ([x, y]) => ({ left: `${x}%`, top: `${y}%` })

function Pin({ p, label = true }) {
  return (
    <div data-pin className="absolute" style={at(p.pin)}>
      <span className="absolute -mt-1.5 -ml-1.5 size-3 rounded-full bg-ink ring-4 ring-paper" />
      {label && <span className="absolute left-3 -translate-y-1/2 rounded-full bg-paper px-1.5 text-sm font-medium whitespace-nowrap">{p.city}</span>}
    </div>
  )
}

/** Desktop: each card pops up large, then shrinks to its place beside the city. */
function DesktopMap() {
  const root = useRef(null)
  const map = useRef(null)
  const tl = useRef(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('[data-card]')
      const lines = gsap.utils.toArray('[data-line]')
      const pins = gsap.utils.toArray('[data-pin] > span:first-child')
      const w = () => map.current.offsetWidth
      const h = () => map.current.offsetHeight
      // centre with GSAP, not a CSS translate, so both never fight over the transform
      gsap.set(cards, { xPercent: -50, yPercent: -50 })

      tl.current = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
      })
      people.forEach((p, i) => {
        const t = i * 1.5 + 0.15
        const [px, py] = p.pin
        const [rx, ry] = p.rest
        tl.current
          .addLabel(`person-${i}`, t + 0.55)
          .to(pins[i], { scale: 1.7, duration: 0.3 }, t - 0.1)
          // grows out of its own city
          .fromTo(cards[i],
            { x: () => ((px - 50) / 100) * w(), y: () => ((py - 50) / 100) * h(), scale: 0, rotate: p.tilt * 3, autoAlpha: 0 },
            { x: 0, y: 0, scale: 1, rotate: p.tilt, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, t)
          .to(cards[i], { x: () => ((rx - 50) / 100) * w(), y: () => ((ry - 50) / 100) * h(), scale: 0.36, rotate: p.tilt * 0.8, duration: 0.6 }, t + 0.95)
          .to(pins[i], { scale: 1, duration: 0.4 }, t + 1.05)
          .set(lines[i], { autoAlpha: 1 }, t + 1.15)
          .fromTo(lines[i], { attr: { x2: px, y2: py } }, { attr: { x2: rx, y2: ry }, duration: 0.4 }, t + 1.15)
      })
      tl.current.to({}, { duration: 0.6 })
    },
    { scope: root },
  )

  const revisit = (i) => {
    const { start, end } = tl.current.scrollTrigger
    scrollTo(start + ((end - start) * tl.current.labels[`person-${i}`]) / tl.current.duration())
  }

  return (
    <section ref={root} id="people" tabIndex={-1} aria-labelledby="people-title" style={{ height: `${people.length * 95 + 100}vh` }}>
      <div className="sticky top-0 flex h-svh min-h-[660px] flex-col overflow-clip pt-[11svh]">
        <Title />
        <div className="grid flex-1 place-items-center pb-[5svh]">
          <Map ref={map} className="w-[min(88vw,calc((100svh-300px)*2.387))]">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
              {people.map((p) => (
                <line key={p.name} data-line x1={p.pin[0]} y1={p.pin[1]} x2={p.pin[0]} y2={p.pin[1]} stroke="#0e0e0f" strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="invisible" />
              ))}
            </svg>
            {people.map((p) => <Pin key={p.name} p={p} />)}
            {people.map((p, i) => (
              <div key={p.name} data-card className="invisible absolute top-1/2 left-1/2 w-[290px]" style={{ zIndex: i + 1 }}>
                <button type="button" onClick={() => revisit(i)} aria-label={`${p.name}, ${p.city}: ${p.quote}`} className="block w-full transition-transform duration-300 ease-out-soft hover:scale-[1.06]">
                  <Polaroid p={p} />
                </button>
              </div>
            ))}
          </Map>
        </div>
      </div>
    </section>
  )
}

/** Phone: the zoomed-in map travels from city to city, and each card shrinks into its pin. */
function MobileMap() {
  const root = useRef(null)
  const map = useRef(null)
  const stage = useRef(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('[data-card]')
      const faces = gsap.utils.toArray('[data-face]')
      const labels = gsap.utils.toArray('[data-pin] > span:last-child')
      const thread = root.current.querySelector('[data-thread]')
      const W = () => stage.current.offsetWidth
      const mw = () => map.current.offsetWidth
      const mh = () => map.current.offsetHeight
      const anchorY = 86 // where the active city sits inside the stage
      const focus = (p) => ({ x: () => W() / 2 - (p.pin[0] / 100) * mw(), y: () => anchorY - (p.pin[1] / 100) * mh() })
      const fit = () => (W() - 24) / mw()

      gsap.set(map.current, { transformOrigin: '0 0', x: focus(people[0]).x(), y: focus(people[0]).y() })
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.3, invalidateOnRefresh: true },
      })
      people.forEach((p, i) => {
        const t = i * 2
        if (i) tl.to(map.current, { ...focus(p), duration: 0.6 }, t - 0.25)
        tl.fromTo(thread, { scaleY: 0 }, { scaleY: 1, duration: 0.25, immediateRender: false }, t + 0.35)
          .fromTo(cards[i], { y: 40, scale: 0.7, rotate: p.tilt * 3, autoAlpha: 0 }, { y: 0, scale: 1, rotate: p.tilt, autoAlpha: 1, duration: 0.4, ease: 'back.out(1.4)' }, t + 0.4)
          .to(thread, { scaleY: 0, duration: 0.3 }, t + 1.35)
          .to(cards[i], { y: () => anchorY - cards[i].offsetTop - cards[i].offsetHeight / 2, scale: 0.08, rotate: 0, duration: 0.45 }, t + 1.35)
          .to(cards[i], { autoAlpha: 0, duration: 0.08 }, t + 1.72)
          .fromTo(faces[i], { scale: 0 }, { scale: 1, duration: 0.2, ease: 'back.out(2)' }, t + 1.7)
      })
      const end = people.length * 2
      tl.to(map.current, { x: 12, y: () => (stage.current.offsetHeight - mh() * fit()) / 2 - 40, scale: fit, duration: 0.8 }, end)
        .to(faces, { scale: () => 0.62 / fit(), duration: 0.8 }, end)
        .to(labels, { autoAlpha: 0, duration: 0.2 }, end)
        .to({}, { duration: 0.6 })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="people" tabIndex={-1} aria-labelledby="people-title" style={{ height: `${people.length * 75 + 100}vh` }}>
      <div className="sticky top-0 flex h-svh min-h-[600px] flex-col overflow-clip pt-20">
        <Title />
        <div ref={stage} className="relative mt-2 flex-1">
          <div className="absolute inset-0 overflow-clip [mask-image:linear-gradient(transparent,#000_44px)]">
          <Map ref={map} className="absolute top-0 left-0 w-[250vw] will-change-transform">
            {people.map((p) => (
              <div key={p.name}>
                <Pin p={p} />
                <div className="absolute" style={at(p.pin)}>
                  <span data-face className="absolute -mt-5 -ml-5 block size-10 overflow-hidden rounded-full ring-2 ring-white">
                    <img src={p.photo} alt="" className="size-full object-cover" />
                  </span>
                </div>
              </div>
            ))}
          </Map>
          </div>
          <span aria-hidden data-thread className="absolute top-[86px] left-1/2 h-10 w-px origin-top bg-ink" />
          {people.map((p) => (
            <div key={p.name} data-card className="invisible absolute top-[118px] left-1/2 -ml-[112px] w-[224px]">
              <Polaroid p={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Reduced motion: the finished map with every note laid out below it. */
function StaticMap() {
  return (
    <section id="people" tabIndex={-1} aria-labelledby="people-title" className="px-4 py-24 lg:px-8">
      <Title />
      <Map className="mx-auto mt-10 w-full max-w-[1100px]">{people.map((p) => <Pin key={p.name} p={p} label={false} />)}</Map>
      <ul className="mx-auto mt-10 grid max-w-[1100px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((p) => (
          <li key={p.name}>
            <Polaroid p={p} />
            <p className="mt-2 text-sm text-soft">{p.city}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function People({ desktop, reduced }) {
  if (reduced) return <StaticMap />
  return desktop ? <DesktopMap /> : <MobileMap />
}
