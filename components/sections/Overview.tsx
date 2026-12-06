import { P } from '@/data/portfolio'
import Reveal from '../ui/Reveal'
import T from '../ui/T'
import Heat from './Heat'
export default function Overview() {
  const [a, b] = P.headline
  return (
    <section id="about" className="scroll-mt-6">
      <Reveal>
        <div className="grid gap-4 md:grid-cols-6">
          <div className="tile p-8 md:col-span-6 md:p-12">
            <p className="eyebrow acc">● {P.openToWork ? P.availability : P.location}</p>
            <h1 className="d mt-5 text-[clamp(2.2rem,5.5vw,4.25rem)]"><T k="hey" /> <span className="text-(--node)">{P.name}.</span></h1>
            <p className="mt-4 text-xl text-(--muted)">{P.role}</p>
            <p className="mt-5 max-w-2xl">{P.bio}</p>
            <ul className="mt-6 flex flex-wrap gap-2">{P.tags.map(t => (<li key={t} className="tag">{t}</li>))}</ul>
          </div>
          <div className="tile p-6 md:col-span-4">
            <p className="eyebrow acc"><T k="about" /></p>
            <h2 className="d mt-3 text-2xl md:text-3xl">{a} <span className="text-(--node)">{b}</span></h2>
            <p className="mt-4">{P.philosophy}</p><p className="mt-3 text-sm text-(--muted)">{P.focus}</p>
          </div>
          <ul className="tile grid content-between gap-4 p-6 md:col-span-2">{P.stats.map(s => (<li key={s.label}><p className="d text-3xl text-(--node)">{s.value}</p><p className="text-sm text-(--muted)">{s.label}</p></li>))}</ul>
          {P.highlights.map((h, i) => (<div key={i} className="tile relative flex min-h-32 flex-col justify-between p-5 md:col-span-3"><span className="eyebrow">{h.label}</span><span className="d absolute right-4 top-3 text-4xl text-(--line)" aria-hidden>0{i + 1}</span><p className="d text-xl">{h.title}</p></div>))}
          <Heat />
        </div>
      </Reveal>
    </section>
  )
}
