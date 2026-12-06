'use client'
import { Languages } from 'lucide-react'
import { P } from '@/data/portfolio'
import { LANGS } from '@/lib/i18n'
import { useApp } from '../ui/Providers'
export default function Header() {
  const { lang, setLang } = useApp()
  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-6 pt-8">
      <a href="#home" className="d text-lg">{P.name}</a>
      <div className="flex items-center gap-4">
        {P.openToWork && <span className="hidden items-center gap-2 text-xs text-(--muted) sm:inline-flex"><i className="h-2 w-2 rounded-full bg-(--node)" aria-hidden />Open to work</span>}
        <button onClick={() => setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length])} aria-label="Change language" className="inline-flex items-center gap-2 rounded-lg border border-(--line) px-3 py-1.5 font-mono text-xs uppercase text-(--muted) hover:text-(--fg)"><Languages size={14} />{lang}</button>
      </div>
    </header>
  )
}
