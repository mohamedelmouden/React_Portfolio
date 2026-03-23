import { profile } from "@/data/profile";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <section className="grid gap-10 md:grid-cols-2 items-center py-8">
      <Helmet>
        <title>{profile.name} — Portfolio</title>
        <meta name="description" content={profile.about} />
      </Helmet>

      {/* Colonne gauche */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
            {profile.location}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {profile.name}
          </h1>
          <p className="text-lg text-muted-foreground font-light">
            {profile.role}
          </p>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
          {profile.about}
        </p>

        {/* Liens */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-muted transition"
          >
            Projets
          </Link>
          
          {profile.socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg border text-sm hover:bg-muted transition"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Langues */}
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {profile.languages.map(l => (
            <span key={l.name} className="border rounded-full px-3 py-1">
              {l.name} — {l.level}
            </span>
          ))}
        </div>
      </div>

      {/* Colonne droite — Stack */}
      <div className="flex flex-col gap-4 text-sm">
        {Object.entries(profile.skills).map(([cat, items]) => (
          <div key={cat}>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2 capitalize">
              {cat}
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map(skill => (
                <span key={skill} className="border rounded-full px-3 py-1 text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}