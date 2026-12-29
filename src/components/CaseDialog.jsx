import { useEffect, useRef } from 'react'
import { caseStudy, work } from '../data'
import { pauseScroll } from '../lib/motion'

function Bullets({ items }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-[1.1em] leading-snug text-pretty text-soft marker:text-ink">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

/** Case study sheet, opened from project cards and the footer. */
export default function CaseDialog({ id, onClose }) {
  const ref = useRef(null)
  const project = work.projects.find((p) => p.id === id)

  useEffect(() => {
    if (!project) return
    ref.current.showModal()
    ref.current.scrollTop = 0
    pauseScroll(true)
    return () => pauseScroll(false)
  }, [project])

  if (!project) return null
  const close = () => ref.current.close()

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="case-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && close()}
      className="m-auto max-h-[92dvh] w-[min(1080px,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-[28px] bg-paper text-ink"
    >
      <div className="p-3 lg:flex lg:max-h-[92dvh] lg:flex-col lg:p-4">
        <img src={project.image} alt={project.alt} style={{ objectPosition: project.focus }} className="aspect-[16/9] w-full rounded-[20px] object-cover lg:aspect-[14/5] lg:min-h-[200px]" />
        <div className="px-3 pt-6 pb-5 lg:shrink-0 lg:px-6 lg:pt-6 lg:pb-3">
          <div className="flex flex-wrap items-start justify-between gap-6 lg:flex-nowrap lg:gap-10">
            <div>
              <h2 id="case-title" className="headline">{project.name}</h2>
              <p className="mt-3 max-w-[34ch] text-lg text-pretty text-soft lg:max-w-[64ch]">{project.summary}</p>
            </div>
            <p className={`leading-none font-semibold tracking-[-0.05em] lg:shrink-0 lg:pt-1 ${project.metric.value.length > 8 ? 'text-[1.75rem]' : 'text-[2.6rem]'}`}>
              {project.metric.value}
              {project.metric.label && <span className="mt-1 block text-[15px] font-normal tracking-[-0.02em] text-soft">{project.metric.label}</span>}
            </p>
          </div>
          <div className={`mt-8 grid gap-7 lg:mt-6 lg:gap-10 ${!project.points ? 'lg:grid-cols-3' : project.points.length > 3 && !project.benefits ? 'lg:grid-cols-[1fr_1.95fr_1fr]' : 'lg:grid-cols-[1fr_1.45fr_1fr]'}`}>
            {['problem', 'approach', 'result'].map((k) => (
              <div key={k}>
                <h3 className="font-semibold">{caseStudy[k]}</h3>
                <p className="mt-2 leading-normal text-pretty text-soft">{project[k]}</p>
                {k === 'approach' && project.points && <Bullets items={project.points} />}
                {k === 'result' && project.benefits && (
                  <>
                    <h4 className="mt-4 font-semibold">{caseStudy.benefits}</h4>
                    <Bullets items={project.benefits} />
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5 lg:mt-6">
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="pill bg-ink text-paper hover:bg-[#333]">{project.linkLabel ?? caseStudy.link}</a>
            )}
            <button type="button" onClick={close} className={`pill ${project.link ? 'bg-white text-ink hover:bg-[#ebe9e8]' : 'bg-ink text-paper hover:bg-[#333]'}`}>{caseStudy.close}</button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
