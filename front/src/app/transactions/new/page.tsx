import Link from "next/link";
import { TransactionForm } from "./Form";

export default function TransactionNewPage() {
  return (
    <div className="flex flex-1 items-start justify-center bg-zinc-50 px-4 py-10 font-sans dark:bg-black">
      <main className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-black">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
            入出金記録の登録
          </h1>
          <Link
            href="/"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            戻る
          </Link>
        </div>

        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          簡易フォーム（Server Action）から mock API に POST してレスポンスを表示します。
        </p>

        <div className="mt-6">
          <TransactionForm />
        </div>
      </main>
    </div>
  );
}

