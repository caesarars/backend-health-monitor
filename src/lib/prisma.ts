// src/lib/prisma.ts
import { PrismaClient } from "@prisma/client";

declare global {
  // biar hot-reload di dev gak bikin banyak koneksi
  // (hanya untuk dev; di prod objek baru saja)
  // eslint-disable-next-line no-var
  var __PRISMA__: PrismaClient | undefined;
}

export const prisma =
  global.__PRISMA__ ??
  new PrismaClient({
    log: process.env.NODE_ENV === "production" ? ["error"] : ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") {
  global.__PRISMA__ = prisma;
}
