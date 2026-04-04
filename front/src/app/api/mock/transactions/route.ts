import { z } from "zod";

const BodySchema = z.object({
  type: z.enum(["deposit", "withdraw"]),
  amount: z.number().int().positive(),
  date: z.string().min(1),
  memo: z.string().optional().default(""),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const body = BodySchema.parse(json);

    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `mock_${Date.now()}`;

    return Response.json(
      {
        ok: true,
        transaction: {
          id,
          ...body,
          createdAt: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (err) {
    const message =
      err instanceof z.ZodError ? "入力内容が不正です" : "サーバーエラーが発生しました";
    return Response.json({ ok: false, error: message }, { status: 400 });
  }
}

