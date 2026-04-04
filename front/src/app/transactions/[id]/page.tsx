import Link from "next/link";
import { notFound } from "next/navigation";

import type { Transaction } from "@/lib/transactions";

async function getTransaction(id: string): Promise<Transaction | null> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL ?? ""}/api/transactions/${encodeURIComponent(id)}`,
    { cache: "no-store" },
  );

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch transaction");

  return (await res.json()) as Transaction;
}

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tx = await getTransaction(id);

  if (!tx) notFound();

  return (
    <div className="min-h-full flex flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            入出金記録の詳細
          </h1>
          <Link
            href="/transactions"
            className="text-sm font-medium text-zinc-700 hover:underline dark:text-zinc-300"
          >
            一覧に戻る
          </Link>
        </div>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                ID
              </dt>
              <dd className="mt-1 font-mono text-sm text-zinc-900 dark:text-zinc-50">
                {tx.id}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                種別
              </dt>
              <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-50">
                {tx.type === "income" ? "入金" : "出金"}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                日付
              </dt>
              <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-50">
                {tx.date}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                金額
              </dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {new Intl.NumberFormat("ja-JP").format(tx.amount)}円
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                メモ
              </dt>
              <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-50">
                {tx.memo ?? "—"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                カテゴリ
              </dt>
              <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-50">
                {tx.category ?? "—"}
              </dd>
            </div>
          </dl>
        </div>
      </main>
    </div>
  );
}

