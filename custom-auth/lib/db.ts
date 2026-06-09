import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.warn("WARNING: DATABASE_URL environment variable is not defined. PostgreSQL connection will fail.");
}

// Establish singleton connection pool
let pool: Pool;

if (process.env.NODE_ENV === "production") {
  pool = new Pool({
    connectionString,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
  });
} else {
  // Prevent hot-reloads from creating multiple pool instances in development
  const globalWithPool = global as typeof globalThis & {
    __db_pool?: Pool;
  };
  
  if (!globalWithPool.__db_pool) {
    globalWithPool.__db_pool = new Pool({
      connectionString,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
    });
  }
  pool = globalWithPool.__db_pool;
}

export default pool;

// Helper to run query strings safely
export async function query(text: string, params?: any[]) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  
  // Log queries in dev mode
  if (process.env.NODE_ENV !== "production") {
    console.log("[DB QUERY]", { text, duration, rowsCount: res.rowCount });
  }
  
  return res;
}
