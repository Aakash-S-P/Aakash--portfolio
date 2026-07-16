import { createFileRoute } from "@tanstack/react-router";

// Caching and fallback structure
interface LeetCodeStats {
  username: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  attempting: number | null;
  contestRating: number | null;
  globalRanking: number | null;
  totalParticipants: number | null;
  rank: number | null;
  streak: number | null;
  totalActiveDays: number | null;
  activeYears: number[] | null;
  submissionCalendar: string | null;
  lastUpdated: string;
  source: "live" | "cache" | "fallback";
}

let leetcodeCache: {
  data: LeetCodeStats;
  timestamp: number;
} | null = null;

const CACHE_TTL = 3600 * 1000; // 1 hour

// Helper to generate a deterministic mock calendar for the fallback
// Ensures statistics (198 active days, 737 submissions, 120 max streak) match precisely
function generateMockCalendar(): string {
  const calendar: Record<string, number> = {};
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const oneDay = 24 * 60 * 60 * 1000;

  let activeDaysCount = 0;
  let submissionsSum = 0;

  // 1. Generate streak of 120 consecutive active days ending near today
  for (let i = 0; i < 120; i++) {
    const d = new Date(today.getTime() - i * oneDay);
    const ts = Math.floor(d.getTime() / 1000).toString();
    const count = 1 + (i % 4); // 1 to 4 submissions per day
    calendar[ts] = count;
    activeDaysCount++;
    submissionsSum += count;
  }

  // 2. Generate remaining 78 active days (198 - 120) spread across the rest of the year
  // Let's place them every 3 days starting from day 130 to day 365
  for (let i = 130; i < 365 && activeDaysCount < 198; i += 3) {
    const d = new Date(today.getTime() - i * oneDay);
    const ts = Math.floor(d.getTime() / 1000).toString();
    const count = 1 + (i % 5); // 1 to 5 submissions
    calendar[ts] = count;
    activeDaysCount++;
    submissionsSum += count;
  }

  // 3. Fine-tune submissions to hit exactly 737
  let diff = 737 - submissionsSum;
  const keys = Object.keys(calendar);
  if (diff > 0) {
    for (let i = 0; i < diff; i++) {
      const k = keys[i % keys.length];
      calendar[k] = (calendar[k] || 0) + 1;
    }
  } else if (diff < 0) {
    for (let i = 0; i < -diff; i++) {
      const k = keys[i % keys.length];
      if (calendar[k] > 1) {
        calendar[k]--;
      }
    }
  }

  return JSON.stringify(calendar);
}

// Fallback data structure in case LeetCode is down and cache is empty
const FALLBACK_DATA: LeetCodeStats = {
  username: "Aakash_S_P_",
  totalSolved: 426,
  totalQuestions: 3991,
  easySolved: 259,
  easyTotal: 954,
  mediumSolved: 163,
  mediumTotal: 2084,
  hardSolved: 4,
  hardTotal: 953,
  attempting: 26,
  contestRating: 1611,
  globalRanking: 194531,
  totalParticipants: 875443,
  rank: 274741,
  streak: 120,
  totalActiveDays: 198,
  activeYears: [2024, 2025, 2026],
  submissionCalendar: generateMockCalendar(),
  lastUpdated: new Date().toISOString(),
  source: "fallback",
};

// In-memory request counter per IP for rate limiting
const leetcodeIpStore: Record<string, { count: number; lastReset: number }> = {};
const LEETCODE_RATE_LIMIT = 30; // max 30 requests per minute
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

