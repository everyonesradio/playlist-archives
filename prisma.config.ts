import "dotenv/config";
import { defineConfig } from "prisma/config";

// Read env lazily so `prisma generate` (postinstall, CI) runs without a
// database. Commands that connect still fail fast on a missing URL.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: process.env.DATABASE_URL ?? "",
    directUrl: process.env.DIRECT_URL,
  },
});
