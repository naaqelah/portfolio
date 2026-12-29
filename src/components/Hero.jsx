import { useEffect, useRef, useState } from 'react'
import { hero, profile } from '../data'
import { gsap, useGSAP } from '../lib/motion'

function Toggle({ word, onPick }) {
  return (
    <div role="group" aria-label="Headline" className="float-shadow relative grid w-fit grid-cols-2 rounded-full bg-white p-1">
      <span
        aria-hidden
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-500 ease-out-soft"
        style={{ transform: `translateX(${word * 100}%)` }}
      />
      {hero.words.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={word === i}
          onClick={() => onPick(i)}
          className={`relative min-h-11 rounded-full px-5 text-[15px] font-medium transition-colors duration-300 ${word === i ? 'text-paper' : 'text-soft hover:text-ink'}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

function Tag({ children, className, delay = 0 }) {
  return (
    <div data-tag className={`absolute ${className}`}>
      <span className="bob float-shadow flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-2 text-[13px] font-medium whitespace-nowrap lg:text-sm" style={{ animationDelay: `${delay}s` }}>
        <span aria-hidden className="size-2.5 rounded-full bg-ink" />
        {children}
      </span>
    </div>
  )
}

const Intro = () => (
  <>
    <p className="text-[1.65rem] leading-[1.08] font-semibold tracking-[-0.045em] lg:text-[1.9rem]">
      {hero.intro[0]}
      <span className="block text-faint">{hero.intro[1]}</span>
    </p>
    <p className="mt-3 text-[15px] text-soft">
      {profile.role}
      <span className="block">{hero.status}</span>
    </p>
  </>
)

export default function Hero({ desktop, reduced }) {
  const root = useRef(null)
  const first = useRef(true)
  const [word, setWord] = useState(0)
  const [auto, setAuto] = useState(!reduced)

  const { contextSafe } = useGSAP(
    () => {
      if (reduced) return
      gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.3 } })
        .from('[data-portrait]', { yPercent: 14, autoAlpha: 0 }, 0.15)
        .from('[data-fade]', { y: 24, autoAlpha: 0, stagger: 0.07, duration: 1 }, 0.6)
        .from('[data-tag]', { scale: 0.6, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: 'back.out(1.7)' }, 0.9)
      // Leaving the hero: headline drifts up faster than the portrait
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to('[data-headline]', { yPercent: -45, ease: 'none' }, 0)
        .to('[data-photo]', { yPercent: 8, ease: 'none' }, 0)
    },
    { scope: root },
  )

  // The letter roll: outgoing word leaves upward, incoming one rises from below
  useGSAP(
    () => {
      const [a, b] = root.current.querySelectorAll('[data-word]')
      const show = (word === 0 ? a : b).querySelectorAll('.roll-letter')
      const hide = (word === 0 ? b : a).querySelectorAll('.roll-letter')
      if (reduced) {
        gsap.set(show, { yPercent: 0 })
        gsap.set(hide, { yPercent: 110 })
        return
      }
      const roll = { duration: 0.85, ease: 'expo.inOut', stagger: 0.045, overwrite: true }
      if (first.current) gsap.set(hide, { yPercent: 110 })
      else gsap.to(hide, { ...roll, yPercent: -110 })
      gsap.fromTo(show, { yPercent: 110 }, { ...roll, yPercent: 0, delay: first.current ? 0.1 : 0.22 })
      first.current = false
    },
    { scope: root, dependencies: [word], revertOnUpdate: false },
  )

  // Alternates until someone uses the toggle, and only while the hero is on screen
  useEffect(() => {
    if (!auto) return
    const id = setInterval(contextSafe(() => {
      if (!document.hidden && window.scrollY < window.innerHeight * 0.5) setWord((w) => 1 - w)
    }), 4200)
    return () => clearInterval(id)
  }, [auto, contextSafe])

  const pick = (i) => { setAuto(false); setWord(i) }

  const headline = (
    <div aria-hidden data-headline className="roll relative h-[0.8em] w-full">
      {hero.words.map((w) => (
        <div key={w} data-word className="pointer-events-none absolute inset-0 flex justify-center">
          {[...w].map((c, i) => (
            <span key={i} className="roll-mask pointer-events-auto"><span className="roll-letter">{c}</span></span>
          ))}
        </div>
      ))}
    </div>
  )
  const title = <h1 className="sr-only">{profile.name}, {profile.role}</h1>
  const photo = (
    <div data-photo className="h-full">
      <img data-portrait src={profile.portrait} alt={`Portrait of ${profile.name}`} fetchPriority="high" className="h-full w-auto max-w-none grayscale" />
    </div>
  )

  if (!desktop)
    return (
      <section ref={root} id="home" tabIndex={-1} className="relative flex h-svh min-h-[640px] flex-col overflow-clip pt-[88px]">
        {title}
        <div data-fade className="px-6 text-center"><Intro /></div>
        <dl data-fade className="mx-auto mt-5 flex gap-7">
          {hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse text-center">
              <dt className="text-[13px] text-soft">{s.label}</dt>
              <dd className="text-2xl font-semibold tracking-[-0.04em]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="absolute inset-x-0 bottom-0 h-[54svh] text-[18.6vw]">
          {headline}
          <div className="pointer-events-none absolute bottom-0 left-1/2 h-[calc(117%-9vw)] max-h-[138vw] -translate-x-[57.4%]">{photo}</div>
          <Tag className="top-[34%] left-3">{hero.tags[0]}</Tag>
          <Tag className="top-[50%] right-3" delay={-2}>{hero.tags[2]}</Tag>
          <div data-fade className="absolute inset-x-0 bottom-7 flex justify-center"><Toggle word={word} onPick={pick} /></div>
        </div>
      </section>
    )

  return (
    <section ref={root} id="home" tabIndex={-1} className="relative h-svh min-h-[620px] overflow-clip">
      {title}
      <div className="absolute inset-x-0 top-[13.5svh] text-[min(18.6vw,46svh)]">{headline}</div>
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[94svh] max-h-[80vw] -translate-x-[57.4%]">
        {photo}
        <Tag className="top-[52%] left-[-10%]">{hero.tags[0]}</Tag>
        <Tag className="top-[44%] left-[82%]" delay={-1.6}>{hero.tags[1]}</Tag>
        <Tag className="top-[63%] left-[95%]" delay={-3.2}>{hero.tags[2]}</Tag>
      </div>
      <div className="absolute bottom-8 left-8 max-w-[21rem]">
        <div data-fade><Intro /></div>
        <div data-fade className="mt-6"><Toggle word={word} onPick={pick} /></div>
      </div>
      <dl className="absolute right-8 bottom-8 space-y-4 text-right">
        {hero.stats.map((s) => (
          <div key={s.label} data-fade className="flex flex-col-reverse">
            <dt className="text-[15px] text-soft">{s.label}</dt>
            <dd className="text-[2.6rem] leading-none font-semibold tracking-[-0.05em]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
