import { RateLimiterMemory } from "rate-limiter-flexible";

const globalForRateLimit = global as unknown as {
  loginLimiter: RateLimiterMemory;
};

export const loginLimiter =
  globalForRateLimit.loginLimiter ||
  new RateLimiterMemory({
    points: 5, // Máximo de 5 tentativas
    duration: 60, // A cada 60 segundos
  });

if (process.env.NODE_ENV !== "production") {
  globalForRateLimit.loginLimiter = loginLimiter;
}
