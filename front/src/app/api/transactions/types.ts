import { mockTransactions } from "@/app/api/transactions/constants";

export type Transaction = (typeof mockTransactions)[number];
export type TransactionsResponse = { items: Transaction[] };
