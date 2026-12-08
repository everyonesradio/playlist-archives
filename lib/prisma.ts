import "dotenv/config";
import { PrismaClient } from "@prisma/client";

// CI builds set SKIP_ENV_VALIDATION; queries still fail without a URL.
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl && !process.env.SKIP_ENV_VALIDATION) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
});

export { prisma };
