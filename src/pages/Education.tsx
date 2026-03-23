import { education, type Education } from "@/data/education";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function fmt(s?: string) {
  if (!s) return "Présent";
  const [y, m] = s.split("-");
  return `${m}/${y}`;
}

export default function EducationPage() {
  return (
    <section className="flex flex-col gap-8">
      <Helmet>
        <title>Formations — Mohamed EL MOUDEN</title>
        <meta name="description" content="Formations de Mohamed EL MOUDEN à la FST Marrakech." />
      </Helmet>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Formations</h2>
          <p className="text-sm text-zinc-500 mt-1">Parcours académique à la FST Marrakech.</p>
        </div>
        <Link to="/" className="text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-800 rounded-lg px-3 py-2 transition">
          ← Accueil
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        {education.map((e: Education) => (
          <article key={e.school + e.start}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col gap-4 hover:border-zinc-600 transition">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-bold text-zinc-100">
                  {e.degree}{e.field ? ` — ${e.field}` : ""}
                </h3>
                <p className="text-sm text-indigo-400 mt-0.5">{e.school}</p>
              </div>
              <span className="text-xs font-mono text-zinc-500 shrink-0">
                {fmt(e.start)} — {fmt(e.end)}
                {e.location ? ` · ${e.location}` : ""}
              </span>
            </div>

            {e.courses && e.courses.length > 0 ? (
              <div>
                <p className="text-xs text-zinc-600 uppercase tracking-widest mb-2">Cours</p>
                <div className="flex flex-wrap gap-1.5">
                  {e.courses.slice(0, 5).map((c: string) => (
                    <span key={c} className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-400 text-xs">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {e.highlights && e.highlights.length > 0 ? (
              <div>
                <p className="text-xs text-zinc-600 uppercase tracking-widest mb-2">Points clés</p>
                <ul className="flex flex-col gap-1">
                  {e.highlights.map((h: string) => (
                    <li key={h} className="text-xs text-zinc-500 flex gap-2">
                      <span className="text-indigo-400">→</span> {h}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}