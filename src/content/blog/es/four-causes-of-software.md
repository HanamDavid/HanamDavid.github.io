---
title: 'Las cuatro causas de un servicio'
description: 'Leer la arquitectura hexagonal con Aristóteles: causa material, formal, eficiente y final, y por qué la última debería ir primero.'
lang: es
date: 2026-10-05
tags: [arquitectura, filosofía, hexagonal]
cover: ../../../assets/covers/aristotle.webp
coverAlt: "Busto de mármol de Aristóteles con un manto de piedra veteada."
coverCaption: "Aristóteles, busto de mármol"
coverFocus: "50% 22%"
---

Aristóteles pensaba que para *entender* algo hay que poder responder cuatro preguntas distintas sobre ello. Llamó a esas respuestas sus cuatro causas (*aitiai*, Física II.3). Resultan ser una lista de chequeo inusualmente buena para diseñar un servicio.

## Causa material: ¿de qué está hecho?

Para una estatua, bronce. Para un servicio: PostgreSQL, un broker de mensajes, un runtime de contenedores, una cuenta en la nube. Es la capa que la mayoría de equipos discute primero, y la que *menos* debería importarle al dominio. En términos de puertos y adaptadores, la causa material vive por completo en los **adaptadores secundarios**.

## Causa formal: ¿cuál es su forma?

La figura que hace del bronce una estatua y no un bulto. En software, es el **modelo de dominio**: las entidades, invariantes y reglas que hacen que un pedido sea un pedido. Debería poder expresarse sin mencionar el material. Si no puedes describir tu núcleo sin decir "tabla" o "tópico", el material se filtró en la forma.

## Causa eficiente: ¿qué lo produce?

La mano del escultor. En un servicio, es lo que *inicia el cambio*: los casos de uso, disparados por peticiones HTTP, consumidores de colas o planificadores. Son los **adaptadores primarios** y los puertos de entrada que invocan.

## Causa final: ¿para qué es?

El *telos*, aquello en vista de lo cual la cosa existe. Para Aristóteles era la causa más importante, y es la que más a menudo queda implícita en el software. ¿Por qué existe este servicio? ¿Qué pregunta de negocio responde que ningún otro responde?

> La naturaleza no hace nada en vano. — Política I.2

## Por qué importa el orden

Los equipos suelen diseñar en el orden *material → eficiente → formal*, y descubren la causa *final* en producción. La arquitectura hexagonal invierte ese orden en silencio: parte del propósito, exprésalo como forma, deja que los casos de uso lo pongan en movimiento y elige los materiales al final, detrás de puertos, donde pueden reemplazarse.

Un servicio que puede responder las cuatro preguntas no solo está bien estructurado. Es *inteligible*, que es lo más cerca que el software llega a estar bien hecho.
