import { mockTransactions } from "@/app/api/transactions/constants";
import { Transaction } from "@/app/api/transactions/types";
import { NextResponse } from "next/server";
import z from "zod";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return NextResponse.json({ items: mockTransactions });
}

export async function POST(request: Request) {
  const body = await request.json();

  const schema = z.object({
    date: z.coerce.date(),
    type: z.string(),
    category: z.string(),
    amount: z.coerce.number(),
    memo: z.string(),
  });

  const result = schema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: result.error.message }, { status: 400 });
  }

  const length = mockTransactions.length;
  const id = `tx_${length + 1}`;

  const transaction: Transaction = {
    id,
    ...body,
  };

  mockTransactions.push(transaction);

  return NextResponse.json({ id, ...body });
}
