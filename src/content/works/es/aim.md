---
title: AIm — Alfabetización económica con IA
lang: es
order: 4
kicker: IA aplicada · Full-stack
summary: Una aplicación web educativa que usa una IA conversacional para hacer accesibles los conceptos económicos.
role: Desarrollador full-stack
period: Proyecto académico
repo: https://github.com/HanamDavid/AIm
stack: [Python, Django, React, API de proveedor de IA, REST]
problem: La alfabetización económica influye en decisiones cotidianas, pero el material suele ser árido, abstracto e intimidante para quien empieza.
context: El objetivo era un compañero de aprendizaje que respondiera en lenguaje sencillo, dentro de un alcance lo bastante pequeño para construir e iterar rápido.
decisions:
  - title: Backend y frontend desacoplados
    context: La interfaz conversacional y la orquestación de la IA evolucionan a velocidades distintas.
    decision: Un backend en Django expone una API que es dueña de los prompts, las llamadas a la IA y la persistencia. Un frontend en React, separado, es dueño de la interfaz de conversación.
    consequence: Cada lado se despliega y cambia de forma independiente. A cambio, hay un contrato de API que mantener y CORS que configurar.
  - title: El modelo detrás de una frontera de servidor
    context: Llamar al proveedor de IA desde el navegador expondría credenciales y dispersaría la lógica de prompts.
    decision: Todas las llamadas al modelo pasan por el backend, que actúa como único adaptador hacia el proveedor de IA.
    consequence: Las llaves quedan en el servidor, los prompts se versionan en un solo lugar y el proveedor puede cambiarse sin tocar la interfaz.
outcomes:
  - Un tutor conversacional funcional para economía introductoria.
  - Una separación limpia entre interfaz, orquestación y proveedor del modelo.
  - Código abierto bajo licencia MIT.
cover: ../../../assets/covers/old-coins.webp
coverAlt: "Monedas antiguas ordenadas en filas bajo una luz cálida y tenue."
coverCaption: "Cada moneda cuenta una economía"
coverFocus: "42% 50%"
---

## Aprender preguntando

La mayoría de las personas no aprende economía con libros de texto. La aprende con las preguntas que de verdad tiene. AIm parte de esa idea: en lugar de un temario, ofrece una conversación.

## Una arquitectura pequeña y honesta

La arquitectura es deliberadamente simple. Una interfaz en React maneja el diálogo. Un backend en Django es dueño de todo lo que no debería vivir en un navegador: credenciales, prompts e historial. El proveedor de IA queda detrás de un único adaptador, así que el resto del sistema nunca depende de él directamente.

Es un proyecto temprano, y uno instructivo. Fue la primera vez que vi cuánto importa la **frontera** alrededor de un modelo, a menudo más que el modelo mismo.
