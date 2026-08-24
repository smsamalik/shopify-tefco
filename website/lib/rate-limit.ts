// Simple in-memory sliding-window rate limiter — sufficient for a single
// instance. If you deploy multiple instances behind a load balancer, replace
// this with a shared store (e.g. Redis / Upstash) so limits apply globally.

const buckets = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 8;

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  buckets.set(key, timestamps);
  return timestamps.length > MAX_REQUESTS;
}

export function clientKeyFromRequest(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}
