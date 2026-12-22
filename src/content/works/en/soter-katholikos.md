---
title: Soter Katholikos
lang: en
order: 2
kicker: Open source · Knowledge architecture
summary: An open, cost-free library for studying the faith and the Church Fathers, built as a static site that anyone can read, fork and extend.
role: Author & Maintainer
period: Open source
repo: https://github.com/HanamDavid/soterkatholikos
stack: [Hugo, Go templates, Markdown, Static hosting, Git-based contribution]
problem: Serious patristic and theological material is often locked behind paywalls or scattered across sites of uneven quality.
context: The project had no budget, needed to survive without a server and had to invite contributions from people who are scholars rather than engineers.
diagram: corpus
decisions:
  - title: Static site over a dynamic CMS
    context: A database-backed CMS would mean hosting costs, patching and a single point of failure.
    decision: Content is plain Markdown compiled by Hugo into static HTML and served from free static hosting.
    consequence: There is nothing to operate and essentially nothing to attack, and the site loads fast anywhere. The trade-off is that interactive features need a build step or client-side code.
  - title: Content as the source of truth
    context: The corpus must outlive any particular theme or framework.
    decision: Texts live as front-mattered Markdown in a clear folder taxonomy. The custom katholikOS theme is a replaceable presentation layer.
    consequence: The library can be re-skinned or migrated without touching a single text, the same separation as ports and adapters, applied to knowledge.
  - title: Git as the editorial workflow
    context: Contributors needed review, attribution and history without bespoke tooling.
    decision: Contributions follow a documented fork, edit and pull request flow (CONTRIBUTING.md).
    consequence: Every change is reviewed and attributable. The bar for non-technical contributors is higher, so the guide matters.
outcomes:
  - A cost-free, server-free library that anyone can read, cite or fork.
  - A content model that keeps texts independent from presentation.
  - An open contribution path with review and full history.
snippets:
  - label: Content archetype
    file: archetypes/default.md
    lang: yaml
    code: |
      ---
      title: "{{ replace .File.ContentBaseName "-" " " | title }}"
      date: {{ .Date }}
      author: ""          # Church Father or scholar
      era: ""             # e.g. Apostolic, Nicene, Post-Nicene
      tradition: ""       # Greek, Latin, Syriac…
      sources: []         # critical editions and translations
      draft: true
      ---
cover: ../../../assets/covers/theotokos-mosaic.webp
coverAlt: "Byzantine gold mosaic of the Virgin and Child enthroned between two emperors, beneath an arch."
coverCaption: "Mosaic of the Theotokos, Hagia Sophia"
coverFocus: "50% 60%"
---

## Why it exists

The writings of the Church Fathers are among the most important texts of the Western tradition, yet studying them seriously often requires money, institutional access or a great deal of patience. Soter Katholikos (*the universal Saviour*) is my small attempt to lower that barrier.

## Engineering for permanence

A library should be the opposite of a startup: it should change slowly and last a long time. That principle drove every technical decision. There is no server, no database and no runtime dependency. There is just text, structure and a build step.

The interesting part is not the technology but the **content model**. Texts are organized by author, era and tradition, so the structure of the corpus mirrors the structure of the history it describes.

## An open atelier

Contributions arrive as pull requests. Each one is reviewed and attributed, and the full history is preserved. This is the same discipline I apply to production code, here in service of a different kind of craft.
