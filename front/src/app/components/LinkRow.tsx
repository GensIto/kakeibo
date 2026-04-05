"use client";

import { Transaction } from "@/app/api/transactions/types";
import { CATEGORY_MAP, TYPE_MAP } from "@/app/constants";
import { useRouter } from "next/navigation";

export const LinkRow = ({ tx }: { tx: Transaction }) => {
  const router = useRouter();
  return (
    <tr
      key={tx.id}
      onClick={() => router.push(`/transactions/${tx.id}`)}
      className="cursor-pointer"
    >
      <th>{tx.id}</th>
      <td>{tx.date}</td>
      <td>{TYPE_MAP[tx.type as keyof typeof TYPE_MAP]}</td>
      <td>{CATEGORY_MAP[tx.category as keyof typeof CATEGORY_MAP]}</td>
      <td>{tx.amount}</td>
      <td>{tx.memo}</td>
    </tr>
  );
};
