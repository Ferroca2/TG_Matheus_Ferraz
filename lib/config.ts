import { StartScreenPrompt } from "@openai/chatkit";

export const WORKFLOW_ID = process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID?.trim() ?? "";

export const CREATE_SESSION_ENDPOINT = "/api/create-session";

export const STARTER_PROMPTS: StartScreenPrompt[] = [
  {
    label: "Oque posso fazer para você?",
    prompt: "Oque posso fazer para você?",
    icon: "circle-question",
  },
];

export const PLACEHOLDER_INPUT = "Pergunte qualquer coisa...";

export const GREETING = "Como posso ajudar você hoje?";
