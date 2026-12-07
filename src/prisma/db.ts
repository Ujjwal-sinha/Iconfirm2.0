// dotenv/config intentionally omitted — Next.js loads .env automatically.
// If you run db.ts as a standalone script, add `import 'dotenv/config'` locally.
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

// Singleton pattern for Next.js hot reload in development
// (prevents exhausting connection pool on every file change)
type DbInstance = ReturnType<typeof postgres<typeof contract>>;
const g = globalThis as typeof globalThis & { _iconfirmDb?: DbInstance };

export const db: DbInstance =
  g._iconfirmDb ??
  postgres({
    contract,
    url: process.env['DATABASE_URL']!,
  });

if (process.env['NODE_ENV'] !== 'production') {
  g._iconfirmDb = db;
}
