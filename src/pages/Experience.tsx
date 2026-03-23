import { Helmet } from "react-helmet-async";

const experiences = [
  {
    title: "Architecture Répartie — Spring Boot & APIs",
    company: "FST Marrakech",
    period: "2025-2026",
    description: "Développement d'APIs backend avec Spring Boot, tests avec Postman et Swagger. Application de gestion des absences avec JDBC et JavaMail.",
    tags: ["Spring Boot", "JDBC", "Postman", "Swagger", "JavaMail"]
  },
  {
    title: "Développement Web Full Stack — Laravel & React",
    company: "FST Marrakech",
    period: "2025-2026",
    description: "Réalisation de trois applications Full Stack basées sur Laravel (PHP, PDO, Bootstrap) et un projet React/Node.js avec authentification utilisateur.",
    tags: ["Laravel", "PHP", "React", "Node.js", "Bootstrap"]
  },
  {
    title: "IHM — Java Swing & React",
    company: "FST Marrakech",
    period: "2025-2026",
    description: "Conception d'interfaces graphiques avec Java Swing (JFrame, JTable, Layouts) et développement web avec React et Node.js.",
    tags: ["Java Swing", "React", "Node.js", "IntelliJ IDEA"]
  },
  {
    title: "SGBD — Oracle & PL/SQL",
    company: "FST Marrakech",
    period: "2022025-20263",
    description: "Modélisation MERISE (MCD, MLD, MPD), création de bases de données Oracle, procédures stockées, triggers et curseurs en PL/SQL.",
    tags: ["PL/SQL", "Oracle", "MERISE", "PowerAMC", "SQL*Plus"]
  },
  {
    title: "Réseaux — Cisco Packet Tracer",
    company: "FST Marrakech",
    period: "2025-2026",
    description: "Étude des protocoles OSI et conception d'une architecture réseau multi-sites avec serveurs DHCP, FTP, HTTP et configuration IP.",
    tags: ["Cisco Packet Tracer"]
  }
];

export default function Experience() {
  return (
    <section className="flex flex-col gap-6">
      <Helmet>
        <title>Parcours — {" "}Mohamed EL MOUDEN</title>
        <meta name="description" content="Parcours académique et projets de Mohamed EL MOUDEN." />
      </Helmet>

      <div>
        <h2 className="text-2xl font-semibold">Parcours</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Modules et projets réalisés à la FST Marrakech.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {experiences.map((exp, i) => (
          <article
            key={i}
            className="border rounded-2xl p-5 flex flex-col gap-2 hover:bg-muted/20 transition"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm">{exp.title}</h3>
                <p className="text-xs text-muted-foreground">{exp.company}</p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">{exp.period}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {exp.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {exp.tags.map(t => (
                <span key={t} className="border rounded-full px-2 py-0.5 text-xs text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}