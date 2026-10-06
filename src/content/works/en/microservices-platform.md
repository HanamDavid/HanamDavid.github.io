---
title: A Hexagonal Microservices Platform
lang: en
order: 1
kicker: Distributed systems · Freelance engagement
summary: Designing a backend of more than five services from the domain outward, so business rules stayed testable and infrastructure stayed replaceable.
role: Backend Engineer & Technical PM
period: 2025 — Present
private: true
stack: [Node.js, Go, Hexagonal Architecture, PostgreSQL, Docker, GCP Cloud Build, ADRs]
problem: A growing product had business rules scattered across controllers and SQL. Each new feature touched persistence, transport and logic at once, so changes were slow and risky.
context: The client needed to ship features weekly with a small team, keep data integrity under schema evolution and leave room to scale individual capabilities independently.
diagram: hexagonal
decisions:
  - title: Ports & adapters at every service boundary
    context: Logic coupled to the ORM and HTTP framework made unit tests slow and refactors expensive.
    decision: Each service exposes a pure domain core with explicit inbound (use cases) and outbound (repositories, gateways) ports. Frameworks live only in adapters.
    consequence: Domain tests run without databases or network. Swapping a persistence or messaging adapter became a local change. The cost is more interfaces and some deliberate indirection.
  - title: Split by business capability, not by table
    context: Early drafts split services around entities, which would have created chatty, synchronous call chains.
    decision: Services were drawn around cohesive capabilities with their own data. Cross-service communication favours events where eventual consistency is acceptable.
    consequence: Fewer synchronous hops and clearer ownership. Some read models are now duplicated, which is an accepted trade for autonomy.
  - title: Expand / contract database migrations
    context: Deployments could not afford downtime or broken intermediate states.
    decision: Every schema change ships in backward-compatible steps (expand, migrate, contract) and is versioned and reviewed like code.
    consequence: Rollbacks stay safe and deploys stay boring. Migrations take more steps but never surprise anyone.
  - title: Decisions recorded as ADRs
    context: With a PMO role on top of engineering, rationale had to survive beyond meetings.
    decision: Significant choices are captured as short Architecture Decision Records next to the code.
    consequence: Onboarding and stakeholder alignment improved, and reversing a decision now starts from its original reasoning.
outcomes:
  - Business rules became testable in isolation, so the test suite runs fast enough to gate every commit.
  - CI/CD on Google Cloud Platform turned releases into a routine, automated event.
  - Query and migration work protected data integrity as the schema evolved.
  - Requirements flowed from business language to technical specs through a single accountable owner.
snippets:
  - label: Outbound port
    file: ports/order-repository.ts
    lang: ts
    code: |
      // The domain owns the contract. Adapters merely honour it.
      export interface OrderRepository {
        byId(id: OrderId): Promise<Order | null>;
        save(order: Order): Promise<void>;
      }

      export class PlaceOrder {
        constructor(
          private readonly orders: OrderRepository,
          private readonly events: DomainEvents,
        ) {}

        async execute(cmd: PlaceOrderCommand): Promise<OrderId> {
          const order = Order.place(cmd);      // invariants live here
          await this.orders.save(order);
          await this.events.publish(order.pullEvents());
          return order.id;
        }
      }
  - label: Expand / contract
    file: migrations/0042_split_customer_name.sql
    lang: sql
    code: |
      -- 1. Expand: additive and backward compatible
      ALTER TABLE customers
        ADD COLUMN given_name  text,
        ADD COLUMN family_name text;

      -- 2. Migrate: backfill in bounded batches
      UPDATE customers
         SET given_name  = split_part(full_name, ' ', 1),
             family_name = nullif(substr(full_name, strpos(full_name, ' ') + 1), '')
       WHERE given_name IS NULL
         AND id IN (SELECT id FROM customers WHERE given_name IS NULL LIMIT 5000);

      -- 3. Contract: only after every reader has shipped
      -- ALTER TABLE customers DROP COLUMN full_name;
---

## The shape of the problem

The system had grown in the way most systems grow: by accretion. Controllers knew about SQL, SQL knew about business rules, and every feature request travelled through all three layers at once. Nothing was *wrong*, exactly. It was simply impossible to change one thing without touching everything.

## Drawing the boundaries

The first decision was philosophical before it was technical: **the domain is the master art, and everything else serves it.** Each service was rebuilt around a core that knows nothing about HTTP, ORMs or queues. Inbound ports describe what the service *does*; outbound ports describe what it *needs*.

The services themselves were cut along business capabilities rather than tables. A service that owns a capability owns its data, and talks to its neighbours mostly through events.

## Governance as craft

Because I also held the PMO role, the architecture had to be legible to people who would never read the code. Architecture Decision Records became the shared language: short, dated and honest about what each choice gave up.

> A decision without its reasoning is just a habit waiting to be broken.

## What it bought

The result is not a dramatic number on a dashboard. It is something quieter: a codebase where changes are local, deploys are uneventful and the tests describe the business.
