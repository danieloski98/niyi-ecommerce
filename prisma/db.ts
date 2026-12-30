import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.d";
import contractJson from "./contract.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

function createPrismaClient() {
  return postgres({
    contract,
    url: process.env["DATABASE_URL"],
  });
}

type PrismaDb = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as unknown as {
  __atelierPrismaDb?: PrismaDb;
};

export const db: PrismaDb =
  globalForPrisma.__atelierPrismaDb ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.__atelierPrismaDb = db;
}
