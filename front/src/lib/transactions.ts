import { z } from "zod";

export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  type: TransactionType;
  title: string;
  date: string; // ISO yyyy-mm-dd
  amount: number;
  category: string;
  account: string;
  memo?: string;
};

export const TransactionSchema = z.object({
  id: z.string().min(1),
  type: z.union([z.literal("income"), z.literal("expense")]),
  title: z.string().min(1),
  date: z.string().min(1),
  amount: z.number(),
  category: z.string(),
  account: z.string(),
  memo: z.string().optional(),
});

export const TransactionListSchema = z.object({
  items: z.array(TransactionSchema),
});

