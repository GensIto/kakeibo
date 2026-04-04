import { Agent } from "@mastra/core/agent";
import { anthropic } from "@ai-sdk/anthropic";

export const kakeiboAgent = new Agent({
  id: "kakeiboAgent",
  name: "kakeibo-agent",
  instructions:
    "あなたは家計簿アシスタントです。家計管理、節約、支出分析についてアドバイスします。日本語で回答してください。",
  model: anthropic("claude-sonnet-4-20250514"),
});
