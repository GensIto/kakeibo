import { mockTransactions } from "@/app/api/transactions/constants";
import { NextResponse } from "next/server";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return NextResponse.json({ items: mockTransactions });
}
