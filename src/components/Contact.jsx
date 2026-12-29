import { useRef } from 'react'
import { contact, profile } from '../data'
import { gsap, useGSAP } from '../lib/motion'

/** Centred on paper for desktop, a black rounded block on phones. */
export default function Contact({ reduced }) {
  const root = useRef(null)
  useGSAP(
    () => {
      if (reduced) return
      gsap.from('[data-rise]', {
        y: 36, autoAlpha: 0, duration: 1, stagger: 0.09, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 60%' },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="contact" tabIndex={-1} aria-labelledby="contact-title" className="px-3 pt-[76px] pb-3 lg:grid lg:min-h-svh lg:place-items-center lg:p-8">
      <div className="flex flex-col items-center rounded-[34px] bg-ink px-5 py-16 text-center text-paper lg:rounded-none lg:bg-transparent lg:p-0 lg:text-ink">
        <img data-rise src={profile.avatar} alt="" className="size-24 rounded-full max-lg:ring-3 max-lg:ring-paper lg:size-28" />
        <h2 data-rise id="contact-title" className="mt-7 text-[clamp(2.1rem,5.6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.055em]">
          {contact.title[0]}
          <span className="block text-[#8f8e91] lg:text-faint">{contact.title[1]}</span>
        </h2>
        <div data-rise className="mt-8 flex flex-wrap justify-center gap-2.5 lg:mt-10">
          <a href={contact.primary.href} className="pill min-h-13 bg-paper px-6 text-ink hover:bg-white lg:bg-ink lg:text-paper lg:hover:bg-[#333]">{contact.primary.label}</a>
          <a href={contact.secondary.href} className="pill min-h-13 bg-[#262627] px-6 text-paper hover:bg-[#333] lg:bg-white lg:text-ink lg:hover:bg-[#ebe9e8]">{contact.secondary.label}</a>
        </div>
        <p data-rise className="mt-7 max-w-[38ch] leading-relaxed text-[#b5b4b3] lg:text-soft">{contact.note}</p>
      </div>
    </section>
  )
}
