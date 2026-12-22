import type { Lang } from '../i18n/ui';

export interface Contribution {
  title: string;
  text: string;
}

export interface Role {
  period: string;
  location: string;
  title: string;
  org: string;
  engagement: string;
  summary: string;
  points: Contribution[];
}

/** Shown on the landing page ("The work") and on the About page. */
export const experience: Record<Lang, Role[]> = {
  en: [
    {
      period: 'Apr 2025 — Present',
      location: 'Bogotá, Colombia · Remote',
      title: 'Backend Engineer & Project Manager',
      org: 'Sinapsis',
      engagement: 'Independent professional',
      summary: 'I lead a small Agile team and build with it, from the first conversation with stakeholders to production.',
      points: [
        { title: 'Agile leadership', text: 'The full development cycle, from requirements and timelines to hands-on code.' },
        { title: 'Product & system design', text: 'User and business goals turned into end-to-end architectures and data flows.' },
        { title: 'Backend architecture', text: 'Microservices in Node.js/TypeScript and Go, under Hexagonal Architecture.' },
        { title: 'Cloud & delivery', text: 'GCP and AWS, with CI/CD through GitHub Actions and SonarQube.' },
        { title: 'Analytics & decisions', text: 'Dashboards for retention, activity and diagnostics, plus first-party telemetry.' },
        { title: 'AI-augmented engineering', text: 'Multi-agent workflows with spec-driven development and TDD, checked against AWS Well-Architected, ISO 25010 and NIST CSF.' },
      ],
    },
  ],
  es: [
    {
      period: 'Abr 2025 — Actualidad',
      location: 'Bogotá, Colombia · Remoto',
      title: 'Ingeniero Backend y Project Manager',
      org: 'Sinapsis',
      engagement: 'Profesional independiente',
      summary: 'Lidero un equipo ágil pequeño y construyo con él, desde la primera conversación con los stakeholders hasta producción.',
      points: [
        { title: 'Liderazgo ágil', text: 'El ciclo de desarrollo completo, de los requisitos y tiempos al código.' },
        { title: 'Producto y diseño de sistemas', text: 'Objetivos de usuarios y negocio convertidos en arquitecturas y flujos de datos de extremo a extremo.' },
        { title: 'Arquitectura backend', text: 'Microservicios en Node.js/TypeScript y Go, con Arquitectura Hexagonal.' },
        { title: 'Nube y entrega', text: 'GCP y AWS, con CI/CD mediante GitHub Actions y SonarQube.' },
        { title: 'Analítica y decisiones', text: 'Tableros de retención, actividad y diagnósticos, además de telemetría propia.' },
        { title: 'Ingeniería aumentada con IA', text: 'Flujos multiagente con desarrollo guiado por especificaciones y TDD, contrastados con AWS Well-Architected, ISO 25010 y NIST CSF.' },
      ],
    },
  ],
};
