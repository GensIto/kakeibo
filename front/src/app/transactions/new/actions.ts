 "use server";
 
 import { z } from "zod";
 
 const ActionSchema = z.object({
   type: z.enum(["deposit", "withdraw"]),
   amount: z.coerce.number().int().positive(),
   date: z.string().min(1),
   memo: z.string().optional().default(""),
 });
 
 export type CreateTransactionActionState =
   | {
       ok: true;
       transaction: {
         id: string;
         type: "deposit" | "withdraw";
         amount: number;
         date: string;
         memo: string;
         createdAt: string;
       };
     }
   | { ok: false; error: string };
 
 export async function createTransaction(
   _prevState: CreateTransactionActionState | null,
   formData: FormData,
 ): Promise<CreateTransactionActionState> {
   try {
     const parsed = ActionSchema.safeParse({
       type: formData.get("type"),
       amount: formData.get("amount"),
       date: formData.get("date"),
       memo: formData.get("memo"),
     });
 
     if (!parsed.success) {
       return { ok: false, error: "入力内容を確認してください" };
     }
 
    const res = await fetch(new URL("/api/mock/transactions", getBaseUrl()), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });
 
     const json = (await res.json()) as unknown;
     const ResponseSchema = z.object({
       ok: z.boolean(),
       transaction: z
         .object({
           id: z.string(),
           type: z.enum(["deposit", "withdraw"]),
           amount: z.number().int().positive(),
           date: z.string(),
           memo: z.string(),
           createdAt: z.string(),
         })
         .optional(),
       error: z.string().optional(),
     });
 
     const parsedRes = ResponseSchema.safeParse(json);
     if (!parsedRes.success) return { ok: false, error: "レスポンス形式が不正です" };
 
     if (!res.ok || !parsedRes.data.ok || !parsedRes.data.transaction) {
       return { ok: false, error: parsedRes.data.error ?? "登録に失敗しました" };
     }
 
     return { ok: true, transaction: parsedRes.data.transaction };
   } catch {
     return { ok: false, error: "登録に失敗しました" };
   }
 }

function getBaseUrl() {
  const fromEnv =
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.VERCEL_URL ??
    process.env.NEXTAUTH_URL;

  if (fromEnv) return fromEnv.startsWith("http") ? fromEnv : `https://${fromEnv}`;
  return "http://localhost:3000";
}
 
