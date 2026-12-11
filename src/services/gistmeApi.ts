export const GISTME_API_BASE_URL =
  "https://gistme-api.paulochochephilip2027.workers.dev";

export type GistMEApiStatus = {
  service?: string;
  api: "online" | "degraded" | "offline";
  app: string;
  version?: string;
  features?: {
    authentication?: string;
    ai_chat?: "not_connected" | "connected";
    ai_voice?: "not_connected" | "connected";
    payments?: "not_connected" | "connected";
    remote_access?: "not_enabled" | "enabled";
  };
};

export type ChatMessage = { role: "user" | "assistant"; content: string };

export class GistMEApiError extends Error {
  constructor(message: string, public readonly statusCode?: number) {
    super(message);
    this.name = "GistMEApiError";
  }
}

export async function getGistMEApiStatus(): Promise<GistMEApiStatus> {
  let response: Response;
  try {
    response = await fetch(`${GISTME_API_BASE_URL}/api/status`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
  } catch {
    throw new GistMEApiError("GistME service could not be reached.");
  }
  if (!response.ok) {
    throw new GistMEApiError(`GistME service returned HTTP ${response.status}.`, response.status);
  }
  return (await response.json()) as GistMEApiStatus;
}

export async function sendGistMEMessage(messages: ChatMessage[]): Promise<string> {
  let response: Response;
  try {
    response = await fetch(`${GISTME_API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ messages: messages.slice(-12) }),
    });
  } catch {
    throw new GistMEApiError("GistME AI could not be reached. Please check your connection.");
  }
  const data = (await response.json()) as { reply?: string; error?: string };
  if (!response.ok || !data.reply) {
    throw new GistMEApiError(data.error || "GistME could not respond right now.", response.status);
  }
  return data.reply;
}
