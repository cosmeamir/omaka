import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const bodySchema = z.object({
  key: z.string(),
  value: z.number(),
});

export async function PATCH(request: NextRequest) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const data = bodySchema.parse(await request.json());

  const rule = await prisma.pricingRule.upsert({
    where: { key: data.key },
    update: { value: data.value },
    create: { key: data.key, value: data.value },
  });

  return NextResponse.json(rule);
}
