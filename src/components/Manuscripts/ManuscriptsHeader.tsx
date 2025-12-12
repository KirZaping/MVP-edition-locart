// src/components/manuscripts/ManuscriptsHeader.tsx
type ManuscriptsHeaderProps = {
  title: string
  subtitle?: string
}

export function ManuscriptsHeader({ title, subtitle }: ManuscriptsHeaderProps) {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Halo discret */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-16 left-1/2 h-44 w-[760px] -translate-x-1/2 rounded-[999px] bg-[#6F4E37]/7 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#6F4E37]/[0.03] via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 text-center">
        <h1 className="font-serif text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">{title}</h1>
        {subtitle ? <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">{subtitle}</p> : null}
      </div>
    </section>
  )
}
