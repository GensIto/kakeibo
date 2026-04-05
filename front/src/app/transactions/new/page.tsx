import { CreateTransactionForm } from "@/app/components/CreateTransactionForm";
import Link from "next/link";

export default async function NewTransactionPage() {
  return (
    <div className="min-h-dvh bg-zinc-50 px-6 py-10 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <Link href="/transactions">戻る</Link>
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <CreateTransactionForm />
      </div>
    </div>
  );
}