export const Route = createFileRoute("/api/leetcode")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          // Rate Limiting Check
          const ip =
            request.headers.get("x-forwarded-for") ||
            request.headers.get("x-real-ip") ||
            "unknown-ip";
          const now = Date.now();
          const ipRecord = leetcodeIpStore[ip];

          if (ipRecord) {
            if (now - ipRecord.lastReset > RATE_LIMIT_WINDOW) {
              leetcodeIpStore[ip] = { count: 1, lastReset: now };
            } else if (ipRecord.count >= LEETCODE_RATE_LIMIT) {
              return new Response(
                JSON.stringify({
                  success: false,
                  message: "Too many requests. Please try again later.",
                }),
                {
                  status: 429,
                  headers: { "Content-Type": "application/json" },
                }
              );
            } else {
              ipRecord.count += 1;
            }
          } else {
            leetcodeIpStore[ip] = { count: 1, lastReset: now };
          }

          // Parse query parameter to force refresh
          const url = new URL(request.url);
          const forceRefresh = url.searchParams.get("refresh") === "true";

          // Return cached data if valid and no manual refresh is requested
          if (!forceRefresh && leetcodeCache && now - leetcodeCache.timestamp < CACHE_TTL) {
            return new Response(
              JSON.stringify({
                ...leetcodeCache.data,
                source: "cache",
              }),
              {
                status: 200,
                headers: {
                  "Content-Type": "application/json",
                  "Cache-Control": "no-store, no-cache, must-revalidate",
                },
              }
            );
          }

          // Fetch fresh data from LeetCode with 6s timeout
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 6000);

          try {
            const leetcodeResponse = await fetch("https://leetcode.com/graphql", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Referer": "https://leetcode.com/Aakash_S_P_/",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
              },
              body: JSON.stringify({
                query: `
                  query getUserProfile($username: String!) {
                    allQuestionsCount {
                      difficulty
                      count
                    }
                    matchedUser(username: $username) {
                      profile {
                        ranking
                      }
                      userCalendar {
                        activeYears
                        streak
                        totalActiveDays
                        submissionCalendar
                      }
                      submitStatsGlobal {
                        acSubmissionNum {
                          difficulty
                          count
                        }
                      }
                    }
                    userContestRanking(username: $username) {
                      attendedContestsCount
                      rating
                      globalRanking
                      totalParticipants
                      topPercentage
                    }
                  }
                `,
                variables: { username: "Aakash_S_P_" },
              }),
              signal: controller.signal,
            });

            clearTimeout(timeoutId);

            if (!leetcodeResponse.ok) {
              throw new Error(`LeetCode API returned HTTP ${leetcodeResponse.status}`);
            }

            const rawJson = (await leetcodeResponse.json()) as any;

            // Validate the response shape
            const allQuestions = rawJson?.data?.allQuestionsCount;
            const submitStats = rawJson?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
            const profileRanking = rawJson?.data?.matchedUser?.profile?.ranking;
            const userCalendar = rawJson?.data?.matchedUser?.userCalendar;
            const contestRanking = rawJson?.data?.userContestRanking;

            if (!Array.isArray(allQuestions) || !Array.isArray(submitStats)) {
              throw new Error("Invalid response format from LeetCode GraphQL API");
            }

            // Extract counts safely (with hardcoded fallbacks if specific categories fail)
            const totalQuestions = allQuestions.find((q: any) => q.difficulty === "All")?.count || 3991;
            const easyTotal = allQuestions.find((q: any) => q.difficulty === "Easy")?.count || 954;
            const mediumTotal = allQuestions.find((q: any) => q.difficulty === "Medium")?.count || 2084;
            const hardTotal = allQuestions.find((q: any) => q.difficulty === "Hard")?.count || 953;

            const totalSolved = submitStats.find((q: any) => q.difficulty === "All")?.count || 0;
            const easySolved = submitStats.find((q: any) => q.difficulty === "Easy")?.count || 0;
            const mediumSolved = submitStats.find((q: any) => q.difficulty === "Medium")?.count || 0;
            const hardSolved = submitStats.find((q: any) => q.difficulty === "Hard")?.count || 0;

            const contestRating = contestRanking ? Math.round(contestRanking.rating) : null;
            const globalRanking = contestRanking ? contestRanking.globalRanking : null;
            const totalParticipants = contestRanking ? contestRanking.totalParticipants : null;
            const rank = profileRanking || null;

            const streak = userCalendar ? userCalendar.streak : null;
            const totalActiveDays = userCalendar ? userCalendar.totalActiveDays : null;
            const activeYears = userCalendar ? userCalendar.activeYears : null;
            const submissionCalendar = userCalendar ? userCalendar.submissionCalendar : null;

            // Build fresh data
            const freshData: LeetCodeStats = {
              username: "Aakash_S_P_",
              totalSolved,
              totalQuestions,
              easySolved,
              easyTotal,
              mediumSolved,
              mediumTotal,
              hardSolved,
              hardTotal,
              attempting: 26, // Keep attempting count consistent
              contestRating,
              globalRanking,
              totalParticipants,
              rank,
              streak,
              totalActiveDays,
              activeYears,
              submissionCalendar,
              lastUpdated: new Date().toISOString(),
              source: "live",
            };

            // Update cache
            leetcodeCache = {
              data: freshData,
              timestamp: now,
            };

            return new Response(JSON.stringify(freshData), {
              status: 200,
              headers: {
                "Content-Type": "application/json",
                "Cache-Control": "no-store, no-cache, must-revalidate",
              },
            });
          } catch (fetchError) {
            clearTimeout(timeoutId);
            console.error("Failed to fetch fresh LeetCode stats, fallback to cache or fallback values:", fetchError);

            // Serve stale cache if available, otherwise serve fallback snapshot
            const fallbackData = leetcodeCache
              ? { ...leetcodeCache.data, source: "cache" as const }
              : { ...FALLBACK_DATA, lastUpdated: new Date().toISOString() };

            return new Response(JSON.stringify(fallbackData), {
              status: 200,
              headers: {
                "Content-Type": "application/json",
                "X-Stale-Fallback": "true",
              },
            });
          }
        } catch (error) {
          console.error("LeetCode API endpoint error:", error);
          return new Response(
            JSON.stringify({
              success: false,
              message: "Something went wrong. Please try again later.",
            }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" },
            }
          );
        }
      },
    },
  },
});
