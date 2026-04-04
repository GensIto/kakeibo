import { mastra } from "@/mastra";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const agent = mastra.getAgent("kakeiboAgent");
  const result = await agent.stream(messages);
  return (result as unknown as { toDataStreamResponse: () => Response }).toDataStreamResponse();
}
