import { certificates } from '../data'

const { title, items } = certificates

const Row = ({ copy }) => (
  <ul aria-hidden={copy || undefined} className={`flex shrink-0 gap-4 pr-4 lg:gap-5 lg:pr-5 ${copy ? 'motion-reduce:hidden' : ''}`}>
    {items.map((c) => (
      <li key={c.image} className="w-min shrink-0">
        <img
          src={c.image}
          alt={copy ? '' : `Certificate: ${c.name}, ${c.issuer}`}
          width={c.width}
          height={c.height}
          className="h-[max(140px,14vw)] w-auto max-w-none rounded-[14px] bg-white"
        />
        <p className="mt-2.5 px-1 text-[15px] leading-snug font-medium">{c.name}</p>
        <p className="mt-0.5 px-1 text-[13px] text-soft">{c.issuer}, {c.date}</p>
      </li>
    ))}
  </ul>
)

/** A row of certificates that runs in a loop and stops under the pointer. With reduced motion it scrolls by hand. */
export default function Certificates() {
  return (
    <section data-nav="experience" aria-labelledby="cert-title" className="pt-10 pb-20 lg:pt-16 lg:pb-24">
      <h2 id="cert-title" className="headline px-4 lg:text-center">
        {title[0]}
        <span className="block text-faint">{title[1]}</span>
      </h2>
      <div className="mt-7 overflow-hidden pl-4 motion-reduce:overflow-x-auto lg:mt-10 lg:pl-8">
        <div className="marquee flex w-max">
          <Row />
          <Row copy />
        </div>
      </div>
    </section>
  )
}
