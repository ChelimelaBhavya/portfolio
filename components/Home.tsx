import Header from '@/components/sections/Header'
import Dock from '@/components/sections/Dock'
import Intro from '@/components/sections/Intro'
import Projects from '@/components/sections/Projects'
import Stack from '@/components/sections/Stack'
import More from '@/components/sections/More'
import Timeline from '@/components/sections/Timeline'
import Terminal from '@/components/interactive/Terminal'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import CommandPalette from '@/components/interactive/CommandPalette'
import { P } from '@/data/portfolio'
export default function Home() {
  const s = P.sections
  return (
    <>
      <div id="home" /><Header />
      <main className="mx-auto max-w-3xl px-6 pb-40">
        {s.about && <Intro />}{s.projects && <Projects />}{s.stack && <Stack />}{s.more && <More />}{s.timeline && <Timeline />}{s.terminal && <Terminal />}{s.contact && <Contact />}
        <div className="mt-6"><Footer /></div>
      </main>
      <Dock /><CommandPalette />
    </>
  )
}
