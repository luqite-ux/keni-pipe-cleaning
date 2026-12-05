import Link from 'next/link'
import { Cog, Droplets, FlaskConical, Waves } from 'lucide-react'
import { IMG, LAB, MACHINING } from '@/lib/site'
import { Reveal } from '@/components/reveal'
import { WhyUsBentoSection } from '@/components/anli-motion/original-why-us-bento'

const card =
  'group relative flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_24px_48px_-24px_rgba(2,132,199,0.5)]'

export function EngineeringBento() {
  return (
    <WhyUsBentoSection>
    <div id="sec-why-us-bento" className="grid auto-rows-[minmax(0,auto)] gap-4 md:grid-cols-6">
      <Reveal className={`${card} md:col-span-3 md:row-span-2`}>
        <div className="relative h-64 overflow-hidden md:h-80">
          <img src={IMG.rb120} alt="KNG-RB-120 high-speed reciprocating flexible shaft brush pipe inner-wall cleaning system" width={1200} height={800} loading="lazy" className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" aria-hidden="true" />
          <span className="absolute bottom-4 left-5 rounded bg-primary px-2 py-1 text-xs font-bold uppercase tracking-widest text-white">FSB</span>
        </div>
        <div className="flex flex-col gap-2 p-6">
          <h3 className="font-display text-2xl font-extrabold text-navy">Flexible Shaft Brush</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            A reciprocating brush on a flexible shaft abrades residue from the bore, replacing acid pickling on tube from φ6 to φ120 mm and up to 60 m long.
          </p>
          <Link href="/products/kng-rb-120" className="text-sm font-semibold text-primary hover:underline">
            See KNG-RB-120
          </Link>
        </div>
      </Reveal>

      <Reveal delay={80} className={`${card} md:col-span-3`}>
        <div className="flex h-full flex-col gap-4 p-6 sm:flex-row sm:items-center">
          <img src={IMG.gc} alt="KNG-GC polymer sponge-ball degreasing and flushing system for straight and coiled pipe" width={352} height={352} loading="lazy" className="h-44 w-full shrink-0 rounded-lg object-cover object-center sm:h-44 sm:w-44" />
          <div className="flex flex-col gap-2">
            <span className="w-fit rounded bg-navy px-2 py-1 text-xs font-bold uppercase tracking-widest text-white">GC · PIG</span>
            <h3 className="font-display text-xl font-extrabold text-navy">Sponge Pigging</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Porous polymer balls driven by hot degreaser scrub straight and 800 m coiled pipe, reversing on pressure feedback.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={160} className={`${card} bg-navy md:col-span-3`}>
        <div className="flex h-full flex-col gap-3 bg-navy p-6 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white">
              <Waves className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-cyan">HC</span>
          </div>
          <h3 className="font-display text-xl font-extrabold">Hydrodynamic Cavitation</h3>
          <p className="text-sm leading-relaxed text-slate-300">
            Cavitation-assisted cleaning loosens films that conventional flushing leaves behind, supporting the high-pressure hot-water outer-wall process.
          </p>
        </div>
      </Reveal>

      <Reveal className={`${card} md:col-span-2`}>
        <div className="flex flex-col gap-4 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-primary">
            <Cog className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="font-display text-xl font-extrabold text-navy">Self-Machined CNC Capacity</h3>
          <ul className="flex flex-col gap-1.5 text-sm">
            {MACHINING.map(([n, q]) => (
              <li key={n} className="flex justify-between border-b border-border pb-1.5">
                <span className="text-muted-foreground">{n}</span>
                <span className="font-bold text-navy">×{q}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={100} className={`${card} md:col-span-4`}>
        <div className="grid h-full gap-0 sm:grid-cols-[1fr_1.2fr]">
          <img src={IMG.assembly} alt="Assembly bay with control cabinets, tanks and packed components" width={800} height={600} loading="lazy" className="h-48 w-full object-cover sm:h-full" />
          <div className="flex flex-col gap-3 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-primary">
              <FlaskConical className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-extrabold text-navy">Laboratory QC Instruments</h3>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
              {LAB.map(([m, d]) => (
                <li key={m}>
                  <span className="font-bold text-navy">{m}</span> <span className="text-muted-foreground">{d}</span>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Droplets className="h-4 w-4 text-primary" aria-hidden="true" />
              Every machine: no-load run-in, 0.7–1.0 MPa pressure test, live trial wash.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
    </WhyUsBentoSection>
  )
}
