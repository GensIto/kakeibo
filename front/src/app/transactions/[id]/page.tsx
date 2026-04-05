import { Transaction } from "@/app/api/transactions/types";
import Link from "next/link";

const fetchTransaction = async (id: string): Promise<Transaction> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/transactions/${id}`,
    {
      cache: "no-store",
    },
  );
  return (await res.json()) as Transaction;
};

export default async function TransactionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transaction = await fetchTransaction(id);

  console.log("transaction", transaction);

  return (
    <div className="min-h-dvh bg-zinc-50 px-6 py-10 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <Link href="/transactions">戻る</Link>
      <div className="mx-auto w-full max-w-4xl space-y-6">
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
              <tr key={transaction.id}>
                <th>{transaction.id}</th>
                <td>{transaction.date}</td>
                <td>{transaction.type}</td>
                <td>{transaction.category}</td>
                <td>{transaction.amount}</td>
                <td>{transaction.memo}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
