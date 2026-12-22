---
title: TINT — Plataforma de watch party
lang: es
order: 1
kicker: Sistemas distribuidos · Proyecto universitario
summary: Una plataforma de watch party donde los amigos ven el mismo fotograma al mismo tiempo, con vídeo sincronizado, chat en vivo, voz y transmisión.
role: Líder de equipo y desarrollador
period: 2026 · Proyecto universitario
repo: https://github.com/TINT-Organization/TINT
stack: [Go, TypeScript, React, Python, C++, Redis, PostgreSQL, WebRTC, Docker]
problem: Ver algo juntos desde lugares distintos se rompe con facilidad. Los relojes de los navegadores no coinciden, las conexiones se detienen y unos cientos de milisegundos de desfase bastan para arruinar un momento compartido.
context: TINT fue un proyecto universitario en equipo, de arquitectura de software. Creció en prototipos sucesivos, y cada uno debía demostrar con mediciones su seguridad, su rendimiento o su resiliencia. Todo tenía que correr en contenedores y en hardware modesto.
decisions:
  - title: Un único reloj autoritativo, guardado como ancla
    context: Los relojes de los navegadores no son confiables, y cualquier réplica del servicio de sincronización puede caerse en cualquier momento.
    decision: El servicio de sincronización, en Go, es la única autoridad sobre la reproducción. Redis guarda un ancla (posición, hora del servidor y velocidad) en lugar de una posición que avanza, y cualquier réplica calcula con ella el fotograma actual.
    consequence: Las réplicas comparten una sola verdad y se corrige a los clientes con más de 500 ms de desfase. A cambio, Redis pasa a ser una dependencia crítica de todas las salas.
  - title: El vídeo va directo al almacenamiento; el trabajo, a una cola
    context: Pasar subidas grandes y tareas de FFmpeg por la API bloquearía las peticiones de los demás.
    decision: El navegador sube el archivo directamente a MinIO con una URL firmada. Redis Streams entrega cada vídeo a un grupo de workers en Python, un evento por lectura.
    consequence: La API nunca transporta vídeo, y otro worker puede retomar las tareas de uno que murió. El procesamiento es asíncrono, así que la interfaz debe mostrar su estado.
  - title: Un ticket por servicio
    context: Un solo token válido para sincronización, chat, voz y transmisión abriría todas las puertas si se filtrara.
    decision: El servicio de identidad emite tickets de corta duración, cada uno con una audiencia que solo acepta un servicio.
    consequence: Un ticket robado tiene un alcance limitado. Los clientes piden más tickets, y eso añade carga al servicio de identidad.
  - title: Un hot spare síncrono para PostgreSQL
    context: Con un solo nodo de base de datos, perderlo detenía todas las escrituras hasta que alguien interviniera.
    decision: Un segundo nodo confirma cada commit. Un centinela lo promueve cuando falla el primario y aísla al anterior, detrás de una única dirección de enrutamiento.
    consequence: La conmutación no pierde escrituras confirmadas. Cada escritura espera al standby, y reincorporar el nodo anterior sigue siendo un paso manual.
outcomes:
  - "Perder el nodo primario de la base de datos supuso unos 4 segundos sin escrituras y ninguna fila confirmada perdida, en tres corridas de prueba. La latencia mediana de escritura subió de 2,9 ms a unos 4,6 ms."
  - "Un segundo worker de medios redujo un lote de diez vídeos de 145,2 s a 125,5 s en una máquina de cuatro núcleos. El límite era la CPU, no el número de workers."
  - "Las primeras pruebas de carga señalaron al servicio de identidad como cuello de botella: su endpoint de tickets empezaba a degradarse por encima de 50 usuarios virtuales. Ese hallazgo llevó al equipo a replicarlo."
  - Treinta y nueve registros de decisiones de arquitectura conservan las razones junto al código.
cover: ../../../assets/covers/greek-theatre.webp
coverAlt: "Gradas de piedra de un antiguo teatro al aire libre que rodean el escenario, con montañas y cielo azul al fondo."
coverCaption: "Un teatro antiguo: la primera watch party"
coverFocus: "50% 45%"
---

## El mismo fotograma, al mismo tiempo

Pulsar play es fácil. Pulsar play para todos es un problema de sistemas distribuidos. TINT trata la posición de una película como algo que se puede calcular, no transmitir: si cada réplica sabe cuándo empezó la reproducción y a qué velocidad, todas saben dónde va ahora.

## Muchos lenguajes, límites claros

Cada dominio usa la herramienta que le conviene. Go sostiene los canales en tiempo real, TypeScript se ocupa de la identidad y las salas, Python procesa los medios y la analítica, y C++ lleva la voz y la transmisión en vivo sobre WebRTC. Lo que evita que eso se vuelva ruido es el contrato entre servicios, escrito y modificado en ambos lados a la vez.

## Liderar y construir

Lideré el equipo y escribí código junto a él. Lo más difícil no fue elegir patrones, sino pedirle a cada uno que se justificara: medir antes, cambiar una sola cosa y volver a medir. Algunos resultados fueron modestos, y nos enseñaron tanto como los buenos.
