// src/components/Newsletter.tsx
import { useMemo, useState } from "react"

type NewsletterProps = {
    title?: string
    subtitle?: string
    onSubmitEmail?: (email: string) => Promise<void> | void
}

function isValidEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function Newsletter({
    title = "Newsletter",
    subtitle = "Recevez les dernières parutions et notes d’écriture. Un email suffit.",
    onSubmitEmail,
}: NewsletterProps) {
    const [email, setEmail] = useState("")
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
    const [message, setMessage] = useState<string>("")

    const canSubmit = useMemo(() => isValidEmail(email) && status !== "loading", [email, status])

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setMessage("")

        const value = email.trim()
        if (!isValidEmail(value)) {
            setStatus("error")
            setMessage("Email invalide.")
            return
        }

        try {
            setStatus("loading")
            await onSubmitEmail?.(value)
            setStatus("success")
            setMessage("Inscription enregistrée.")
            setEmail("")
        } catch {
            setStatus("error")
            setMessage("Impossible de vous inscrire pour le moment.")
        }
    }

    return (
        <section className="relative w-full overflow-hidden bg-white">
            {/* Fond chaud (halo discret) */}
            {/* <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-20 left-1/2 h-56 w-[900px] -translate-x-1/2 rounded-[999px] bg-[#6F4E37]/8 blur-3xl" />
                <div className="absolute -bottom-28 left-1/2 h-60 w-[760px] -translate-x-1/2 rounded-[999px] bg-[#C98A5A]/7 blur-3xl" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#6F4E37]/[0.035] via-transparent to-transparent" />
            </div> */}


            <div className="relative mx-auto max-w-6xl px-4 py-16">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-serif text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                        {title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-neutral-600 sm:text-base">{subtitle}</p>
                </div>

                <div className="mx-auto mt-10 max-w-2xl">
                    <div className="rounded-2xl border border-black/10 bg-white shadow-md">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                            <label className="sr-only" htmlFor="newsletter-email">
                                Email
                            </label>

                            <input
                                id="newsletter-email"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                placeholder="Votre email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm text-neutral-950 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-[#6F4E37]/35 focus:ring-2 focus:ring-[#6F4E37]/20"
                            />

                            <button
                                type="submit"
                                disabled={!canSubmit}
                                className="h-12 shrink-0 rounded-xl bg-[#6F4E37] px-5 text-sm font-medium text-white shadow-md transition hover:bg-[#5E3F2B] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {status === "loading" ? "Inscription…" : "S’inscrire"}
                            </button>
                        </form>

                        <div className="px-4 pb-4">
                            <p className="text-xs text-neutral-500">
                                En vous inscrivant, vous acceptez de recevoir des emails d’Edition Locart. Désinscription possible à tout moment.
                            </p>

                            {message && (
                                <p
                                    className={[
                                        "mt-3 text-sm",
                                        status === "success" ? "text-emerald-700" : "text-rose-700",
                                    ].join(" ")}
                                    role="status"
                                >
                                    {message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* petit accent visuel */}
                    <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-[#6F4E37]/35 to-transparent" />
                </div>
            </div>
        </section>
    )
}
