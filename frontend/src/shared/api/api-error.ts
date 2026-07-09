export class ApiError extends Error {
  status?: number;
  payload?: unknown;

  constructor(message: string, opts?: { status?: number; payload?: unknown }) {
    super(message);
    this.name = "ApiError";
    this.status = opts?.status;
    this.payload = opts?.payload;
  }
}
