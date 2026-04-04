import { mastra } from "@/mastra";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const agent = mastra.getAgent("kakeiboAgent");
  const result = await agent.stream(messages);

  // Mastraの返り値は実装/バージョンで形が変わるため、ストリーム可能ならストリーム、
  // できなければJSONとして返す。
  const maybeStream = result as unknown as {
    toDataStreamResponse?: () => Response;
  };
  if (typeof maybeStream.toDataStreamResponse === "function") {
    return maybeStream.toDataStreamResponse();
  }

  return Response.json(result);
}
