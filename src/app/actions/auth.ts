"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || user.password !== password) {
    redirect("/?error=invalid");
  }

  // Sessão simples via cookie
  const cookieStore = await cookies();
  cookieStore.set("session", JSON.stringify({ id: user.id, name: user.name, role: user.role }), {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 8, // 8 horas
  });

  redirect("/dashboard");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/");
}

export async function getSession() {
  const cookieStore = await cookies();
  const raw = cookieStore.get("session")?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { id: string; name: string; role: string };
  } catch {
    return null;
  }
}
