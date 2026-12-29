import { useState } from 'react'
import { showPeople } from './data'
import { useMedia, useSmoothScroll } from './lib/motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Toolkit from './components/Toolkit'
import People from './components/People'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CaseDialog from './components/CaseDialog'

export default function App() {
  const desktop = useMedia('(min-width: 1024px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const [project, setProject] = useState(null)
  useSmoothScroll(!reduced)
  // Remount on mode change so each layout sets up its own scroll triggers
  const mode = { desktop, reduced }
  const key = `${desktop}-${reduced}`

  return (
    <div key={key}>
      <Nav {...mode} />
      <main>
        <Hero {...mode} />
        <Work {...mode} onOpen={setProject} />
        <Experience {...mode} />
        <Certificates />
        <Toolkit {...mode} />
        {showPeople && <People {...mode} />}
        <Contact {...mode} />
      </main>
      <Footer {...mode} onOpen={setProject} />
      <CaseDialog id={project} onClose={() => setProject(null)} />
    </div>
  )
}
