"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getCandidates() {
  try {
    const candidates = await prisma.candidate.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
    return candidates;
  } catch (error) {
    console.error("Error fetching candidates:", error);
    return [];
  }
}

export async function createCandidate(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const resumeUrl = formData.get("resumeUrl") as string;

  try {
    await prisma.candidate.create({
      data: {
        name,
        email,
        resumeUrl,
        status: "PENDING",
      },
    });
    revalidatePath("/dashboard/recruitment");
  } catch (error) {
    console.error("Error creating candidate:", error);
    throw new Error("Falha ao criar candidato.");
  }
}

export async function updateCandidateStatus(id: string, status: string) {
  try {
    await prisma.candidate.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/dashboard/recruitment");
  } catch (error) {
    console.error("Error updating candidate:", error);
    throw new Error("Falha ao atualizar candidato.");
  }
}
