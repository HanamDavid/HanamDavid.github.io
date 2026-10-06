---
title: Una plataforma de microservicios hexagonal
lang: es
order: 1
kicker: Sistemas distribuidos · Proyecto independiente
summary: Diseño de un backend de más de cinco servicios desde el dominio hacia afuera, para que las reglas de negocio fueran comprobables y la infraestructura reemplazable.
role: Ingeniero Backend y PM Técnico
period: 2025 — Actualidad
private: true
stack: [Node.js, Go, Arquitectura Hexagonal, PostgreSQL, Docker, GCP Cloud Build, ADRs]
problem: Un producto en crecimiento tenía sus reglas de negocio dispersas entre controladores y SQL. Cada funcionalidad nueva tocaba a la vez persistencia, transporte y lógica, así que los cambios eran lentos y arriesgados.
context: El cliente necesitaba publicar funcionalidades cada semana con un equipo pequeño, mantener la integridad de los datos mientras evolucionaba el esquema y poder escalar capacidades de forma independiente.
diagram: hexagonal
decisions:
  - title: Puertos y adaptadores en cada servicio
    context: La lógica acoplada al ORM y al framework HTTP hacía lentas las pruebas y costosos los refactors.
    decision: Cada servicio expone un núcleo de dominio puro con puertos de entrada (casos de uso) y de salida (repositorios, gateways) explícitos. Los frameworks viven solo en los adaptadores.
    consequence: Las pruebas de dominio corren sin base de datos ni red, y cambiar un adaptador de persistencia o mensajería es un cambio local. El costo es más interfaces y cierta indirección deliberada.
  - title: Dividir por capacidad de negocio, no por tabla
    context: Los primeros borradores separaban servicios por entidades, lo que habría creado cadenas de llamadas síncronas y conversadoras.
    decision: Los servicios se trazaron alrededor de capacidades cohesivas con sus propios datos. La comunicación entre servicios prefiere eventos donde la consistencia eventual es aceptable.
    consequence: Hay menos saltos síncronos y una propiedad más clara. Algunos modelos de lectura quedan duplicados, un compromiso aceptado a cambio de autonomía.
  - title: Migraciones expand / contract
    context: Los despliegues no podían permitirse caídas ni estados intermedios rotos.
    decision: Cada cambio de esquema se publica en pasos compatibles hacia atrás (expandir, migrar, contraer), versionado y revisado como código.
    consequence: Los rollbacks siguen siendo seguros y los despliegues, aburridos. Las migraciones tienen más pasos, pero nunca sorprenden.
  - title: Decisiones registradas como ADR
    context: Con un rol de PMO sobre la ingeniería, el razonamiento debía sobrevivir más allá de las reuniones.
    decision: Las decisiones relevantes se registran como Architecture Decision Records breves, junto al código.
    consequence: Mejoraron el onboarding y la alineación con stakeholders, y revertir una decisión ahora parte de su razonamiento original.
outcomes:
  - Las reglas de negocio se pueden probar de forma aislada, con una suite lo bastante rápida para validar cada commit.
  - El CI/CD en Google Cloud Platform convirtió las publicaciones en un evento rutinario y automatizado.
  - El trabajo en consultas y migraciones protegió la integridad de los datos durante la evolución del esquema.
  - Los requisitos pasaron del lenguaje de negocio a especificaciones técnicas con un único responsable.
snippets:
  - label: Puerto de salida
    file: ports/order-repository.ts
    lang: ts
    code: |
      // El dominio define el contrato. Los adaptadores solo lo cumplen.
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
          const order = Order.place(cmd);      // las invariantes viven aquí
          await this.orders.save(order);
          await this.events.publish(order.pullEvents());
          return order.id;
        }
      }
  - label: Expand / contract
    file: migrations/0042_split_customer_name.sql
    lang: sql
    code: |
      -- 1. Expandir: aditivo y compatible hacia atrás
      ALTER TABLE customers
        ADD COLUMN given_name  text,
        ADD COLUMN family_name text;

      -- 2. Migrar: backfill en lotes acotados
      UPDATE customers
         SET given_name  = split_part(full_name, ' ', 1),
             family_name = nullif(substr(full_name, strpos(full_name, ' ') + 1), '')
       WHERE given_name IS NULL
         AND id IN (SELECT id FROM customers WHERE given_name IS NULL LIMIT 5000);

      -- 3. Contraer: solo cuando todos los lectores ya se desplegaron
      -- ALTER TABLE customers DROP COLUMN full_name;
---

## La forma del problema

El sistema había crecido como crecen casi todos: por acumulación. Los controladores conocían el SQL, el SQL conocía las reglas de negocio y cada requerimiento atravesaba las tres capas a la vez. No estaba exactamente *mal*. Simplemente era imposible cambiar una cosa sin tocarlo todo.

## Trazar los límites

La primera decisión fue filosófica antes que técnica: **el dominio es el arte rector y todo lo demás está a su servicio.** Cada servicio se reconstruyó alrededor de un núcleo que no sabe nada de HTTP, ORMs ni colas. Los puertos de entrada describen lo que el servicio *hace*; los de salida, lo que *necesita*.

Los servicios se cortaron siguiendo capacidades de negocio, no tablas. Un servicio que posee una capacidad posee sus datos y habla con sus vecinos sobre todo mediante eventos.

## La gobernanza como oficio

Como también tenía el rol de PMO, la arquitectura debía ser legible para personas que nunca leerían el código. Los ADR se convirtieron en el lenguaje compartido: breves, fechados y honestos sobre lo que cada decisión sacrificaba.

> Una decisión sin su razonamiento es solo un hábito esperando a romperse.

## Lo que se ganó

El resultado no es un número dramático en un tablero. Es algo más silencioso: un código donde los cambios son locales, los despliegues no tienen sobresaltos y las pruebas describen el negocio.
