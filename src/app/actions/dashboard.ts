"use server";

import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
  try {
    const totalEmployees = await prisma.employee.count();
    
    // Simplificando as métricas com o que temos no banco
    const openPositions = await prisma.candidate.count({
      where: { status: "PENDING" }
    });

    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();

    const lastPayrollCount = await prisma.payroll.count({
      where: {
        month: currentMonth,
        year: currentYear
      }
    });

    // Pessoas recentes
    const recentEmployees = await prisma.employee.findMany({
      take: 3,
      orderBy: { createdAt: "desc" },
      include: { user: true }
    });

    return {
      totalEmployees,
      openPositions, // usando candidados pendentes como proxy
      lastPayrollCount,
      recentEmployees
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return {
      totalEmployees: 0,
      openPositions: 0,
      lastPayrollCount: 0,
      recentEmployees: []
    };
  }
}
