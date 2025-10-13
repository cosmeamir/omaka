import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } },
) {
  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: {
      design: true,
    },
  });

  if (!order) {
    return NextResponse.json({ error: "Pedido não encontrado" }, { status: 404 });
  }

  return NextResponse.json({
    ...order,
    amountFormatted: formatCurrency(order.amountKz, order.currency),
  });
}
