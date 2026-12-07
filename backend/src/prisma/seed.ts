import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../generated/prisma/client.js";
import { Role } from "../generated/prisma/enums.js";
import { databaseConfig } from "./database.js";

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(databaseConfig()),
});

async function main() {
  const passwordHash = await bcrypt.hash("atendente123", 10);

  await prisma.user.upsert({
    where: { email: "atendente@helpdesk.local" },
    update: {
      name: "Atendente",
      passwordHash,
      role: Role.ATENDENTE,
    },
    create: {
      name: "Atendente",
      email: "atendente@helpdesk.local",
      passwordHash,
      role: Role.ATENDENTE,
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });