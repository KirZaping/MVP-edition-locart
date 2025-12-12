// src/components/Footer.tsx
import { NavLink, type NavLinkProps, Link } from "react-router"
// Si tu es sur React Router v7, remplace par :
// import { NavLink, type NavLinkProps, Link } from "react-router"

const linkClass: NavLinkProps["className"] = ({ isActive }) =>
  [
    "text-sm transition-colors",
    isActive ? "text-neutral-950" : "text-neutral-600 hover:text-neutral-950",
  ].join(" ")

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        {/* Brand + credits */}
        <div className="space-y-2">
          <Link to="/" className="font-serif text-base tracking-wide text-neutral-950 hover:opacity-80">
            Edition Locart
          </Link>
          <p className="text-xs text-neutral-500">
            © {year} Edition Locart. Tous droits réservés.
          </p>
          <p className="text-xs text-neutral-500">
            Crédits : design & développement —{" "}
            <span className="text-neutral-700">Edition Locart</span>
          </p>
        </div>

        {/* Legal links */}
        <nav className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8" aria-label="Pages légales">
          <NavLink to="/mentions-legales" className={linkClass} end>
            Mentions légales
          </NavLink>
          <NavLink to="/politique-de-confidentialite" className={linkClass} end>
            Politique de confidentialité
          </NavLink>
          <NavLink to="/conditions" className={linkClass} end>
            Conditions d’utilisation
          </NavLink>
          <NavLink to="/cookies" className={linkClass} end>
            Cookies
          </NavLink>
        </nav>
      </div>
    </footer>
  )
}
