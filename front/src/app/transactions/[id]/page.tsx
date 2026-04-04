import Link from "next/link";
import { notFound } from "next/navigation";

import { TransactionSchema } from "@/lib/transactions";
import type { Transaction } from "@/lib/transactions";

async function getTransaction(id: string): Promise<Transaction | null> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL ?? ""}/api/transactions/${encodeURIComponent(id)}`,
    { cache: "no-store" },
  );

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch transaction");

  const parsed = TransactionSchema.safeParse(await res.json());
  if (!parsed.success) {
    throw new Error("Invalid transaction payload");
  }
  return parsed.data;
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
    <div className="min-h-full flex flex-col bg-base-200 font-sans">
      <main className="w-full max-w-3xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">入出金記録の詳細</h1>
          <Link href="/transactions" className="btn btn-ghost btn-sm">
            一覧に戻る
          </Link>
        </div>

        <div className="card bg-base-100 shadow mt-6">
          <div className="card-body gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={[
                      "badge badge-sm font-semibold",
                      tx.type === "income" ? "badge-success" : "badge-error",
                    ].join(" ")}
                  >
                    {tx.type === "income" ? "入金" : "出金"}
                  </span>
                  <h2 className="card-title truncate">{tx.title}</h2>
                </div>
                <p className="text-sm text-base-content/70 mt-1">
                  {tx.date} / {tx.category} / {tx.account}
                </p>
              </div>

              <p className="text-lg font-bold tabular-nums whitespace-nowrap">
                {tx.type === "income" ? "+" : "-"}¥
                {tx.amount.toLocaleString()}
              </p>
            </div>

            <div className="divider my-0" />

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold text-base-content/60">
                  ID
                </dt>
                <dd className="mt-1 font-mono text-sm">{tx.id}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-base-content/60">
                  種別
                </dt>
                <dd className="mt-1 text-sm">
                  {tx.type === "income" ? "入金" : "出金"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-base-content/60">
                  日付
                </dt>
                <dd className="mt-1 text-sm">{tx.date}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-base-content/60">
                  金額
                </dt>
                <dd className="mt-1 text-sm font-semibold">
                  {new Intl.NumberFormat("ja-JP").format(tx.amount)}円
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-base-content/60">
                  メモ
                </dt>
                <dd className="mt-1 text-sm whitespace-pre-wrap">
                  {tx.memo ?? "—"}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
}

