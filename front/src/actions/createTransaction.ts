"use server";
import "server-only";

import { TransactionsResponse } from "@/app/api/transactions/types";

export const createTransaction = async (
  _prevState: unknown,
  formData: FormData,
): Promise<{
  data: TransactionsResponse | null;
  error: string | null;
}> => {
  console.log("formData", formData);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/transactions`,
    {
      method: "POST",
      body: JSON.stringify({
        date: formData.get("date"),
        type: formData.get("type"),
        category: formData.get("category"),
        amount: formData.get("amount"),
        memo: formData.get("memo"),
      }),
    },
  );
  if (!res.ok) {
    return { data: null, error: "Failed to create transaction" };
  }

  const data = (await res.json()) as TransactionsResponse;
  return { data, error: null };
};
