import { P } from '@/data/portfolio'
import Reveal from '../ui/Reveal'
import ResumeButton from '../ui/ResumeButton'
import T from '../ui/T'
import Heat from './Heat'
export default function Intro() {
  const [a, b] = P.headline, ini = P.name.split(' ').map(w => w[0]).join('')
  const links = [['GitHub', P.socials.github], ['LinkedIn', P.socials.linkedin], ['X', P.socials.x], ['Email', 'mailto:' + P.email]]
  return (
    <section id="about" className="scroll-mt-8 pb-14 pt-16">
      <Reveal>
        <div className="flex items-center gap-5">
          <div className="relative h-24 w-24 shrink-0"><div className="absolute -inset-1.5 rounded-full border border-(--node)" aria-hidden /><div className="h-full w-full overflow-hidden rounded-full bg-(--wine)">{P.photo ? <img src={P.photo} alt={`Portrait of ${P.name}`} width={720} height={720} fetchPriority="high" className="h-full w-full object-cover" /> : <div className="d grid h-full place-items-center text-3xl text-[#f6f1e6]" aria-hidden>{ini}</div>}</div></div>
          <div><p className="eyebrow acc">{P.openToWork ? P.availability : P.location}</p><p className="mt-1 text-(--muted)">{P.role}</p></div>
        </div>
        <h1 className="d mt-8 text-[clamp(2.4rem,7vw,4.5rem)]"><T k="hey" /> <span className="text-(--node)">{P.name}.</span></h1>
        <p className="mt-6 max-w-2xl text-xl">{P.bio}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3"><a href="#projects" className="pill pill-p"><T k="viewProjects" /></a><ResumeButton /><a href="#contact" className="pill"><T k="hire" /></a></div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">{links.map(([l, u]) => (<li key={l}><a href={u} target={u.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="lnk">{l}</a></li>))}</ul>
        <ul className="mt-12 flex flex-wrap gap-x-12 gap-y-4">{P.stats.map(s => (<li key={s.label}><p className="d text-4xl text-(--node)">{s.value}</p><p className="text-sm text-(--muted)">{s.label}</p></li>))}</ul>
        <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">{P.highlights.map((h, i) => (<div key={i} className="flex items-baseline justify-between gap-4 border-t border-(--line) py-3"><dt className="eyebrow">{h.label}</dt><dd className="d text-base">{h.title}</dd></div>))}</dl>
        <p className="d mt-10 text-2xl">{a} <span className="text-(--node)">{b}</span></p>
        <blockquote className="mt-4 border-l-2 border-(--node) pl-5"><p className="text-lg">{P.philosophy}</p><footer className="mt-2 text-sm text-(--muted)">{P.focus}</footer></blockquote>
        <Heat />
      </Reveal>
    </section>
  )
}
