import { prisma } from "@/lib/prisma";

async function seed() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@nexushr.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
  const adminName = process.env.ADMIN_NAME ?? "Administrador";

  const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existing) {
    await prisma.user.create({
      data: {
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: "ADMIN",
      },
    });
    console.log(`✅ Admin criado: ${adminEmail}`);
  } else {
    console.log("ℹ️ Admin já existe.");
  }
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
