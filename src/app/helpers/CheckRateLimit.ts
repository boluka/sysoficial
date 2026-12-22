import { NextResponse } from "next/server";
import { RateLimiterMemory } from "rate-limiter-flexible";

export default async function checkRateLimit(
  rateLimit: RateLimiterMemory,
  value: string,
) {
  try {
    await rateLimit.consume(value);
  } catch (rateLimiterRes: unknown) {
    const res = rateLimiterRes as { msBeforeNext?: number };
    const retryAfter = Math.ceil((res.msBeforeNext ?? 60000) / 1000);
    return NextResponse.json(
      { erro: `Muitas tentativas. Tente novamente em ${retryAfter}s.` },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
        },
      },
    );
  }
}
