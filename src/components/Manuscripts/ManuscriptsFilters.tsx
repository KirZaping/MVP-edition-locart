// src/components/manuscripts/ManuscriptsFilters.tsx
export type ManuscriptsFilterState = {
  status: "published" | "draft" | "all"
  author: string // "all" ou valeur
  genre: string // "all" ou valeur
}

type Props = {
  query: string
  onQueryChange: (v: string) => void
  value: ManuscriptsFilterState
  onChange: (v: ManuscriptsFilterState) => void
  authors: string[]
  genres: string[]
}

export function ManuscriptsFilters({ query, onQueryChange, value, onChange, authors, genres }: Props) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-10">
        <div className="rounded-2xl border border-black/10 bg-white shadow-md">
          <div className="grid gap-3 p-4 md:grid-cols-4">
            {/* Search */}
            <div className="md:col-span-2">
              <label className="sr-only" htmlFor="manuscripts-search">
                Rechercher
              </label>
              <input
                id="manuscripts-search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Rechercher par titre, auteur, description…"
                className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm text-neutral-950 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-[#6F4E37]/35 focus:ring-2 focus:ring-[#6F4E37]/20"
              />
            </div>

            {/* Genre */}
            <div>
              <label className="mb-1 block text-xs font-medium text-neutral-700">Genre</label>
              <select
                value={value.genre}
                onChange={(e) => onChange({ ...value, genre: e.target.value })}
                className="h-12 w-full rounded-xl border border-black/10 bg-white px-3 text-sm text-neutral-950 shadow-sm outline-none transition focus:border-[#6F4E37]/35 focus:ring-2 focus:ring-[#6F4E37]/20"
              >
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {g === "all" ? "Tous" : g}
                  </option>
                ))}
              </select>
            </div>

            {/* Auteur */}
            <div>
              <label className="mb-1 block text-xs font-medium text-neutral-700">Auteur</label>
              <select
                value={value.author}
                onChange={(e) => onChange({ ...value, author: e.target.value })}
                className="h-12 w-full rounded-xl border border-black/10 bg-white px-3 text-sm text-neutral-950 shadow-sm outline-none transition focus:border-[#6F4E37]/35 focus:ring-2 focus:ring-[#6F4E37]/20"
              >
                {authors.map((a) => (
                  <option key={a} value={a}>
                    {a === "all" ? "Tous" : a}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="md:col-span-4">
              <div className="mt-1 flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "published", label: "Publiés" },
                    { id: "draft", label: "Brouillons" },
                    { id: "all", label: "Tous" },
                  ] as const
                ).map((s) => {
                  const active = value.status === s.id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onChange({ ...value, status: s.id })}
                      className={[
                        "rounded-xl px-3 py-2 text-sm transition",
                        active
                          ? "bg-[#6F4E37] !text-white shadow-md"
                          : "border border-black/10 bg-white text-neutral-800 hover:border-[#6F4E37]/25 hover:bg-[#6F4E37]/5",
                      ].join(" ")}
                    >
                      {s.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 px-4 py-3 text-xs text-neutral-500">
            Astuce : ajoute ensuite des filtres “thème”, “année”, “durée de lecture” sans changer le design.
          </div>
        </div>
      </div>
    </section>
  )
}
