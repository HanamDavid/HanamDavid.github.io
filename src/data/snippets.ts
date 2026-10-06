/** Code shown in the "Interactive Architecture" section. Code stays in English in both locales. */

export const nodeAdapter = `// adapters/postgres/invoice-repository.ts
// Driven adapter: honours the domain's port, owns every SQL detail.
import type { Pool } from 'pg';
import type { InvoiceRepository } from '../../domain/ports';
import { Invoice } from '../../domain/invoice';

export class PostgresInvoiceRepository implements InvoiceRepository {
  constructor(private readonly pool: Pool) {}

  async byId(id: string): Promise<Invoice | null> {
    const { rows } = await this.pool.query(
      'SELECT id, customer_id, total_cents, status FROM invoices WHERE id = $1',
      [id],
    );
    return rows[0] ? Invoice.rehydrate(rows[0]) : null;
  }

  async save(invoice: Invoice): Promise<void> {
    const s = invoice.snapshot();
    await this.pool.query(
      \`INSERT INTO invoices (id, customer_id, total_cents, status)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO UPDATE SET total_cents = $3, status = $4\`,
      [s.id, s.customerId, s.totalCents, s.status],
    );
  }
}
`;

export const goWorker = `// internal/worker/pool.go
// Driving adapter: drains a queue with bounded concurrency and backpressure.
package worker

import (
	"context"
	"log/slog"
	"sync"
)

type Settle interface { // inbound port, implemented by the domain
	Execute(ctx context.Context, invoiceID string) error
}

func Run(ctx context.Context, jobs <-chan string, uc Settle, workers int) {
	var wg sync.WaitGroup
	sem := make(chan struct{}, workers) // backpressure: at most N in flight

	for {
		select {
		case <-ctx.Done():
			wg.Wait() // graceful drain
			return
		case id, ok := <-jobs:
			if !ok {
				wg.Wait()
				return
			}
			sem <- struct{}{}
			wg.Add(1)
			go func() {
				defer func() { <-sem; wg.Done() }()
				if err := uc.Execute(ctx, id); err != nil {
					slog.ErrorContext(ctx, "settle failed", "invoice", id, "err", err)
				}
			}()
		}
	}
}
`;
