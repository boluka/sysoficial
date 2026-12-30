import { RateLimiterMemory } from "rate-limiter-flexible";

const globalForRateLimit = global as unknown as {
  loginLimiter: RateLimiterMemory;
  postLimiter: RateLimiterMemory;
  getLimiter: RateLimiterMemory;
  postRegisterUser: RateLimiterMemory;
  deleteUser: RateLimiterMemory;
};


export const loginLimiter =
  globalForRateLimit.loginLimiter ||
  new RateLimiterMemory({
    points: 5,
    duration: 60,
  });

export const postLimiter = globalForRateLimit.postLimiter ||
  new RateLimiterMemory({
    points: 15,
    duration: 60,
  });

export const postRegisterUser = globalForRateLimit.postRegisterUser ||
new RateLimiterMemory({
  points: 3,
  duration: 60
})
export const deleteUser = globalForRateLimit.deleteUser ||
new RateLimiterMemory({
  points: 5,
  duration: 60
})

export const getLimiter = globalForRateLimit.getLimiter ||
  new RateLimiterMemory({
    points: 50,
    duration: 60,
  });

if (process.env.NODE_ENV !== "production") {
  globalForRateLimit.loginLimiter = loginLimiter;
  globalForRateLimit.getLimiter = getLimiter;
  globalForRateLimit.postLimiter = postLimiter;
  globalForRateLimit.postRegisterUser = postRegisterUser;
  globalForRateLimit.deleteUser = deleteUser;
}
