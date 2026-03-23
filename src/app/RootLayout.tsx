import { Outlet, NavLink } from "react-router-dom";

export default function RootLayout() {
  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <nav className="mx-auto max-w-5xl flex items-center justify-between px-6 py-4">
          <NavLink to="/" className="text-sm font-mono font-bold text-indigo-400 tracking-widest hover:text-indigo-300 transition">
            Home
          </NavLink>
          <div className="flex items-center gap-6 text-sm">
            {[
              { to: "/projects", label: "Projets" },
              { to: "/experience", label: "Parcours" },
              { to: "/education", label: "Formations" },
              { to: "/certifications", label: "Certifications" },
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  isActive
                    ? "text-indigo-400 font-medium"
                    : "text-zinc-400 hover:text-zinc-100 transition"
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} — Mohamed EL MOUDEN
      </footer>
    </div>
  );
}