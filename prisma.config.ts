import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: "postgres://fea3edd7479d0000c55f63f24d437d4770ce5b3136ab56230b243396149132a0:sk_9U88a4scsW5xEJZsE-vBn@db.prisma.io:5432/postgres?sslmode=require"
  },
});
