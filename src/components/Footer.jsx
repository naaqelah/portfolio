import { useEffect, useRef, useState } from 'react'
import { footer, profile } from '../data'
import { clamp, gsap, onAnchor, useGSAP } from '../lib/motion'

function LocalTime() {
  const format = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timeZone }).format(new Date())
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15000)
    return () => clearInterval(id)
  }, [])
  return <>{profile.location}, {time} local time</>
}

/**
 * The name at full width. Each line is scaled to fit its container exactly;
 * on desktop the letters stretch upward near the pointer.
 */
function GiantName({ desktop, reduced }) {
  const root = useRef(null)
  const lines = desktop ? [profile.name] : profile.name.split(' ')
  const base = desktop ? 1.55 : 1

  useGSAP(
    () => {
      const fit = () =>
        root.current.querySelectorAll('[data-line]').forEach((el) => {
          const text = el.firstElementChild
          el.style.fontSize = '100px'
          el.style.fontSize = `${(100 * el.clientWidth) / text.getBoundingClientRect().width}px`
        })
      let width = 0
      const ro = new ResizeObserver(([e]) => {
        if (e.contentRect.width !== width) { width = e.contentRect.width; fit() }
      })
      ro.observe(root.current)
      document.fonts.ready.then(() => root.current && fit())

      const letters = gsap.utils.toArray('[data-letter]', root.current)
      gsap.set(letters, { scaleY: base, transformOrigin: '50% 100%' })
      if (reduced) return () => ro.disconnect()

      gsap.from(letters, {
        scaleY: 0, duration: 1.1, stagger: 0.035, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 95%' },
      })
      const move = (e) => letters.forEach((el) => {
        const r = el.getBoundingClientRect()
        const near = 1 - clamp(Math.abs(e.clientX - r.left - r.width / 2) / 260)
        gsap.to(el, { scaleY: base + near * near * 0.75, duration: 0.5, ease: 'power3.out', overwrite: true })
      })
      const leave = () => gsap.to(letters, { scaleY: base, duration: 0.9, ease: 'elastic.out(1, 0.6)', overwrite: true })
      const el = root.current
      if (desktop) { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave) }
      return () => { ro.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
    },
    { scope: root },
  )

  return (
    <div ref={root} role="img" aria-label={profile.name} className="mt-16 lg:mt-0 lg:pt-52">
      {lines.map((line) => (
        <div key={line} data-line aria-hidden className="leading-[0.8] font-bold tracking-[-0.045em] whitespace-nowrap uppercase">
          <span className="inline-block">
            {[...line].map((c, i) => (
              <span key={i} data-letter className="inline-block whitespace-pre">{c}</span>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Footer({ onOpen, ...mode }) {
  const linkClass = 'flex min-h-11 items-center text-left text-[#d2d1d0] transition-colors hover:text-white lg:min-h-9'
  return (
    <footer className="overflow-clip bg-ink px-4 pt-16 pb-6 text-paper lg:px-8 lg:pt-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <a href={`mailto:${profile.email}`} className="text-[clamp(1.5rem,2.3vw,2.2rem)] font-medium tracking-[-0.045em] hover:underline hover:decoration-1 hover:underline-offset-8">{profile.email}</a>
          <p className="mt-3 text-[15px] text-[#a5a4a3]"><LocalTime /></p>
        </div>
        {footer.columns.map((col) => (
          <div key={col.title}>
            <h2 className="mb-1.5 text-[15px] text-[#a5a4a3]">{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.project ? (
                    <button type="button" onClick={() => onOpen(l.project)} className={linkClass}>{l.label}</button>
                  ) : l.href.startsWith('#') ? (
                    <a href={l.href} onClick={onAnchor()} className={linkClass}>{l.label}</a>
                  ) : (
                    <a href={l.href} className={linkClass} {...(l.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{l.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <GiantName {...mode} />
      <p className="mt-8 text-[13px] text-[#a5a4a3]">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}
