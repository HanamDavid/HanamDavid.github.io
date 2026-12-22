---
title: TINT — Watch Party Platform
lang: en
order: 1
kicker: Distributed systems · University project
summary: A watch party platform where friends see the same frame at the same time, with synchronized video, live chat, voice and streaming.
role: Team Lead & Developer
period: 2026 · University project
repo: https://github.com/TINT-Organization/TINT
stack: [Go, TypeScript, React, Python, C++, Redis, PostgreSQL, WebRTC, Docker]
problem: Watching something together from different places breaks easily. Browser clocks disagree, connections stall, and a few hundred milliseconds of drift are enough to spoil a shared moment.
context: TINT was a university team project in software architecture. It grew through successive prototypes, each one asked to prove its security, performance or resilience with measurements. Everything had to run in containers on modest hardware.
decisions:
  - title: One authoritative clock, stored as an anchor
    context: Browser clocks cannot be trusted, and any replica of the sync service can fail at any moment.
    decision: The Go sync service is the only authority over playback. Redis stores an anchor (position, server time and rate) instead of a moving position, and any replica can compute the current frame from it.
    consequence: Replicas share one truth and clients that drift more than 500 ms are corrected. In exchange, Redis becomes a critical dependency of every room.
  - title: Video goes straight to storage, work goes to a queue
    context: Passing large uploads and FFmpeg jobs through the API would block the requests of everyone else.
    decision: The browser uploads directly to MinIO with a signed URL. Redis Streams hands each video to a group of Python workers, one event per read.
    consequence: The API never carries video, and another worker can reclaim the jobs of one that died. Processing is asynchronous, so the interface has to show its state.
  - title: One ticket per service
    context: A single token valid for sync, chat, voice and streaming would open every door if it leaked.
    decision: The identity service issues short-lived tickets, each with an audience that only one service accepts.
    consequence: A stolen ticket has a limited reach. Clients request more tickets, which puts more load on the identity service.
  - title: A synchronous hot spare for PostgreSQL
    context: With a single database node, losing it stopped all writes until someone intervened.
    decision: A second node confirms every commit. A sentinel promotes it when the primary fails and isolates the old one, behind a single router address.
    consequence: No confirmed write is lost on failover. Each write waits for the standby, and rejoining the old node remains a manual step.
outcomes:
  - "Losing the primary database node meant about 4 seconds without writes and no confirmed rows lost, across three test runs. Median write latency rose from 2.9 ms to about 4.6 ms."
  - "A second media worker cut a batch of ten videos from 145.2 s to 125.5 s on a four-core machine. CPU, not the number of workers, was the limit."
  - "The first load tests identified the identity service as the bottleneck: its ticket endpoint began to degrade beyond 50 virtual users. That finding led the team to replicate it."
  - Thirty-nine Architecture Decision Records keep the reasoning next to the code.
cover: ../../../assets/covers/greek-theatre.webp
coverAlt: "Stone tiers of an ancient open-air theatre curving around its stage, with mountains and a blue sky behind."
coverCaption: "An ancient theatre: the first watch party"
coverFocus: "50% 45%"
---

## The same frame, at the same time

Pressing play is easy. Pressing play for everyone is a distributed systems problem. TINT treats the position of a film as something that can be calculated rather than transmitted: if every replica knows when playback started and at what rate, they all know where it is now.

## Many languages, clear boundaries

Each domain uses the tool that suits it. Go holds the real-time channels, TypeScript handles identity and rooms, Python processes media and analytics, and C++ carries voice and live streaming over WebRTC. What keeps this from becoming noise is the contract between services, written down and changed on both sides at once.

## Leading and building

I led the team and wrote code alongside it. The hardest part was not choosing patterns but asking each one to justify itself: to measure before, change one thing and measure again. Some results were modest, and they taught us as much as the good ones.
