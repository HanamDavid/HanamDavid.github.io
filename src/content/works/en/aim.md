---
title: AIm — Economic Literacy with AI
lang: en
order: 4
kicker: Applied AI · Full-stack
summary: An educational web application that uses a conversational AI to make economic concepts approachable.
role: Full-stack Developer
period: Academic project
repo: https://github.com/HanamDavid/AIm
stack: [Python, Django, React, AI provider API, REST]
problem: Economic literacy shapes everyday decisions, yet the material is often dry, abstract and intimidating for newcomers.
context: The goal was a learning companion that answers questions in plain language, within a project scope small enough to build and iterate quickly.
decisions:
  - title: Decoupled backend and frontend
    context: The conversational interface and the AI orchestration evolve at different speeds.
    decision: A Django backend exposes an API that owns prompts, AI calls and persistence. A separate React frontend owns the conversation UI.
    consequence: Each side can be deployed and changed independently. It adds an API contract to maintain and CORS to configure.
  - title: The model behind a server boundary
    context: Calling an AI provider straight from the browser would expose credentials and scatter prompt logic.
    decision: All model calls go through the backend, which acts as the single adapter to the AI provider.
    consequence: Keys stay server-side, prompts are versioned in one place and the provider can be swapped without touching the UI.
outcomes:
  - A working conversational tutor for introductory economics.
  - A clean separation between interface, orchestration and model provider.
  - An open-source codebase under the MIT license.
cover: ../../../assets/covers/old-coins.webp
coverAlt: "Old coins arranged in rows under warm, low light."
coverCaption: "Every coin tells an economy"
coverFocus: "42% 50%"
---

## Learning by asking

Most people do not learn economics from textbooks. They learn it from the questions they actually have. AIm leans into that: instead of a curriculum, it offers a conversation.

## A small, honest architecture

The architecture is deliberately simple. A React interface handles the dialogue. A Django backend owns everything that should not live in a browser: credentials, prompts and history. The AI provider sits behind a single adapter, so the rest of the system never depends on it directly.

It is an early project, and an instructive one. It was the first time I saw how much the **boundary** around a model matters, often more than the model itself.
