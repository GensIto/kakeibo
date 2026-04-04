type Transaction = {
  id: string;
  date: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  memo?: string;
};

type TransactionsResponse = {
  items: Transaction[];
};

export default async function TransactionsPage() {
  let data: TransactionsResponse | null = null;
  let errorMessage: string | null = null;

  try {
    const res = await fetch("/api/transactions", {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    data = (await res.json()) as TransactionsResponse;
  } catch (e) {
    errorMessage = e instanceof Error ? e.message : "Unknown error";
  }

  const items = data?.items ?? [];

  return (
    <div className="min-h-dvh bg-zinc-50 px-6 py-10 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">入出金記録</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            mock API のレスポンスを取得して一覧表示します
          </p>
        </header>

        {errorMessage ? (
          <div className="rounded-box border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
            取得に失敗しました: {errorMessage}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-box border border-zinc-200 bg-white p-6 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            記録がありません
          </div>
        ) : (
          <div className="overflow-hidden rounded-box border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div className="grid grid-cols-12 gap-3 border-b border-zinc-200 px-4 py-3 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              <div className="col-span-3">日付</div>
              <div className="col-span-2">種別</div>
              <div className="col-span-3">カテゴリ</div>
              <div className="col-span-2 text-right">金額</div>
              <div className="col-span-2">メモ</div>
            </div>
            <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {items.map((tx) => (
                <li key={tx.id} className="grid grid-cols-12 gap-3 px-4 py-3">
                  <div className="col-span-3 text-sm">{tx.date}</div>
                  <div className="col-span-2">
                    <span
                      className={[
                        "badge badge-sm",
                        tx.type === "income"
                          ? "badge-success"
                          : "badge-error",
                      ].join(" ")}
                    >
                      {tx.type === "income" ? "入金" : "出金"}
                    </span>
                  </div>
                  <div className="col-span-3 text-sm">{tx.category}</div>
                  <div className="col-span-2 text-right text-sm tabular-nums">
                    {tx.amount.toLocaleString("ja-JP")}
                  </div>
                  <div className="col-span-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {tx.memo ?? ""}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

