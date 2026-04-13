import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// Tipado del singleton global para evitar múltiples instancias en HMR (dev)
const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
  pool: Pool;
};

// Reutiliza el mismo Pool entre hot-reloads para no acumular conexiones
if (!globalForPrisma.pool) {
  globalForPrisma.pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5, // Limita el pool a 5 conexiones (suficiente en dev)
  });
}

const adapter = new PrismaPg(globalForPrisma.pool);

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
