import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../prisma/generated/prisma/client";

const DATABASE_URL = Bun.env["DATABASE_URL"] ?? "";

const adapter = new PrismaPg({
  connectionString: DATABASE_URL,
});

// Ensure PrismaClient is reused across hot reloads (Bun/Node)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (Bun.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

// Re-export Prisma types & enums for convenience
export * from "../prisma/generated/prisma/client";

/**
 * List of audit fields present in all tables
 */
export type AuditFields =
  | "createdAt"
  | "createdBy"
  | "updatedAt"
  | "updatedBy"
  | "deletedAt"
  | "deletedBy";

export type WithoutFields<T, K extends keyof T = never> = Omit<
  T,
  AuditFields | K
>;

export const prismaErrorClasses = [
  Prisma.PrismaClientKnownRequestError,
  Prisma.PrismaClientUnknownRequestError,
  Prisma.PrismaClientRustPanicError,
  Prisma.PrismaClientInitializationError,
  Prisma.PrismaClientValidationError,
];
