import { TransactionsResponse } from "@/app/api/transactions/types";
import Link from "next/link";

const fetchTransactions = async (): Promise<TransactionsResponse> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/transactions`,
    {
      cache: "no-store",
    },
  );
  return (await res.json()) as TransactionsResponse;
};

export default async function TransactionsPage() {
  const res = await fetchTransactions();
  const items = res.items;

  return (
    <div className="min-h-dvh bg-zinc-50 px-6 py-10 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        {items.length === 0 ? (
          <div className="rounded-box border border-zinc-200 bg-white p-6 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            記録がありません
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>{""}</th>
                  <th>日付</th>
                  <th>種別</th>
                  <th>カテゴリ</th>
                  <th>金額</th>
                  <th>メモ</th>
                </tr>
              </thead>
              <tbody>
                {items.map((tx) => (
                  <Link href={`/transactions/${tx.id}`} key={tx.id}>
                    <tr key={tx.id}>
                      <th>{tx.id}</th>
                      <td>{tx.date}</td>
                      <td>{tx.type}</td>
                      <td>{tx.category}</td>
                    </tr>
                  </Link>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
