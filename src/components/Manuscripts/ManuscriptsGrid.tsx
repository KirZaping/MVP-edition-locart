// src/components/manuscripts/ManuscriptsGrid.tsx
import { ManuscriptCard, type Manuscript } from "./Cards"

type Props = {
  manuscripts: Manuscript[]
}

export function ManuscriptsGrid({ manuscripts }: Props) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16">
        {manuscripts.length === 0 ? (
          <div className="rounded-2xl border border-black/10 bg-white p-6 text-center shadow-md">
            <p className="text-sm text-neutral-700">Aucun manuscrit ne correspond à votre recherche.</p>
            <p className="mt-1 text-xs text-neutral-500">Essayez un autre mot-clé ou retirez un filtre.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {manuscripts.map((m) => (
              <ManuscriptCard key={m.id} manuscript={m} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
