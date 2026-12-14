import React from 'react'
import { MapPin } from 'lucide-react'

export default function DesktopWorkspace() {
  return (
    <main className="absolute inset-x-0 bottom-[54px] top-0 z-[5] overflow-hidden text-white sm:bottom-[58px] pointer-events-none">
      {/* 1. Left Vignette for Typography Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#101522]/55 via-[#101522]/15 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#101522]/25 via-transparent to-[#101522]/35 sm:hidden pointer-events-none" />

      {/* 2. HERO TYPOGRAPHY */}
      <section className="absolute left-5 top-[13%] z-[1] max-w-[72%] sm:left-[12%] sm:top-1/2 sm:max-w-[40%] sm:-translate-y-1/2 pointer-events-auto">
        <div className="mb-2 flex items-center gap-1.5 text-[10px] text-white/70 sm:mb-4 sm:text-xs font-mono">
          <MapPin className="h-3 w-3 shrink-0 text-[#e5ae73] sm:h-3.5 sm:w-3.5" />
          <span>Kathmandu, Nepal</span>
        </div>
        <h1 className="text-4xl font-semibold tracking-[-0.06em] text-white drop-shadow-[0_2px_22px_rgba(10,14,24,0.45)] sm:text-7xl">
          Swastik<span className="text-[#e5ae73]">.</span>
        </h1>
        <p className="mt-1.5 text-xs text-white/85 drop-shadow sm:mt-3 sm:text-base font-light tracking-wide">
          Software engineer
        </p>
      </section>
    </main>
  )
}
