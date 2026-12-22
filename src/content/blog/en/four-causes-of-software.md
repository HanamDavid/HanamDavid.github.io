---
title: 'The Four Causes of a Service'
description: 'Reading hexagonal architecture through Aristotle: material, formal, efficient and final causes, and why the last one should come first.'
lang: en
date: 2026-10-05
tags: [architecture, philosophy, hexagonal]
cover: ../../../assets/covers/aristotle.webp
coverAlt: "Marble bust of Aristotle with a draped cloak of veined stone."
coverCaption: "Aristotle, marble bust"
coverFocus: "50% 22%"
---

Aristotle thought that to *understand* a thing you must be able to answer four different questions about it. He called the answers its four causes (*aitiai*, Physics II.3). They turn out to be an unusually good checklist for designing a service.

## Material cause: what is it made of?

For a statue, bronze. For a service: PostgreSQL, a message broker, a container runtime, a cloud account. This is the layer most teams discuss first, and the one that should matter *least* to the domain. In ports-and-adapters terms, the material cause lives entirely in the **driven adapters**.

## Formal cause: what is its form?

The shape that makes bronze a statue rather than a lump. In software, this is the **domain model**: the entities, invariants and rules that make an order an order. It should be expressible without mentioning the material at all. If you cannot describe your core without saying "table" or "topic", the material has leaked into the form.

## Efficient cause: what brings it about?

The sculptor's hand. In a service, this is whatever *initiates change*: the use cases, triggered by HTTP requests, queue consumers or schedulers. These are the **driving adapters** and the inbound ports they call.

## Final cause: what is it for?

The *telos*, that for the sake of which the thing exists. For Aristotle this was the most important cause, and it is the one most often left implicit in software. Why does this service exist? Which business question does it answer that no other does?

> Nature does nothing in vain. — Politics I.2

## Why the order matters

Teams often design in the order *material → efficient → formal*, and discover the *final* cause in production. Hexagonal architecture quietly inverts this: start from purpose, express it as form, let use cases set it in motion, and choose materials last, behind ports, where they can be replaced.

A service that can answer all four questions is not just well structured. It is *intelligible*, which is the closest software gets to being well made.
