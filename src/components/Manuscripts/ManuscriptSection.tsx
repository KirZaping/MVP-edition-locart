// src/components/ManuscriptSection.tsx
import { Link } from "react-router" // ou "react-router-dom"
import { ManuscriptCard, type Manuscript } from "./Cards"

type ManuscriptSectionProps = {
  manuscripts: Manuscript[]
}

export function ManuscriptSection({ manuscripts }: ManuscriptSectionProps) {
  const latestPublished = manuscripts
    .filter((m) => m.status === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 3)

  return (
    <section className="relative w-full overflow-hidden bg-white">

      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Derniers manuscrits publiés
          </h2>
          <p className="mt-3 text-sm leading-7 text-neutral-600">
            Une sélection des dernières parutions, à lire et à partager.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {latestPublished.map((m) => (
            <ManuscriptCard key={m.id} manuscript={m} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/manuscrits"
            className="inline-flex items-center justify-center rounded-xl bg-[#6F4E37] px-6 py-3 text-sm font-medium !text-white shadow-md transition hover:bg-[#5E3F2B] hover:shadow-lg"
          >
            Voir tous les manuscrits
          </Link>
        </div>
      </div>
    </section>
  )
}
