"use client";

import { createTransaction } from "@/actions/createTransaction";
import { useActionState, useTransition } from "react";
import { useRouter } from "next/navigation";

export const CreateTransactionForm = () => {
  const router = useRouter();
  const [state, action] = useActionState(createTransaction, null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    startTransition(() => {
      action(formData);
      router.push(`/transactions`);
    });
  };

  if (state?.data) {
    router.push(`/transactions`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">日付</legend>
        <input
          name="date"
          type="date"
          className="input"
          placeholder="Type here"
        />
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">種別</legend>
        <select name="type" className="select">
          <option value="income">収入</option>
          <option value="expense">支出</option>
        </select>
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">カテゴリ</legend>
        <select name="category" className="select">
          <option value="food">食費</option>
          <option value="transportation">交通費</option>
          <option value="entertainment">娯楽費</option>
          <option value="other">その他</option>
        </select>
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">金額</legend>
        <input
          name="amount"
          type="number"
          className="input"
          placeholder="Type here"
          min={1}
        />
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">メモ</legend>
        <textarea name="memo" className="textarea" placeholder="Type here" />
      </fieldset>
      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? "作成中..." : "作成"}
      </button>
      {state?.error && <p>エラー: {state.error}</p>}
    </form>
  );
};
