import { prisma } from "@/lib/prisma";

async function seed() {
  // Criar usuário admin padrão se não existir
  const existing = await prisma.user.findUnique({ where: { email: "admin@nexushr.com" } });
  if (!existing) {
    await prisma.user.create({
      data: {
        name: "Administrador",
        email: "admin@nexushr.com",
        password: "admin123",
        role: "ADMIN",
      },
    });
    console.log("✅ Admin criado: admin@nexushr.com / admin123");
  } else {
    console.log("ℹ️ Admin já existe.");
  }
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
