export type Project = {
  title: string; period?: string; tags: string[];
  summary: string; link?: string; repo?: string;
};

export const projects: Project[] = [
  {
    title: "Gestion des absences des employés",
    period: "2025",
    tags: ["Java Swing", "JDBC", "JavaMail", "Inno Setup"],
    summary: "Application desktop complète : ajout d'employés, types d'absence, filtrage par date et motif, statistiques mensuelles. Envoi de mot de passe par Gmail. Packagée en installable avec Inno Setup.",
    repo: "https://github.com/mohamedelmouden"
  },
  {
    title: "Site de cours en ligne (x3)",
    period: "2025",
    tags: ["Laravel", "PHP", "Bootstrap", "MySQL"],
    summary: "Trois applications Full Stack basées sur Laravel avec gestion des cours, utilisateurs et authentification.",
   
  },
  {
    title: "Site web avec authentification",
    period: "2026",
    tags: ["React", "Node.js"],
    summary: "Application web avec inscription et authentification des utilisateurs, gestion de session.",
   
  },
  {
    title: "Conversion d'unités physiques",
    period: "2026",
    tags: ["Java Swing", "IntelliJ IDEA"],
    summary: "Application Java Swing de conversion (température, pression, etc.) avec gestion des erreurs d'entrée."
  },
  {
    title: "Centre médical universitaire",
    period: "2025",
    tags: ["PL/SQL", "Oracle", "MERISE", "PowerAMC"],
    summary: "Conception du MCD/MLD et implémentation des tables et règles de gestion en PL/SQL pour un centre médical."
  },
  {
    title: "Architecture réseau multi-sites",
    period: "2025",
    tags: ["Cisco Packet Tracer", "Réseaux"],
    summary: "Conception d'un réseau reliant un siège central avec deux agences, configuration DHCP, FTP, HTTP et adresses IP."
  }
];