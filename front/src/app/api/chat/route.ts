import { mastra } from "@/mastra";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const agent = mastra.getAgent("kakeiboAgent");
  const result = await agent.stream(messages);
  return new Response(result as unknown as BodyInit, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
