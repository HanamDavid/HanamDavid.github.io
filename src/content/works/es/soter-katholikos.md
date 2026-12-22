---
title: Soter Katholikos
lang: es
order: 2
kicker: Código abierto · Arquitectura del conocimiento
summary: Una biblioteca abierta y gratuita para estudiar la fe y a los Padres de la Iglesia, construida como sitio estático que cualquiera puede leer, bifurcar y ampliar.
role: Autor y mantenedor
period: Código abierto
repo: https://github.com/HanamDavid/soterkatholikos
stack: [Hugo, Plantillas Go, Markdown, Hosting estático, Contribución vía Git]
problem: El material patrístico y teológico serio suele estar tras muros de pago o disperso en sitios de calidad desigual.
context: El proyecto no tenía presupuesto, debía sobrevivir sin servidor y tenía que invitar contribuciones de personas que son académicas, no ingenieras.
diagram: corpus
decisions:
  - title: Sitio estático en lugar de un CMS dinámico
    context: Un CMS con base de datos implicaba costos de hosting, parches y un punto único de falla.
    decision: El contenido es Markdown plano que Hugo compila a HTML estático y se sirve desde hosting estático gratuito.
    consequence: No hay nada que operar y casi nada que atacar, y el sitio carga rápido en cualquier lugar. A cambio, las funciones interactivas requieren un paso de build o código en el cliente.
  - title: El contenido como fuente de verdad
    context: El corpus debe sobrevivir a cualquier tema o framework.
    decision: Los textos viven como Markdown con front matter en una taxonomía de carpetas clara. El tema propio katholikOS es una capa de presentación reemplazable.
    consequence: La biblioteca puede cambiar de diseño o migrar sin tocar un solo texto. Es la misma separación de puertos y adaptadores, aplicada al conocimiento.
  - title: Git como flujo editorial
    context: Los colaboradores necesitaban revisión, atribución e historial sin herramientas a medida.
    decision: Las contribuciones siguen un flujo documentado de fork, edición y pull request (CONTRIBUTING.md).
    consequence: Cada cambio queda revisado y atribuido. La barrera para personas no técnicas es mayor, así que la guía importa.
outcomes:
  - Una biblioteca sin costo ni servidor que cualquiera puede leer, citar o bifurcar.
  - Un modelo de contenido que mantiene los textos independientes de la presentación.
  - Un camino abierto de contribución, con revisión e historial completo.
snippets:
  - label: Arquetipo de contenido
    file: archetypes/default.md
    lang: yaml
    code: |
      ---
      title: "{{ replace .File.ContentBaseName "-" " " | title }}"
      date: {{ .Date }}
      author: ""          # Padre de la Iglesia o académico
      era: ""             # p. ej. Apostólica, Nicena, Post-nicena
      tradition: ""       # Griega, Latina, Siríaca…
      sources: []         # ediciones críticas y traducciones
      draft: true
      ---
cover: ../../../assets/covers/theotokos-mosaic.webp
coverAlt: "Mosaico bizantino dorado de la Virgen con el Niño en un trono entre dos emperadores, bajo un arco."
coverCaption: "Mosaico de la Theotokos, Santa Sofía"
coverFocus: "50% 60%"
---

## Por qué existe

Los escritos de los Padres de la Iglesia están entre los textos más importantes de la tradición occidental, pero estudiarlos en serio suele exigir dinero, acceso institucional o mucha paciencia. Soter Katholikos (*el Salvador universal*) es mi pequeño intento de bajar esa barrera.

## Ingeniería para la permanencia

Una biblioteca debería ser lo opuesto a una startup: cambiar despacio y durar mucho. Ese principio guió cada decisión técnica. No hay servidor, base de datos ni dependencias en tiempo de ejecución. Solo hay texto, estructura y un paso de build.

Lo interesante no es la tecnología sino el **modelo de contenido**. Los textos se organizan por autor, época y tradición, de modo que la estructura del corpus refleja la historia que describe.

## Un atelier abierto

Las contribuciones llegan como pull requests. Cada una se revisa y se atribuye, y el historial completo se conserva. Es la misma disciplina que aplico al código en producción, al servicio de otro tipo de oficio.
