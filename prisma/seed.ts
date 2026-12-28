import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { hash } from "bcrypt-ts";


const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const rawPassword = process.env.DB_PASSWORD || "admin";
  const passHash = await hash(rawPassword, 10);
  const admin = await prisma.usuario.upsert({
    where: { user: "admin" },
    update: {},
    create: {
      name: 'Administrador',
      user: "admin",
      password: passHash,
      role: "ADMIN",
      enrollment: "0",
      status: "ATIVO"
    },
  });
  console.log(`${admin.user}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
