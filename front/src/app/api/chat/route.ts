// import { mastra } from "@/mastra";

export async function POST(req: Request) {
  const { messages } = await req.json();
  return messages;
  // const agent = mastra.getAgent("kakeiboAgent");
  // const result = await agent.stream(messages);
  // return result.toDataStreamResponse();
}
