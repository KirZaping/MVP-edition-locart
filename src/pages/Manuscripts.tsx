// src/pages/Manuscripts.tsx
import { useMemo, useState } from "react"
import { ManuscriptsHeader } from "../components/Manuscripts/ManuscriptsHeader"
import { ManuscriptsFilters, type ManuscriptsFilterState } from "../components/Manuscripts/ManuscriptsFilters"
import { ManuscriptsGrid } from "../components/Manuscripts/ManuscriptsGrid"
import type { Manuscript } from "../components/Manuscripts/Cards"

type ManuscriptsProps = {
  manuscripts?: Manuscript[]
}

export function Manuscripts({ manuscripts }: ManuscriptsProps) {
  const sample: (Manuscript & { genre: string })[] = [
    {
      id: "m-001",
      slug: "fragments-dune-idee",
      title: "Fragments d’une idée",
      author: "Wandrille Ballereau",
      genre: "Essai",
      description:
        "Un texte court sur la discipline, l’écriture et la façon dont une pensée devient un système. Entre notes de travail et fragments, l’objectif est simple : clarifier sans appauvrir.",
      coverUrl: "https://picsum.photos/800/1000?random=11",
      publishedAt: "2025-12-01",
      status: "published",
    },
    {
      id: "m-002",
      slug: "lettres-a-un-lecteur-inconnu",
      title: "Lettres à un lecteur inconnu",
      author: "Jeanne Morel",
      genre: "Critique",
      description:
        "Une correspondance fictive sur la lecture, la solitude et le goût des textes. Une critique sensible des habitudes modernes, avec des digressions volontaires et assumées.",
      coverUrl: "https://picsum.photos/800/1000?random=22",
      publishedAt: "2025-11-14",
      status: "published",
    },
    {
      id: "m-003",
      slug: "une-ville-en-marge",
      title: "Une ville en marge",
      author: "Hugo Delmas",
      genre: "Roman",
      description:
        "Dans une ville où tout se mesure, un homme tente de retrouver ce qui n’a pas de prix. Un roman bref, urbain, nerveux, qui avance par scènes et silences.",
      coverUrl: "https://picsum.photos/800/1000?random=33",
      publishedAt: "2025-10-28",
      status: "published",
    },
  ]

  const data = (manuscripts?.length ? manuscripts : sample) as (Manuscript & { genre?: string })[]

  const [query, setQuery] = useState("")
  const [filters, setFilters] = useState<ManuscriptsFilterState>({
    author: "all",
    genre: "all",
    status: "published",
  })

  const authors = useMemo(() => {
    const a = new Set(data.map((m) => m.author).filter(Boolean))
    return ["all", ...Array.from(a).sort((x, y) => x.localeCompare(y, "fr"))]
  }, [data])

  const genres = useMemo(() => {
    const g = new Set(data.map((m) => (m as any).genre).filter(Boolean))
    return ["all", ...Array.from(g).sort((x, y) => String(x).localeCompare(String(y), "fr"))]
  }, [data])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()

    return data
      .filter((m) => (filters.status === "all" ? true : m.status === filters.status))
      .filter((m) => (filters.author === "all" ? true : m.author === filters.author))
      .filter((m) => {
        const genre = (m as any).genre as string | undefined
        return filters.genre === "all" ? true : genre === filters.genre
      })
      .filter((m) => {
        if (!q) return true
        const hay = `${m.title} ${m.author} ${m.description}`.toLowerCase()
        return hay.includes(q)
      })
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  }, [data, query, filters])

  return (
    <div className="w-full bg-white">
      <ManuscriptsHeader
        title="Manuscrits"
        subtitle="Explorez la bibliothèque complète. Recherchez, filtrez, puis ouvrez un manuscrit pour le lire."
      />

      <ManuscriptsFilters
        query={query}
        onQueryChange={setQuery}
        value={filters}
        onChange={setFilters}
        authors={authors}
        genres={genres}
      />

      <ManuscriptsGrid manuscripts={filtered} />
    </div>
  )
}
