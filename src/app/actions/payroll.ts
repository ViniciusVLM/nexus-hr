"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getPayrolls() {
  try {
    const payrolls = await prisma.payroll.findMany({
      include: {
        employee: {
          include: {
            user: true,
          },
        },
      },
      orderBy: [
        { year: "desc" },
        { month: "desc" },
      ],
    });
    return payrolls;
  } catch (error) {
    console.error("Error fetching payrolls:", error);
    return [];
  }
}

export async function generatePayroll(formData: FormData) {
  const month = parseInt(formData.get("month") as string);
  const year = parseInt(formData.get("year") as string);

  try {
    // 1. Obter todos os funcionários
    const employees = await prisma.employee.findMany();

    // 2. Para cada funcionário, gerar a folha (se ainda não existir para o mês/ano)
    for (const emp of employees) {
      const existing = await prisma.payroll.findFirst({
        where: {
          employeeId: emp.id,
          month,
          year,
        },
      });

      if (!existing) {
        // Cálculo simplificado de descontos (ex: 15% de impostos/benefícios)
        const deductions = emp.salary * 0.15;
        const netSalary = emp.salary - deductions;

        await prisma.payroll.create({
          data: {
            employeeId: emp.id,
            grossSalary: emp.salary,
            netSalary,
            deductions,
            month,
            year,
          },
        });
      }
    }

    revalidatePath("/dashboard/payroll");
  } catch (error) {
    console.error("Error generating payroll:", error);
    throw new Error("Falha ao gerar folha de pagamento.");
  }
}
