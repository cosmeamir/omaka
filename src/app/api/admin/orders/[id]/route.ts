import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const bodySchema = z.object({ status: z.string() });

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const data = bodySchema.parse(await request.json());

  const order = await prisma.order.update({
    where: { id: params.id },
    data: { status: data.status as any },
  });

  return NextResponse.json(order);
}
