import type { Lang } from '../i18n/ui';

export interface Role {
  period: string;
  location: string;
  title: string;
  org: string;
  points: string[];
}

export const experience: Record<Lang, Role[]> = {
  en: [
    {
      period: 'Apr 2025 — Present',
      location: 'Bogotá, Colombia · Remote',
      title: 'Backend Engineer & Technical PM',
      org: 'Independent Professional',
      points: [
        'Led the end-to-end design of a scalable microservices backend spanning more than five services.',
        'Acted as PMO lead, translating complex business requirements into precise technical specifications.',
        'Automated testing and deployment through CI/CD pipelines on Google Cloud Platform.',
        'Optimized SQL queries and database migrations to protect data integrity as the schema evolved.',
        'Governed the architecture through Architecture Decision Records and Agile leadership.',
      ],
    },
  ],
  es: [
    {
      period: 'Abr 2025 — Actualidad',
      location: 'Bogotá, Colombia · Remoto',
      title: 'Ingeniero Backend y PM Técnico',
      org: 'Profesional independiente',
      points: [
        'Lideré el diseño integral de un backend de microservicios escalable con más de cinco servicios.',
        'Actué como líder de PMO, traduciendo requisitos de negocio complejos en especificaciones técnicas precisas.',
        'Automaticé pruebas y despliegues mediante pipelines de CI/CD en Google Cloud Platform.',
        'Optimicé consultas SQL y migraciones de base de datos para proteger la integridad de los datos durante la evolución del esquema.',
        'Goberné la arquitectura mediante registros de decisiones (ADR) y liderazgo ágil.',
      ],
    },
  ],
};
