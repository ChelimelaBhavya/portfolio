'use client'
import { useEffect, useState } from 'react'
import { Briefcase, Command, Layers, Mail, Milestone, Moon, Palette, Sun, User } from 'lucide-react'
import { P } from '@/data/portfolio'
import { THEMES, ThemeColors } from '@/data/themes'
import { tr } from '@/lib/i18n'
import { useApp } from '../ui/Providers'
const apply = (t: ThemeColors) => { const s = document.documentElement.style; s.setProperty('--tbg', t.bg); s.setProperty('--tfg', t.fg); s.setProperty('--tacc', t.accent); s.setProperty('--tpanel', t.panel) }
export default function Dock() {
  const { theme, toggleTheme, setPaletteOpen, lang } = useApp(), s = P.sections, [active, setActive] = useState('about'), [themes, setThemes] = useState(false), [pct, setPct] = useState(0)
  const list = [['about', User, 'about', s.about], ['projects', Briefcase, 'projects', s.projects], ['stack', Layers, 'stack', s.stack], ['timeline', Milestone, 'journey', s.timeline], ['contact', Mail, 'contact', s.contact]].filter(i => i[3]) as unknown as [string, typeof User, string, boolean][]
  useEffect(() => {
    const f = () => { setPct(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); let c = list[0]?.[0] ?? ''; list.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .45) c = id }); setActive(c) }
    f(); addEventListener('scroll', f, { passive: true }); const k = (e: KeyboardEvent) => e.key === 'Escape' && setThemes(false); addEventListener('keydown', k)
    return () => { removeEventListener('scroll', f); removeEventListener('keydown', k) }
  }, [])
  const pick = (t: ThemeColors | null) => { if (t) { apply(t); localStorage.setItem('pf-theme', JSON.stringify(t)) } else { apply(P.theme); localStorage.removeItem('pf-theme') } }
  const b = 'grid h-10 w-10 place-items-center rounded-xl transition sm:h-11 sm:w-11 text-(--muted) hover:bg-(--card) hover:text-(--fg)'
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-(--node)" style={{ transform: `scaleX(${pct})` }} aria-hidden />
      <nav aria-label="Primary" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
        {themes && (<div role="group" aria-label="Color themes" className="absolute bottom-full left-1/2 mb-3 grid w-72 -translate-x-1/2 grid-cols-3 gap-2 rounded-2xl border border-(--line) bg-(--card) p-3 shadow-2xl">{THEMES.map(t => (<button key={t.name} onClick={() => pick(t)} title={t.name} aria-label={t.name} className="flex h-9 overflow-hidden rounded-lg border border-(--line)"><i style={{ background: t.bg }} className="flex-1" /><i style={{ background: t.panel }} className="flex-1" /><i style={{ background: t.accent }} className="flex-1" /></button>))}<button onClick={() => pick(null)} className="col-span-3 text-xs text-(--muted) underline">Reset to default</button></div>)}
        <ul className="flex items-center gap-1 rounded-2xl border border-(--line) bg-(--bg)/80 p-1.5 shadow-2xl backdrop-blur-xl">
          {list.map(([id, Icon, k]) => (<li key={id}><a href={`#${id}`} title={tr(k, lang)} aria-label={tr(k, lang)} aria-current={active === id ? 'true' : undefined} className={`grid h-10 w-10 place-items-center rounded-xl transition sm:h-11 sm:w-11 ${active === id ? 'bg-(--fg) text-(--bg)' : 'text-(--muted) hover:bg-(--card) hover:text-(--fg)'}`}><Icon size={18} /></a></li>))}
          <li className="mx-1 h-6 w-px bg-(--line)" aria-hidden />
          <li className="hidden sm:block"><button onClick={() => setPaletteOpen(true)} title="Command palette (Ctrl K)" aria-label="Open command palette" className={b}><Command size={17} /></button></li>
          <li><button onClick={() => setThemes(o => !o)} aria-expanded={themes} title="Color themes" aria-label="Choose a color theme" className={b}><Palette size={17} /></button></li>
          <li><button onClick={toggleTheme} title="Light or dark" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} className={b}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button></li>
        </ul>
      </nav>
    </>
  )
}
