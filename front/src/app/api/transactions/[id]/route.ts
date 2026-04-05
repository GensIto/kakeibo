import { mockTransactions } from "@/app/api/transactions/constants";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const { id } = await params;

  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const transaction = mockTransactions.find((tx) => tx.id === id);

  if (!transaction) {
    return NextResponse.json(
      { error: "transaction not found" },
      { status: 404 },
    );
  }

  return NextResponse.json(transaction);
}
