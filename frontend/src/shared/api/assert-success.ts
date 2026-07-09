import type { ApiEnvelope, ApiErrorEnvelope } from "./envelope";

export type { ApiEnvelope, ApiErrorEnvelope, ApiSuccessEnvelope } from "./envelope";

function isApiErrorEnvelope(x: unknown): x is ApiErrorEnvelope {
  return (
    typeof x === "object" &&
    x !== null &&
    "success" in x &&
    (x as { success: unknown }).success === false &&
    "error" in x &&
    typeof (x as { error: unknown }).error === "string"
  );
}

export function assertSuccess<T>(envelope: ApiEnvelope<T>): T {
  if (!envelope || typeof envelope !== "object") {
    throw new Error("Invalid API response");
  }

  if (isApiErrorEnvelope(envelope)) {
    throw new Error(envelope.error || "API error");
  }

  // success === true
  return envelope.data;
}
