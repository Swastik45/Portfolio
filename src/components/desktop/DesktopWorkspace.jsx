import React from 'react'
import { ArrowDownToLine, ArrowUpRight, BriefcaseBusiness, Github, Linkedin, Mail, MapPin } from 'lucide-react'

const ThreeBackdrop = React.lazy(() => import('./ThreeBackdrop'))

export default function DesktopWorkspace({ onOpenApp }) {
  return (
    <main className="absolute inset-x-0 bottom-[54px] top-0 z-[5] overflow-hidden text-white sm:bottom-[58px] pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-r from-[#101522]/55 via-[#101522]/15 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#101522]/25 via-transparent to-[#101522]/35 sm:hidden pointer-events-none" />
      <React.Suspense fallback={null}>
        <ThreeBackdrop />
      </React.Suspense>

      <section className="recruiter-hero pointer-events-auto absolute left-5 top-[54%] z-[2] w-[calc(100%-2.5rem)] max-w-[620px] sm:left-[12%] sm:top-[8%] sm:w-[min(58vw,620px)] lg:top-1/2 sm:-translate-y-0 lg:-translate-y-1/2">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] text-white/70 sm:mb-3 sm:text-xs">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3 shrink-0 text-[#e5ae73] sm:h-3.5 sm:w-3.5" />
            Kathmandu, Nepal
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2 py-1 text-emerald-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Open to opportunities
          </span>
        </div>

        <h1 className="text-4xl font-semibold tracking-[-0.06em] text-white drop-shadow-[0_2px_22px_rgba(10,14,24,0.45)] sm:text-5xl lg:text-6xl">
          Swastik Paudel<span className="text-[#e5ae73]">.</span>
        </h1>
        <p className="mt-2 text-sm font-medium tracking-wide text-[#f3c28c] drop-shadow sm:mt-2 sm:text-lg">
          Software Engineer · Full-stack &amp; Systems
        </p>
        <p className="recruiter-summary mt-3 max-w-[560px] text-xs leading-relaxed text-white/80 drop-shadow sm:mt-3 sm:text-sm sm:leading-6">
          I build production web platforms and real-time systems, including prepNep’s exam experience and live test synchronization.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
          <button
            type="button"
            onClick={() => onOpenApp('resume')}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#e5ae73] px-3.5 text-xs font-semibold text-[#1d2029] shadow-lg shadow-black/20 transition hover:bg-[#f1c18e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowDownToLine className="h-4 w-4" />
            Résumé
          </button>
          <button
            type="button"
            onClick={() => onOpenApp('projects')}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <BriefcaseBusiness className="h-4 w-4" />
            Selected work
          </button>
          <button
            type="button"
            onClick={() => onOpenApp('mail')}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Mail className="h-4 w-4" />
            Contact
          </button>
        </div>

        <div className="mt-4 hidden items-center gap-3 text-xs text-white/70 sm:flex sm:mt-6">
          <a
            href="https://github.com/Swastik45"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md py-1 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <span className="h-3 w-px bg-white/25" />
          <a
            href="https://www.linkedin.com/in/swastik-paudel-591b61274/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md py-1 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <span className="ml-auto hidden rounded-md border border-white/10 bg-black/15 px-2 py-1 font-mono text-[10px] text-white/60 lg:inline">
            Search with <kbd className="font-semibold text-white/85">Ctrl/⌘ K</kbd>
          </span>
        </div>
      </section>
    </main>
  )
}
