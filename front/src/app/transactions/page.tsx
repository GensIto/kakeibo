import Link from "next/link";

import type { Transaction } from "@/lib/transactions";

async function listTransactions(): Promise<Transaction[]> {
  const res = await fetch("/api/transactions", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch transactions");
  const data = (await res.json()) as { items: Transaction[] };
  return data.items;
}

export default async function TransactionsPage() {
  const transactions = await listTransactions();

  return (
    <div className="flex flex-1 items-start justify-center bg-zinc-50 px-4 py-10 font-sans dark:bg-black">
      <main className="w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            入出金記録
          </h1>
          <Link
            href="/"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Home
          </Link>
        </div>

        <ul className="mt-6 divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {transactions.map((t) => (
            <li key={t.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={[
                        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold",
                        t.type === "income"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200"
                          : "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-200",
                      ].join(" ")}
                    >
                      {t.type === "income" ? "入金" : "出金"}
                    </span>
                    <p className="truncate text-sm font-medium text-zinc-950 dark:text-zinc-50">
                      {t.title}
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {t.date} / {t.category}
                    {t.account ? ` / ${t.account}` : ""}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <p className="text-sm font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                    {t.type === "income" ? "+" : "-"}¥
                    {t.amount.toLocaleString()}
                  </p>
                  <Link
                    href={`/transactions/${t.id}`}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    詳細を見る
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

