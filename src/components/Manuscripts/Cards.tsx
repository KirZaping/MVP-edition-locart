// src/components/Cards.tsx
import { Link } from "react-router"

export type Manuscript = {
    id: string
    title: string
    author: string
    description: string
    coverUrl: string
    publishedAt: string // ISO (ex: "2025-12-01")
    status: "published" | "draft"
    slug?: string
}

function formatDateFR(iso: string) {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return iso
    return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "long", year: "numeric" }).format(d)
}

function excerpt(text: string, limit = 120) {
    const t = text.trim()
    return t.length > limit ? t.slice(0, limit).trim() + "…" : t
}

type ManuscriptCardProps = {
    manuscript: Manuscript
}

export function ManuscriptCard({ manuscript }: ManuscriptCardProps) {
    const href = manuscript.slug ? `/manuscrits/${manuscript.slug}` : `/manuscrits/${manuscript.id}`

    return (
        <Link
            to={href}
            className="group relative block overflow-hidden rounded-2xl border border-black/10 bg-white shadow-md transition hover:-translate-y-1.5 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
            aria-label={`Ouvrir le manuscrit ${manuscript.title}`}
        >
            <div className="relative aspect-[4/5]">
                <img
                    src={manuscript.coverUrl}
                    alt={`Couverture : ${manuscript.title}`}
                    className="h-full w-full object-cover transition-transform duration-500"
                    loading="lazy"
                />

                {/* Overlay lisibilité (toujours actif) */}
                <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                    aria-hidden="true"
                />

                {/* Titre (toujours visible) */}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 transition-opacity duration-200 group-hover:opacity-0">
                    <div className="inline-block rounded-xl bg-black/35 px-3 py-2 backdrop-blur-sm">
                        <h3 className="font-serif text-xl font-bold leading-tight tracking-tight !text-white">
                            {manuscript.title}
                        </h3>
                    </div>
                </div>


                {/* Overlay hover (plein écran, sans blur) */}
                <div className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="absolute inset-0 bg-black/25" />

                    <div className="absolute inset-x-0 bottom-0 p-4">
                        <div className="w-full rounded-2xl border border-white/15 bg-white/92 px-4 py-4 shadow-lg">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-700">
                                <span className="font-medium text-neutral-900">{manuscript.author}</span>
                                <span className="text-neutral-400">•</span>
                                <span>{formatDateFR(manuscript.publishedAt)}</span>
                            </div>
                            <p className="mt-2 text-sm leading-6 text-neutral-700">
                                {excerpt(manuscript.description, 160)}
                            </p>
                        </div>
                    </div>
                </div>



            </div>
        </Link>
        
    )
}
