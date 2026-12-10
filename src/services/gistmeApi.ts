export const GISTME_API_BASE_URL =
  "https://gistme-api.paulochochephilip2027.workers.dev";

export type GistMEApiStatus = {
  service: string;
  api: "online" | "degraded" | "offline";
  app: string;
  features?: {
    authentication?: "not_configured" | "connected";
    ai_voice?: "not_connected" | "connected";
    payments?: "not_connected" | "connected";
    remote_access?: "not_enabled" | "enabled";
  };
};

export class GistMEApiError extends Error {
  constructor(message: string, public readonly statusCode?: number) {
    super(message);
    this.name = "GistMEApiError";
  }
}

/**
 * Reads the public health/status endpoint. This does not expose secrets and
 * does not perform authentication or start a paid cloud session.
 */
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
    throw new GistMEApiError(
      `GistME service returned HTTP ${response.status}.`,
      response.status,
    );
  }

  return (await response.json()) as GistMEApiStatus;
}
