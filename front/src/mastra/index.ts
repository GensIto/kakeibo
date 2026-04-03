import { Mastra } from "@mastra/core";
import { kakeiboAgent } from "./agents";

export const mastra = new Mastra({
  agents: { kakeiboAgent },
});
