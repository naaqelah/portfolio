import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { nav, profile } from '../data'
import { ScrollTrigger, gsap, onAnchor, pauseScroll, useGSAP } from '../lib/motion'

function Logo({ onClick }) {
  return (
    <a href="#home" onClick={onClick} className="flex min-h-11 w-fit items-center gap-2.5 rounded-full bg-paper pr-4 font-medium text-ink">
      <span aria-hidden className="grid size-9 place-items-center rounded-full bg-ink text-[15px] font-bold text-paper">{profile.initial}</span>
      {profile.name}
    </a>
  )
}

export default function Nav({ desktop }) {
  const [active, setActive] = useState('home')
  const [pill, setPill] = useState(null)
  const bar = useRef(null)
  const items = useRef({})
  const menu = useRef(null)

  useGSAP(() => {
    gsap.to(bar.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
    nav.links.forEach(({ id }) => {
      // data-nav lets an extra section count as part of a menu item
      document.querySelectorAll(`#${id}, [data-nav="${id}"]`).forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive && setActive(id) })
      })
    })
  })

  // Slide the black pill under the active link
  useLayoutEffect(() => {
    if (!desktop) return
    const place = () => {
      const el = items.current[active]
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
    }
    place()
    document.fonts.ready.then(place)
  }, [active, desktop])

  useEffect(() => () => pauseScroll(false), [])

  const closeMenu = () => menu.current.close()

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div aria-hidden ref={bar} className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-ink" />
      <div className="flex items-center justify-between px-4 pt-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8 lg:pt-5">
        <Logo onClick={onAnchor()} />
        {desktop ? (
          <>
            <nav aria-label="Sections" className="relative flex rounded-full bg-white p-1 text-[15px]">
              {pill && (
                <span aria-hidden style={pill} className="absolute inset-y-1 rounded-full bg-ink transition-[left,width] duration-500 ease-out-soft" />
              )}
              {nav.links.map(({ id, label }) => (
                <a
                  key={id}
                  ref={(el) => { items.current[id] = el }}
                  href={`#${id}`}
                  onClick={onAnchor()}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 transition-colors duration-300 ${active === id ? 'text-paper' : 'text-soft hover:text-ink'}`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <a href="#contact" onClick={onAnchor()} className="pill justify-self-end bg-ink text-paper hover:bg-[#333]">{nav.cta}</a>
          </>
        ) : (
          <button type="button" className="pill bg-ink text-paper" aria-haspopup="dialog" onClick={() => { menu.current.showModal(); pauseScroll(true) }}>
            {nav.menu}
          </button>
        )}
      </div>

      {!desktop && (
        <dialog ref={menu} aria-label={nav.menu} data-lenis-prevent onClose={() => pauseScroll(false)} className="h-dvh w-screen bg-ink text-paper">
          <div className="flex h-full flex-col px-4 pt-4 pb-8">
            <div className="flex justify-end">
              <button type="button" className="pill bg-paper text-ink" onClick={closeMenu}>{nav.close}</button>
            </div>
            <nav aria-label="Sections" className="my-auto flex flex-col">
              {nav.links.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={onAnchor(closeMenu)}
                  className={`py-2 text-[2.75rem] leading-none font-semibold tracking-[-0.05em] ${active === id ? 'text-paper' : 'text-[#8f8e91]'}`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <a href={`mailto:${profile.email}`} className="py-2 text-lg">{profile.email}</a>
          </div>
        </dialog>
      )}
    </header>
  )
}
