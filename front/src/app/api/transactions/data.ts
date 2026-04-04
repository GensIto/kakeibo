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

export const transactions: Transaction[] = [
  {
    id: "t_0001",
    type: "income",
    title: "給与",
    date: "2026-04-01",
    amount: 320000,
    category: "給与",
    account: "普通預金",
    memo: "4月分",
  },
  {
    id: "t_0002",
    type: "expense",
    title: "ランチ",
    date: "2026-04-02",
    amount: 1280,
    category: "食費",
    account: "クレジットカード",
    memo: "ランチ",
  },
  {
    id: "t_0003",
    type: "expense",
    title: "日用品",
    date: "2026-04-03",
    amount: 8800,
    category: "日用品",
    account: "現金",
    memo: "洗剤/ティッシュ等",
  },
];

export function listTransactions(): Transaction[] {
  return transactions;
}

export function getTransactionById(id: string): Transaction | undefined {
  return transactions.find((t) => t.id === id);
}

