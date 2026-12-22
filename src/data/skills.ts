import type { Lang } from '../i18n/ui';

/**
 * The skills hall on the landing page. Each group opens with an arch; each
 * skill is a torch with its name carved on a stele. Edit freely: order,
 * wording and the number of torches all flow into the corridor's depth.
 */
type Text = Record<Lang, string>;
export interface Skill {
  name: Text;
  note: Text;
}
export interface SkillGroup {
  numeral: string;
  title: Text;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    numeral: 'I',
    title: { es: 'Gestión', en: 'Management' },
    skills: [
      { name: { es: 'Liderazgo técnico', en: 'Technical leadership' }, note: { es: 'Dar dirección sin apagar el criterio del equipo.', en: 'Giving direction without dimming the team’s judgment.' } },
      { name: { es: 'Decisiones documentadas', en: 'Documented decisions' }, note: { es: 'Cada arquitectura conserva su porqué.', en: 'Every architecture keeps its why.' } },
      { name: { es: 'Mentoría', en: 'Mentorship' }, note: { es: 'Enseñar es la forma más honesta de aprender.', en: 'Teaching is the most honest way to learn.' } },
      { name: { es: 'Planeación iterativa', en: 'Iterative planning' }, note: { es: 'Entregas pequeñas, rumbo claro.', en: 'Small deliveries, a clear course.' } },
      { name: { es: 'Negocio y tecnología', en: 'Business & technology' }, note: { es: 'Traducir propósitos en sistemas.', en: 'Translating purpose into systems.' } },
    ],
  },
  {
    numeral: 'II',
    title: { es: 'Tecnologías', en: 'Technologies' },
    skills: [
      { name: { es: 'Go', en: 'Go' }, note: { es: 'Servicios concurrentes, sobrios y legibles.', en: 'Concurrent services, sober and readable.' } },
      { name: { es: 'TypeScript · Node.js', en: 'TypeScript · Node.js' }, note: { es: 'Tipos que cuentan la intención del dominio.', en: 'Types that tell the domain’s intent.' } },
      { name: { es: 'React', en: 'React' }, note: { es: 'Interfaces que se sienten simples porque están bien pensadas.', en: 'Interfaces that feel simple because they are well thought out.' } },
      { name: { es: 'Python', en: 'Python' }, note: { es: 'Datos, modelos y prototipos con rigor.', en: 'Data, models and prototypes with rigor.' } },
      { name: { es: 'Arquitectura hexagonal', en: 'Hexagonal architecture' }, note: { es: 'El dominio al centro; la infraestructura, reemplazable.', en: 'The domain at the center; infrastructure, replaceable.' } },
      { name: { es: 'Microservicios', en: 'Microservices' }, note: { es: 'Límites claros entre responsabilidades.', en: 'Clear boundaries between responsibilities.' } },
      { name: { es: 'AWS', en: 'AWS' }, note: { es: 'Infraestructura que acompaña al producto.', en: 'Infrastructure that serves the product.' } },
      { name: { es: 'Claude Code', en: 'Claude Code' }, note: { es: 'Desarrollo asistido por IA, con criterio y revisión.', en: 'AI-assisted development, with judgment and review.' } },
      { name: { es: 'Machine learning', en: 'Machine learning' }, note: { es: 'Modelos al servicio de una pregunta.', en: 'Models in service of a question.' } },
    ],
  },
  {
    numeral: 'III',
    title: { es: 'El oficio', en: 'The craft' },
    skills: [
      { name: { es: 'Escritura técnica', en: 'Technical writing' }, note: { es: 'La claridad como forma de respeto.', en: 'Clarity as a form of respect.' } },
      { name: { es: 'Filosofía', en: 'Philosophy' }, note: { es: 'Preguntar antes de construir.', en: 'Asking before building.' } },
      { name: { es: 'Música', en: 'Music' }, note: { es: 'La guitarra me enseña a escuchar.', en: 'The guitar teaches me to listen.' } },
    ],
  },
];
