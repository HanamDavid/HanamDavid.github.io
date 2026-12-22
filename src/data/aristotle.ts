import type { Lang } from '../i18n/ui';

/**
 * Attested lines only, cited by work and Bekker number. Popular misattributions
 * ("We are what we repeatedly do…", "Quality is not an act…") are Will Durant's,
 * not Aristotle's, and are deliberately excluded.
 */
export interface Quote {
  id: string;
  text: Record<Lang, string>;
  source: Record<Lang, string>;
  /** What the line means for the craft, one sentence. */
  gloss: Record<Lang, string>;
}

export const quotes: Quote[] = [
  {
    id: 'desire-to-know',
    text: {
      en: 'All men by nature desire to know.',
      es: 'Todos los hombres desean por naturaleza saber.',
    },
    source: { en: 'Metaphysics I.1, 980a21', es: 'Metafísica I.1, 980a21' },
    gloss: {
      en: 'Curiosity is not a soft skill; it is where every good diagnosis starts.',
      es: 'La curiosidad no es una habilidad blanda; es donde empieza todo buen diagnóstico.',
    },
  },
  {
    id: 'learn-by-doing',
    text: {
      en: 'For the things we have to learn before we can do them, we learn by doing them.',
      es: 'Lo que hay que aprender para poder hacerlo, lo aprendemos haciéndolo.',
    },
    source: { en: 'Nicomachean Ethics II.1, 1103a32', es: 'Ética a Nicómaco II.1, 1103a32' },
    gloss: {
      en: 'Architecture is learned in production, one honest post-mortem at a time.',
      es: 'La arquitectura se aprende en producción, un post-mortem honesto a la vez.',
    },
  },
  {
    id: 'whole-and-parts',
    text: {
      en: 'The whole is something besides the parts.',
      es: 'El todo es algo además de sus partes.',
    },
    source: { en: 'Metaphysics VIII.6, 1045a10', es: 'Metafísica VIII.6, 1045a10' },
    gloss: {
      en: 'A distributed system is not its services, but the relations between them.',
      es: 'Un sistema distribuido no son sus servicios, sino las relaciones entre ellos.',
    },
  },
  {
    id: 'nothing-in-vain',
    text: {
      en: 'Nature does nothing in vain.',
      es: 'La naturaleza no hace nada en vano.',
    },
    source: { en: 'Politics I.2, 1253a9', es: 'Política I.2, 1253a9' },
    gloss: {
      en: 'Every component should be able to answer the question: what are you for?',
      es: 'Cada componente debería poder responder a la pregunta: ¿para qué existes?',
    },
  },
  {
    id: 'beginning-half',
    text: {
      en: 'The beginning seems to be more than half of the whole.',
      es: 'El principio parece ser más de la mitad del todo.',
    },
    source: { en: 'Nicomachean Ethics I.7, 1098b7', es: 'Ética a Nicómaco I.7, 1098b7' },
    gloss: {
      en: 'Boundaries drawn on day one outlive every framework chosen on day two.',
      es: 'Los límites trazados el primer día sobreviven a cualquier framework elegido el segundo.',
    },
  },
  {
    id: 'one-swallow',
    text: {
      en: 'One swallow does not make a spring, nor does one day.',
      es: 'Una golondrina no hace verano, ni tampoco un solo día.',
    },
    source: { en: 'Nicomachean Ethics I.7, 1098a18', es: 'Ética a Nicómaco I.7, 1098a18' },
    gloss: {
      en: 'One green benchmark is not reliability; sustained behaviour under load is.',
      es: 'Un benchmark en verde no es confiabilidad; el comportamiento sostenido bajo carga sí.',
    },
  },
];

export const quote = (id: string) => quotes.find((q) => q.id === id)!;
