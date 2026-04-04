import { getTransactionById } from "../data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const tx = getTransactionById(id);
  if (!tx) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  return Response.json(tx);
}

