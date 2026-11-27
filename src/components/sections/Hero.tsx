import { ArrowDown, ArrowUpRight } from 'lucide-react'
import heroImg from '../../assets/hero.png'
import { site } from '../../content/site'

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink"
    >
      <img
        src={heroImg}
        alt=""
        aria-hidden="true"
        width={1672}
        height={941}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[58%_center] md:object-[25%_center]"
      />
      {/* El degradado se apaga antes del 50%: la bailarina está entre el 50% y el 67% de la foto. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink from-0% via-ink/75 via-25% to-transparent to-50%" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 from-0% via-transparent via-45% to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-40 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div className="max-w-2xl lg:max-w-xl">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-gold">
              {site.eyebrow}
            </p>
          </div>

          <h1 className="font-display text-[clamp(3.25rem,9vw,8rem)] leading-[0.9] tracking-tight text-cream">
            {site.title}
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
            {site.description}
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <a
              href="#trayectoria"
              className="inline-flex items-center justify-center gap-3 border border-gold bg-gold px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-transparent hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {site.primaryCta}
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cream/80 underline decoration-gold/50 underline-offset-8 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {site.secondaryCta}
            </a>
          </div>
        </div>

        <a
          href="#ensenanzas"
          className="mt-20 hidden items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-gold md:inline-flex"
        >
          <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
          {site.scrollHint}
        </a>
      </div>
    </section>
  )
}
