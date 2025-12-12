// src/components/Header.tsx
import { useMemo, useState } from "react"
import { Link, NavLink, type NavLinkProps } from "react-router"


type User = { name: string }

type HeaderProps = {
  user?: User | null
}

const NAV = [
  { label: "Manuscrits", to: "/manuscrits" },
  { label: "Dashboard", to: "/dashboard" },
]

const navClass: NavLinkProps["className"] = ({ isActive }) =>
  [
    "text-sm transition-colors",
    isActive ? "text-[#6F4E37]" : "text-neutral-700 hover:text-[#6F4E37]",
  ].join(" ")

function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const a = parts[0]?.[0] ?? ""
  const b = parts.length > 1 ? parts[parts.length - 1][0] : ""
  return (a + b).toUpperCase() || "U"
}

export function Header({ user }: HeaderProps) {
  const [open, setOpen] = useState(false)

  const initials = useMemo(() => (user?.name ? initialsFromName(user.name) : ""), [user?.name])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Brand */}
        <Link
          to="/"
          className="font-serif text-base tracking-wide text-[#6F4E37] hover:text-[#5E3F2B] transition-colors"
          aria-label="Accueil"
        >
          Edition Locart
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass} end>
              {item.label}
            </NavLink>
          ))}

          {!user ? (
            <NavLink to="/connexion" className={navClass} end>
              Connexion
            </NavLink>
          ) : (
            <Link
              to="/compte"
              className="group inline-flex items-center gap-3 rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm transition hover:border-black/15 hover:shadow"
              aria-label="Compte"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#6F4E37]/10 text-xs font-medium text-[#6F4E37]">
                {initials}
              </span>
              <span className="max-w-[180px] truncate">{user.name}</span>
            </Link>
          )}
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-neutral-800 shadow-sm transition hover:border-black/15 md:hidden"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>
      </div>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-black/10 bg-white md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "rounded-xl px-3 py-2 text-sm transition",
                    "border border-transparent hover:border-black/10 hover:bg-black/5",
                    isActive ? "text-[#6F4E37]" : "text-neutral-700",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}

            {!user ? (
              <NavLink
                to="/connexion"
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "rounded-xl px-3 py-2 text-sm transition",
                    "border border-transparent hover:border-[#6F4E37]/25 hover:bg-[#6F4E37]/5",
                    isActive ? "text-neutral-950" : "text-neutral-700",
                  ].join(" ")
                }
              >
                Connexion
              </NavLink>
            ) : (
              <Link
                to="/compte"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-neutral-800 shadow-sm"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-black/5 text-xs font-medium text-neutral-900">
                  {initials}
                </span>
                <span className="truncate">{user.name}</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
