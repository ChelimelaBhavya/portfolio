import T from './T'
export default function SecHead({ n, k, title }: { n: string; k?: string; title?: string }) {
  return (<header className="mb-6 flex items-end justify-between gap-4 border-b border-(--line) pb-4"><h2 className="d text-2xl md:text-3xl">{k ? <T k={k} /> : title}</h2><span className="eyebrow">{n}</span></header>)
}
