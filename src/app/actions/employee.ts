"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getEmployees() {
  try {
    const employees = await prisma.employee.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });
    return employees;
  } catch (error) {
    console.error("Error fetching employees:", error);
    return [];
  }
}

export async function getEmployee(id: string) {
  return prisma.employee.findUnique({
    where: { id },
    include: { user: true, payrolls: { orderBy: [{ year: "desc" }, { month: "desc" }], take: 6 } },
  });
}

export async function createEmployee(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const cpf = formData.get("cpf") as string;
  const position = formData.get("position") as string;
  const department = formData.get("department") as string;
  const salary = parseFloat(formData.get("salary") as string);
  const contractType = formData.get("contractType") as string;
  const hireDate = formData.get("hireDate") as string;

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        password: cpf, // senha temporária = CPF
        role: "EMPLOYEE",
        employee: {
          create: { cpf, position, department, salary, contractType, hireDate: new Date(hireDate) },
        },
      },
    });
    revalidatePath("/dashboard/employees");
  } catch (error) {
    console.error("Error creating employee:", error);
    throw new Error("Falha ao criar funcionário.");
  }
  redirect("/dashboard/employees");
}

export async function updateEmployee(id: string, formData: FormData) {
  const position = formData.get("position") as string;
  const department = formData.get("department") as string;
  const salary = parseFloat(formData.get("salary") as string);
  const contractType = formData.get("contractType") as string;
  const name = formData.get("name") as string;

  try {
    const emp = await prisma.employee.findUnique({ where: { id }, include: { user: true } });
    if (!emp) throw new Error("Funcionário não encontrado");

    await prisma.$transaction([
      prisma.user.update({ where: { id: emp.userId }, data: { name } }),
      prisma.employee.update({ where: { id }, data: { position, department, salary, contractType } }),
    ]);

    revalidatePath("/dashboard/employees");
    revalidatePath(`/dashboard/employees/${id}`);
  } catch (error) {
    console.error("Error updating employee:", error);
    throw new Error("Falha ao atualizar funcionário.");
  }
  redirect("/dashboard/employees");
}

export async function deleteEmployee(id: string) {
  try {
    const emp = await prisma.employee.findUnique({ where: { id } });
    if (!emp) throw new Error("Funcionário não encontrado");
    // Deleta na ordem correta (payrolls → employee → user)
    await prisma.payroll.deleteMany({ where: { employeeId: id } });
    await prisma.employee.delete({ where: { id } });
    await prisma.user.delete({ where: { id: emp.userId } });
    revalidatePath("/dashboard/employees");
  } catch (error) {
    console.error("Error deleting employee:", error);
    throw new Error("Falha ao excluir funcionário.");
  }
  redirect("/dashboard/employees");
}


