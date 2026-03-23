export type Education = {
  school: string; degree: string; field?: string;
  location?: string; start: string; end?: string;
  courses?: string[]; highlights?: string[];
};

export const education: Education[] = [
  {
    school: "Faculté des Sciences et Techniques de Marrakech",
    degree: "Licence",
    field: "Systèmes Informatiques Répartis (SIR)",
    location: "Marrakech",
    start: "2025-09",
    courses: [
      "Développement Web Full Stack",
      "Administration linux / Systeme d exploitation",
      "Architecture Répartie",
      "Bases de données réparties",
      "POO Java & IHM",
      "UML & MERISE"
    ],
    highlights: [
      "Projets Laravel, React, Node.js, Spring Boot",
      "Application Java Swing packagée avec Inno Setup",
      "Modélisation réseau avec Cisco Packet Tracer"
    ]
  },
  {
    school: "Faculté des Sciences et Techniques de Marrakech",
    degree: "DEUST",
    field: "Informatique",
    location: "Marrakech",
    start: "2022-09",
    end: "2025-06",
    courses: [
      "Algorithmique",
      "Programmation C",
      "Structurede donné avec C",

    ]
  }
];