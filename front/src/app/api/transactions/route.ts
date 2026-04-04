import { NextResponse } from "next/server";

export const mockTransactions = [
  {
    id: "tx_001",
    date: "2026-04-01",
    type: "income",
    category: "給与",
    amount: 320000,
    memo: "3月分",
  },
  {
    id: "tx_002",
    date: "2026-04-02",
    type: "expense",
    category: "食費",
    amount: 4860,
    memo: "スーパー",
  },
  {
    id: "tx_003",
    date: "2026-04-03",
    type: "expense",
    category: "交通",
    amount: 680,
    memo: "電車",
  },
] as const;

export type Transaction = (typeof mockTransactions)[number];
export type TransactionsResponse = { items: Transaction[] };

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return NextResponse.json({ items: mockTransactions });
}
