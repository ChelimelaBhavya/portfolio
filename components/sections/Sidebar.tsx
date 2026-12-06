'use client'
import { useEffect, useState } from 'react'
import { Command, Github, Linkedin, Mail, Menu, Moon, Palette, Sun, Twitter, X } from 'lucide-react'
import { P } from '@/data/portfolio'
import { THEMES, ThemeColors } from '@/data/themes'
import { LANGS, tr } from '@/lib/i18n'
import { useApp } from '../ui/Providers'
import ResumeButton from '../ui/ResumeButton'
const apply = (t: ThemeColors) => { const s = document.documentElement.style; s.setProperty('--tbg', t.bg); s.setProperty('--tfg', t.fg); s.setProperty('--tacc', t.accent); s.setProperty('--tpanel', t.panel) }
export default function Sidebar() {
  const { theme, toggleTheme, setPaletteOpen, lang, setLang } = useApp(), s = P.sections
  const [active, setActive] = useState('about'), [menu, setMenu] = useState(false), [themes, setThemes] = useState(false), [pct, setPct] = useState(0), [now, setNow] = useState('')
  const items = [['about', 'about', s.about], ['projects', 'projects', s.projects], ['stack', 'stack', s.stack], ['timeline', 'journey', s.timeline], ['contact', 'contact', s.contact]].filter(i => i[2]).map(i => [String(i[0]), String(i[1])])
  const ini = P.name.split(' ').map(w => w[0]).join('')
  useEffect(() => {
    const f = () => { setPct(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); let c = items[0]?.[0] ?? ''; items.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .4) c = id }); setActive(c) }
    const clock = () => setNow(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }))
    f(); clock(); const i = setInterval(clock, 30000); addEventListener('scroll', f, { passive: true }); const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }; addEventListener('keydown', k)
    return () => { clearInterval(i); removeEventListener('scroll', f); removeEventListener('keydown', k) }
  }, [])
  const pick = (t: ThemeColors | null) => { if (t) { apply(t); localStorage.setItem('pf-theme', JSON.stringify(t)) } else { apply(P.theme); localStorage.removeItem('pf-theme') } }
  const socials = [[Github, 'GitHub', P.socials.github], [Linkedin, 'LinkedIn', P.socials.linkedin], [Twitter, 'X', P.socials.x], [Mail, 'Email', 'mailto:' + P.email]] as const
  const btn = 'grid h-9 w-9 place-items-center rounded-lg border border-(--line) text-(--muted) hover:text-(--fg)'
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-(--node)" style={{ transform: `scaleX(${pct})` }} aria-hidden />
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-(--line) bg-(--bg)/85 px-4 backdrop-blur lg:hidden"><a href="#home" className="d text-lg">{P.name}</a><button onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} className={btn}><Menu size={16} /></button></div>
      {menu && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMenu(false)} aria-hidden />}
      <aside aria-label="Profile and navigation" className={`fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85vw] flex-col gap-6 overflow-y-auto border-r border-(--line) bg-(--bg) p-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:self-start ${menu ? 'translate-x-0' : '-translate-x-full'}`}>
        <button onClick={() => setMenu(false)} aria-label="Close menu" className={`${btn} absolute right-3 top-3 lg:hidden`}><X size={16} /></button>
        <div className="aspect-square w-40 overflow-hidden rounded-2xl bg-(--wine)">{P.photo ? <img src={P.photo} alt={`Portrait of ${P.name}`} width={720} height={720} fetchPriority="high" className="h-full w-full object-cover" /> : <div className="d grid h-full place-items-center text-5xl text-[#f6f1e6]" aria-hidden>{ini}</div>}</div>
        <div>
          <p className="d text-2xl">{P.name}</p><p className="mt-1 text-sm text-(--muted)">{P.role}</p>
          {P.openToWork && <p className="mt-3 inline-flex items-center gap-2 rounded-lg border border-(--line) px-2.5 py-1 text-xs"><span className="h-2 w-2 rounded-full bg-(--node)" aria-hidden />Open to work</p>}
        </div>
        <nav aria-label="Primary"><ul className="grid gap-1">{items.map(([id, k], n) => (<li key={id}><a href={`#${id}`} onClick={() => setMenu(false)} aria-current={active === id ? 'true' : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${active === id ? 'bg-(--card) text-(--fg) ring-1 ring-(--line)' : 'text-(--muted) hover:text-(--fg)'}`}><span className="font-mono text-[10px] text-(--node)">0{n + 1}</span>{tr(k, lang)}</a></li>))}</ul></nav>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setPaletteOpen(true)} aria-label="Open command palette" className={btn}><Command size={15} /></button>
          <button onClick={() => setThemes(o => !o)} aria-expanded={themes} aria-label="Choose a color theme" className={btn}><Palette size={15} /></button>
          <button onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} className={btn}>{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}</button>
          <button onClick={() => setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length])} aria-label="Change language" className={`${btn} px-3 font-mono text-xs uppercase`}>{lang}</button>
        </div>
        {themes && (<div className="grid grid-cols-3 gap-2" role="group" aria-label="Color themes">{THEMES.map(t => (<button key={t.name} onClick={() => pick(t)} title={t.name} aria-label={t.name} className="flex h-9 overflow-hidden rounded-lg border border-(--line)"><i style={{ background: t.bg }} className="flex-1" /><i style={{ background: t.panel }} className="flex-1" /><i style={{ background: t.accent }} className="flex-1" /></button>))}<button onClick={() => pick(null)} className="col-span-3 text-xs text-(--muted) underline">Reset to default</button></div>)}
        <div className="mt-auto grid gap-3">
          <ResumeButton />
          <a href="#contact" onClick={() => setMenu(false)} className="pill pill-p justify-center">{tr('hire', lang)}</a>
          <ul className="flex gap-2">{socials.map(([Icon, l, u]) => (<li key={l}><a href={u} target={u.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" aria-label={l} className={btn}><Icon size={15} /></a></li>))}</ul>
          <p className="font-mono text-[11px] text-(--muted)">{P.location} · {now || '--:--'} IST</p>
        </div>
      </aside>
    </>
  )
}
