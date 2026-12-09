import "dotenv/config";
import { defineConfig } from "prisma/config";

// Read env lazily so `prisma generate` (postinstall, CI) runs without a
// database. Commands that connect still fail fast on a missing URL. The CLI
// (migrate, db push) needs the direct connection, not the pooled one.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
