import { io } from "next/cache";
import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Recheck access on each request, even while an older session cookie is valid.
export const requireCmsUser = cache(async () => {
  await io();
  const session = await auth();
  if (!session?.user?.id) redirect("/admin/login");
  const user = await prisma.user.findUnique({
    where: { id: session.user.id, isActive: true },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user) redirect("/admin/login");
  return user;
});
