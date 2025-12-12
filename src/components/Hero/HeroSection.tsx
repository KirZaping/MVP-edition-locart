// src/components/HeroSection.tsx
import { Link } from "react-router"
// Si React Router v7 : import { Link } from "react-router"

type HeroSectionProps = {
  title?: string
  subtitle?: string
}

export function HeroSection({
  title = "Edition Locart",
  subtitle = "Edition Locart – Essais, manuscrits et réflexions contemporaines. Découvrez des textes qui invitent à la réflexion et au dialogue.",
}: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Fond doux (halo discret) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/2 h-52 w-[820px] -translate-x-1/2 rounded-[999px] bg-[#6F4E37]/8 blur-3xl" />
        <div className="absolute -bottom-28 left-1/2 h-56 w-[720px] -translate-x-1/2 rounded-[999px] bg-[#C98A5A]/7 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#6F4E37]/[0.035] via-transparent to-transparent" />
      </div>


      <div className="relative mx-auto flex min-h-[420px] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="font-serif text-5xl tracking-tight text-neutral-950 sm:text-6xl md:text-7xl font-bold">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
          <Link
            to="/manuscrits"
            className="inline-flex items-center justify-center rounded-xl bg-[#6F4E37] px-6 py-3 text-sm font-medium !text-white shadow-sm transition hover:bg-[#5E3F2B]"
          >
            Explorer les manuscrits
          </Link>

          <Link
            to="/newsletter"
            className="inline-flex items-center justify-center rounded-xl border border-black/10 bg-white px-6 py-3 text-sm font-medium text-neutral-900 shadow-sm transition hover:border-black/15 hover:bg-black/5"
          >
            S’abonner à la newsletter
          </Link>
        </div>
      </div>
    </section>
  )
}
