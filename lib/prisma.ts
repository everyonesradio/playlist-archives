import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "./generated/prisma/client";

// CI builds set SKIP_ENV_VALIDATION; queries still fail without a URL.
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl && !process.env.SKIP_ENV_VALIDATION) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl ?? "" }),
  log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
});

export { prisma };
