import Reveal from './Reveal'
import T from './T'
export default function Section({ id, k, title, children }: { id: string; k?: string; title?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-(--line) py-14">
      <Reveal><div className="grid gap-6 md:grid-cols-[9rem_1fr] md:gap-10"><h2 className="eyebrow md:pt-2">{k ? <T k={k} /> : title}</h2><div className="min-w-0">{children}</div></div></Reveal>
    </section>
  )
}
