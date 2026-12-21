import type { Lang } from "../i18n/ui";
type Text = Record<Lang, string>;
export interface SystemNode {
  id: string;
  title: Text;
  detail: Text;
}
export interface ProjectAnalysis {
  lesson: Text;
  limitation: Text;
  next: Text;
  nodes: SystemNode[];
  flow: Text[];
}
const text = (es: string, en: string): Text => ({ es, en });
const node = (
  id: string,
  es: string,
  en: string,
  desc: string,
  english: string,
): SystemNode => ({ id, title: text(es, en), detail: text(desc, english) });
export const projectAnalysis: Record<string, ProjectAnalysis> = {
  "microservices-platform": {
    lesson: text(
      "La frontera del dominio es la decisión que más simplifica el resto. Separar capacidades y registrar los compromisos en ADR permite que la arquitectura sea comprensible tanto para ingeniería como para negocio.",
      "The domain boundary is the decision that simplifies everything else. Capability boundaries and written ADRs make the architecture legible to engineering and business alike.",
    ),
    limitation: text(
      "La autonomía de los servicios introduce coordinación, versiones de contratos y consistencia eventual. La documentación describe resultados cualitativos; no publica latencias, volumen de tráfico ni costos operativos comparables.",
      "Service autonomy introduces coordination, contract versioning and eventual consistency. The documentation describes qualitative outcomes, without comparable latency, traffic or operating-cost measurements.",
    ),
    next: text(
      "Validar los contratos entre servicios, documentar la recuperación ante fallos y medir el comportamiento antes de optimizar. Mantener las migraciones expand/contract y las pruebas de dominio como parte del cambio cotidiano.",
      "Validate service contracts, document failure recovery and measure behaviour before optimising. Keep expand/contract migrations and domain tests part of everyday changes.",
    ),
    nodes: [
      node(
        "client",
        "Solicitud",
        "Request",
        "Una petición representa una intención de negocio; todavía no conoce la persistencia.",
        "A request represents business intent without knowing persistence.",
      ),
      node(
        "transport",
        "Adaptador HTTP",
        "HTTP adapter",
        "Traduce transporte a una entrada del caso de uso. La regla de negocio no pertenece al controlador.",
        "Translates transport into a use-case input. Business rules do not belong in the controller.",
      ),
      node(
        "application",
        "Caso de uso",
        "Use case",
        "Coordina la operación e invoca el dominio a través de límites explícitos.",
        "Coordinates the operation and invokes the domain through explicit boundaries.",
      ),
      node(
        "domain",
        "Dominio",
        "Domain",
        "Entidades e invariantes independientes del ORM, HTTP y la infraestructura.",
        "Entities and invariants independent of the ORM, HTTP and infrastructure.",
      ),
      node(
        "ports",
        "Puertos de salida",
        "Outbound ports",
        "Contratos de repositorio y publicación de eventos definidos desde el núcleo.",
        "Repository and event-publishing contracts defined by the core.",
      ),
      node(
        "infra",
        "Datos y eventos",
        "Data & events",
        "Adaptadores de PostgreSQL y eventos. Las capacidades mantienen la propiedad de sus datos.",
        "PostgreSQL and event adapters. Capabilities own their data.",
      ),
    ],
    flow: [
      text("Intención de negocio", "Business intent"),
      text("Validación de entrada", "Input validation"),
      text("Coordinación", "Coordination"),
      text("Invariantes", "Invariants"),
      text("Contrato de salida", "Output contract"),
      text("Persistir / publicar", "Persist / publish"),
    ],
  },
  "soter-katholikos": {
    lesson: text(
      "La permanencia del conocimiento depende más del modelo del contenido que de su presentación. Markdown y Git hacen que los textos sean portables, revisables y atribuibles.",
      "Knowledge lasts through its content model more than its presentation. Markdown and Git make the texts portable, reviewable and attributable.",
    ),
    limitation: text(
      "Git exige un aprendizaje inicial a colaboradores no técnicos. La búsqueda avanzada y las funciones dinámicas requieren trabajo adicional; el sitio estático prioriza lectura, simplicidad y permanencia.",
      "Git has an initial learning curve for non-technical contributors. Advanced search and dynamic features need additional work; the static site prioritises reading, simplicity and permanence.",
    ),
    next: text(
      "Mejorar la guía editorial y la validación de fuentes y metadatos. Evaluar un índice de búsqueda estático sin convertir la biblioteca en un servicio que deba operarse.",
      "Improve editorial guidance and source and metadata validation. Evaluate a static search index without turning the library into a service that needs operating.",
    ),
    nodes: [
      node(
        "author",
        "Colaborador",
        "Contributor",
        "Propone un texto mediante un fork y un pull request.",
        "Proposes a text through a fork and pull request.",
      ),
      node(
        "review",
        "Revisión editorial",
        "Editorial review",
        "Los cambios conservan atribución, revisión e historial en Git.",
        "Changes retain attribution, review and history in Git.",
      ),
      node(
        "corpus",
        "Corpus Markdown",
        "Markdown corpus",
        "Texto y front matter organizados por autor, época y tradición.",
        "Text and front matter organised by author, era and tradition.",
      ),
      node(
        "build",
        "Compilación Hugo",
        "Hugo build",
        "Transforma el contenido sin requerir una base de datos en producción.",
        "Transforms content without requiring a production database.",
      ),
      node(
        "theme",
        "Tema katholikOS",
        "katholikOS theme",
        "La presentación se puede reemplazar sin modificar el corpus.",
        "Presentation can be replaced without changing the corpus.",
      ),
      node(
        "reader",
        "Lectura estática",
        "Static reading",
        "HTML servido desde hosting estático: sin servidor de aplicación.",
        "HTML served from static hosting, with no application server.",
      ),
    ],
    flow: [
      text("Proponer", "Propose"),
      text("Revisar", "Review"),
      text("Versionar", "Version"),
      text("Compilar", "Build"),
      text("Presentar", "Present"),
      text("Leer y compartir", "Read & share"),
    ],
  },
  afda: {
    lesson: text(
      "El modelo aprende patrones, pero la calidad de la evaluación decide cuánto podemos creerle. La diferencia de 17 puntos entre entrenamiento y validación es más instructiva que una cifra aislada.",
      "The model learns patterns, but evaluation quality determines how much we can trust it. The 17-point gap between training and validation is more instructive than an isolated score.",
    ),
    limitation: text(
      "La muestra es pequeña y la brecha de generalización sigue abierta. Las cifras provienen de la validación reportada por el repositorio, no de una evaluación clínica ni de un conjunto externo independiente.",
      "The sample is small and the generalisation gap remains open. Figures come from repository-reported validation, not a clinical evaluation or an independent external dataset.",
    ),
    next: text(
      "Separar participantes entre entrenamiento y evaluación, ampliar los datos y estudiar aumentación de audio. Comparar contra un modelo base y revisar errores antes de aumentar la complejidad.",
      "Separate speakers between training and evaluation, expand the dataset and study audio augmentation. Compare against a baseline and review errors before adding complexity.",
    ),
    nodes: [
      node(
        "audio",
        "Grabación de voz",
        "Voice recording",
        "Grabaciones de DementiaNet; el conjunto original contiene 359 grabaciones, 131 de pacientes.",
        "DementiaNet recordings; the original dataset contains 359 recordings, 131 from patients.",
      ),
      node(
        "segments",
        "Ventanas de 4 s",
        "4-second windows",
        "Filtrado, segmentación y balanceo: 202 muestras por clase en el conjunto preparado.",
        "Filtering, segmentation and balancing: 202 samples per class in the prepared dataset.",
      ),
      node(
        "mfcc",
        "Características MFCC",
        "MFCC features",
        "Una representación compacta de la envolvente espectral de la voz.",
        "A compact representation of the spectral envelope of speech.",
      ),
      node(
        "conv",
        "Conv1D + pooling",
        "Conv1D + pooling",
        "Extrae patrones locales con normalización y reducción dimensional.",
        "Extracts local patterns with normalisation and dimensionality reduction.",
      ),
      node(
        "lstm",
        "Memoria LSTM",
        "LSTM memory",
        "Modela la evolución temporal de los patrones vocales.",
        "Models the temporal evolution of vocal patterns.",
      ),
      node(
        "score",
        "Probabilidad",
        "Probability",
        "Salida sigmoide de investigación. No constituye un diagnóstico.",
        "Research sigmoid output. It does not constitute a diagnosis.",
      ),
    ],
    flow: [
      text("Obtener señal", "Acquire signal"),
      text("Preparar muestras", "Prepare samples"),
      text("Representar", "Represent"),
      text("Patrones locales", "Local patterns"),
      text("Dinámica temporal", "Temporal dynamics"),
      text("Evaluar", "Evaluate"),
    ],
  },
  aim: {
    lesson: text(
      "El límite alrededor del proveedor de IA importa tanto como el modelo. Un único adaptador en servidor concentra credenciales, prompts y la posibilidad de cambiar de proveedor.",
      "The boundary around the AI provider matters as much as the model. A single server adapter centralises credentials, prompts and the ability to switch providers.",
    ),
    limitation: text(
      "Es un proyecto académico temprano. La documentación no publica mediciones de aprendizaje, costo por conversación ni precisión pedagógica. La utilidad educativa necesita una evaluación propia.",
      "This is an early academic project. The documentation does not publish learning outcomes, conversation cost or pedagogical accuracy. Educational usefulness needs its own evaluation.",
    ),
    next: text(
      "Diseñar preguntas de evaluación educativa y revisar respuestas erróneas. Definir límites de uso, tiempos de espera y una experiencia clara cuando el proveedor de IA no esté disponible.",
      "Design educational evaluation questions and review incorrect answers. Define usage limits, timeouts and a clear experience when the AI provider is unavailable.",
    ),
    nodes: [
      node(
        "learner",
        "Estudiante",
        "Learner",
        "Plantea una pregunta económica en lenguaje cotidiano.",
        "Asks an economic question in everyday language.",
      ),
      node(
        "react",
        "Interfaz React",
        "React interface",
        "Gestiona el diálogo y presenta la respuesta; no contiene credenciales del proveedor.",
        "Manages dialogue and presents responses without provider credentials.",
      ),
      node(
        "django",
        "API Django",
        "Django API",
        "Expone el contrato REST y controla el acceso al backend.",
        "Exposes the REST contract and controls backend access.",
      ),
      node(
        "prompts",
        "Orquestación",
        "Orchestration",
        "Mantiene los prompts y la lógica de conversación en el servidor.",
        "Keeps prompts and conversation logic on the server.",
      ),
      node(
        "adapter",
        "Adaptador de IA",
        "AI adapter",
        "Una frontera sustituible para llamar al proveedor del modelo.",
        "A replaceable boundary for calling the model provider.",
      ),
      node(
        "reply",
        "Respuesta e historial",
        "Response & history",
        "Devuelve una explicación a la interfaz y gestiona el historial desde el backend.",
        "Returns an explanation to the interface and manages history from the backend.",
      ),
    ],
    flow: [
      text("Preguntar", "Ask"),
      text("Enviar", "Send"),
      text("Validar", "Validate"),
      text("Preparar contexto", "Prepare context"),
      text("Consultar modelo", "Query model"),
      text("Explicar", "Explain"),
    ],
  },
};
