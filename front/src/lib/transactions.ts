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

