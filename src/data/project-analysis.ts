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
  tint: {
    lesson: text(
      "Sincronizar es ponerse de acuerdo sobre el tiempo. Guardar un ancla en lugar de una posición permitió que cualquier réplica respondiera lo mismo, y medir cada cambio evitó confundir un patrón con una mejora.",
      "Synchronising means agreeing on time. Storing an anchor instead of a position let any replica give the same answer, and measuring every change kept us from mistaking a pattern for an improvement.",
    ),
    limitation: text(
      "Las mediciones se hicieron en máquinas únicas y modestas, a menudo con la carga y el sistema en el mismo equipo; no describen un despliegue real. La reincorporación del nodo de base de datos caído sigue siendo manual.",
      "Measurements were taken on single, modest machines, often with the load generator beside the system, so they do not describe a real deployment. Rejoining a failed database node is still manual.",
    ),
    next: text(
      "Separar el procesamiento de vídeo en su propio nodo, para que transcodificar no compita con las peticiones de los usuarios. Añadir un latido por tarea antes de acortar la recuperación de trabajos huérfanos.",
      "Move video processing to its own node so that transcoding stops competing with user requests. Add a heartbeat per job before shortening the recovery of orphaned work.",
    ),
    nodes: [
      node(
        "host",
        "Anfitrión",
        "Host",
        "Crea la sala, sube el vídeo y controla la reproducción. Los invitados entran con un enlace y un apodo.",
        "Creates the room, uploads the video and controls playback. Guests join with a link and a nickname.",
      ),
      node(
        "identity",
        "Identidad y salas",
        "Identity & rooms",
        "Verifica la sesión y emite un ticket de corta duración para cada servicio.",
        "Verifies the session and issues a short-lived ticket for each service.",
      ),
      node(
        "sync",
        "sync-core (Go)",
        "sync-core (Go)",
        "Única autoridad de la reproducción: recibe comandos por WebSocket y mide el desfase de cada cliente.",
        "The only playback authority: receives commands over WebSocket and measures each client's drift.",
      ),
      node(
        "redis",
        "Ancla en Redis",
        "Redis anchor",
        "Guarda posición, hora del servidor y velocidad. Los cambios se aplican de forma atómica con Lua.",
        "Stores position, server time and rate. Changes are applied atomically with Lua.",
      ),
      node(
        "fanout",
        "Réplicas y Pub/Sub",
        "Replicas & Pub/Sub",
        "Un comando aplicado en una réplica llega a los clientes conectados a las demás.",
        "A command applied on one replica reaches the clients connected to the others.",
      ),
      node(
        "room",
        "Sala sincronizada",
        "Synchronized room",
        "Cada navegador aplica el estado y se corrige cuando el desfase supera 500 ms.",
        "Each browser applies the state and is corrected when drift exceeds 500 ms.",
      ),
    ],
    flow: [
      text("Pulsar play", "Press play"),
      text("Autorizar", "Authorise"),
      text("Validar comando", "Validate command"),
      text("Fijar el ancla", "Set the anchor"),
      text("Difundir", "Broadcast"),
      text("Corregir desfase", "Correct drift"),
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
