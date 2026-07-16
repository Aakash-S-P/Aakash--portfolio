import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { RefreshCw, Check, ExternalLink } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useCountUp } from "./useCountUp";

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



export function LeetCodeProgress() {
  const [data, setData] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [relativeTime, setRelativeTime] = useState("just now");



  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const fetchData = async (forceRefresh = false) => {
    if (forceRefresh) setRefreshing(true);
    try {
      const url = `/api/leetcode${forceRefresh ? "?refresh=true" : ""}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("API call failed");
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Error loading LeetCode statistics:", err);
      // Hardcoded fallback data structure if fetch throws
      setData({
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
        submissionCalendar: null, // will use fallback calendar rendering if null
        lastUpdated: new Date().toISOString(),
        source: "fallback",
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Update relative time description
  useEffect(() => {
    if (!data?.lastUpdated) return;

    const updateTime = () => {
      const diffMs = Date.now() - new Date(data.lastUpdated).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) {
        setRelativeTime("just now");
      } else if (diffMins === 1) {
        setRelativeTime("1 min ago");
      } else {
        setRelativeTime(`${diffMins} min ago`);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [data]);



  const handleRefresh = () => {
    if (refreshing) return;
    fetchData(true);
  };

  // Helper to format large numbers
  const formatNum = (num: number | null | undefined) => {
    if (num === null || num === undefined || isNaN(num)) return "—";
    return new Intl.NumberFormat("en-US").format(num);
  };



  // Setup count up animations
  const displayTotalSolved = useCountUp(data?.totalSolved ?? 0, inView && !loading);
  const displayEasySolved = useCountUp(data?.easySolved ?? 0, inView && !loading);
  const displayMediumSolved = useCountUp(data?.mediumSolved ?? 0, inView && !loading);
  const displayHardSolved = useCountUp(data?.hardSolved ?? 0, inView && !loading);

  const displayContestRating = useCountUp(data?.contestRating ?? 0, inView && !loading);
  const displayGlobalRanking = useCountUp(data?.globalRanking ?? 0, inView && !loading);
  const displayRank = useCountUp(data?.rank ?? 0, inView && !loading);

  // Solved % animation
  const completionPercent = data ? (data.totalSolved / data.totalQuestions) * 100 : 0;
  const completionPercentInt = Math.round(completionPercent * 100);
  const completionCountVal = useCountUp(completionPercentInt, inView && !loading);
  const displayCompletion = (completionCountVal / 100).toFixed(2);

  // SVG circular properties
  const radius = 70;
  const circumference = 2 * Math.PI * radius; // 439.82
  const percentage = data ? data.totalSolved / data.totalQuestions : 0;
  const strokeDashoffset = circumference - percentage * circumference;

  // Status Indicator Mapping
  const getStatusConfig = (source: LeetCodeStats["source"]) => {
    switch (source) {
      case "live":
        return { color: "bg-emerald-500", text: "Live Stats" };
      case "cache":
        return { color: "bg-amber-500", text: "Cached Stats" };
      case "fallback":
      default:
        return { color: "bg-rose-500", text: "Stats temporarily unavailable" };
    }
  };

  const status = data ? getStatusConfig(data.source) : { color: "bg-slate-500", text: "Loading..." };

  return (
    <section id="leetcode" className="relative py-24" ref={sectionRef}>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Learning"
          title="Coding Progress"
          subtitle="Real-time monitoring of solved algorithmic coding problems and practice milestones."
        />

        <div className="mt-12 flex flex-col gap-6">
          {loading ? (
            // Premium Skeleton Loader to prevent layout shifts
            <div className="flex flex-col gap-6">
              {/* Progress Card Skeleton */}
              <div className="rounded-3xl border border-white/5 bg-slate-950/40 p-6 backdrop-blur-md animate-pulse h-[340px]">
                <div className="flex justify-between items-center mb-6">
                  <div className="h-5 w-24 bg-white/10 rounded" />
                  <div className="h-5 w-5 bg-white/10 rounded-full" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[1.8fr_1fr] gap-8">
                  <div className="flex flex-col items-center justify-center p-4">
                    <div className="h-44 w-44 rounded-full border-[10px] border-white/5 flex items-center justify-center" />
                  </div>
                  <div className="flex flex-col gap-4 justify-center">
                    <div className="h-16 bg-white/10 rounded-2xl" />
                    <div className="h-16 bg-white/10 rounded-2xl" />
                    <div className="h-16 bg-white/10 rounded-2xl" />
                  </div>
                </div>
              </div>

              {/* Stats Cards Skeleton */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="rounded-2xl border border-white/5 bg-slate-950/40 p-5 backdrop-blur-md animate-pulse h-28" />
                ))}
              </div>

              {/* Heatmap Card Skeleton */}
              <div className="rounded-3xl border border-white/5 bg-slate-950/40 p-6 backdrop-blur-md animate-pulse h-[280px]" />
            </div>
          ) : (
            <>
              {/* Top Progress Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-slate-950/50 p-6 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:shadow-[0_12px_40px_-15px_rgba(255,255,255,0.02)]"
              >
                {/* Top Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tracking-wider text-slate-300">LeetCode Dashboard</span>
                    <div className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-slate-400">
                      <span className={`h-1.5 w-1.5 rounded-full ${status.color}`} />
                      <span>{status.text}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleRefresh}
                    disabled={refreshing}
                    aria-label="Refresh statistics"
                    className="rounded-full p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${refreshing ? "animate-spin text-cyan-400" : "transition-transform hover:scale-105 active:rotate-180 duration-300"}`}
                    />
                  </button>
                </div>

                {/* Two-Column Grid Content */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-[1.75fr_1fr] gap-8">
                  {/* Left Panel - Circular Progress */}
                  <div className="flex flex-col items-center justify-center p-4">
                    <div className="relative flex items-center justify-center h-44 w-44">
                      {/* SVG Circular Ring */}
                      <svg className="absolute transform -rotate-90 w-full h-full" viewBox="0 0 192 192">
                        {/* Track Circle */}
                        <circle
                          cx="96"
                          cy="96"
                          r={radius}
                          className="stroke-slate-900"
                          strokeWidth="11"
                          fill="transparent"
                        />
                        {/* Progress Circle with animatable strokeOffset */}
                        <motion.circle
                          cx="96"
                          cy="96"
                          r={radius}
                          stroke="oklch(0.82 0.15 200)"
                          strokeWidth="11"
                          fill="transparent"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset }}
                          transition={{ duration: 1.3, ease: "easeOut" }}
                        />
                      </svg>

                      {/* Centered counts */}
                      <div className="text-center z-10">
                        <div className="font-display font-bold text-white tracking-tight flex items-baseline justify-center">
                          <span className="text-4xl">{displayTotalSolved}</span>
                          <span className="text-base text-slate-400 font-medium">/{data?.totalQuestions}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-center gap-1 text-[11px] font-semibold text-emerald-500 uppercase tracking-widest">
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Solved</span>
                        </div>
                      </div>
                    </div>

                    {/* Attempting count */}
                    {data?.attempting && (
                      <div className="mt-4 text-xs font-semibold tracking-wider text-slate-400">
                        {data.attempting} Attempting
                      </div>
                    )}
                  </div>

                  {/* Right Panel - Difficulty Cards */}
                  <div className="flex flex-col gap-3.5 justify-center">
                    {/* Easy Card */}
                    <div className="group/diff rounded-2xl bg-white/[0.02] border border-white/[0.04] p-4.5 hover:bg-white/[0.05] transition-colors duration-200">
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-450">
                        <span className="text-slate-400">Easy</span>
                        <span className="text-white font-bold font-display">
                          {displayEasySolved}<span className="text-slate-500 font-normal">/{data?.easyTotal}</span>
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-slate-900 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${data ? (data.easySolved / data.easyTotal) * 100 : 0}%` }}
                          transition={{ duration: 1, delay: 0.1 }}
                          className="h-full rounded-full bg-cyan-400"
                        />
                      </div>
                    </div>

                    {/* Medium Card */}
                    <div className="group/diff rounded-2xl bg-white/[0.02] border border-white/[0.04] p-4.5 hover:bg-white/[0.05] transition-colors duration-200">
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-450">
                        <span className="text-slate-400">Medium</span>
                        <span className="text-white font-bold font-display">
                          {displayMediumSolved}<span className="text-slate-500 font-normal">/{data?.mediumTotal}</span>
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-slate-900 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${data ? (data.mediumSolved / data.mediumTotal) * 100 : 0}%` }}
                          transition={{ duration: 1, delay: 0.25 }}
                          className="h-full rounded-full bg-amber-400"
                        />
                      </div>
                    </div>

                    {/* Hard Card */}
                    <div className="group/diff rounded-2xl bg-white/[0.02] border border-white/[0.04] p-4.5 hover:bg-white/[0.05] transition-colors duration-200">
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-455">
                        <span className="text-slate-400">Hard</span>
                        <span className="text-white font-bold font-display">
                          {displayHardSolved}<span className="text-slate-500 font-normal">/{data?.hardTotal}</span>
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-slate-900 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${data ? (data.hardSolved / data.hardTotal) * 100 : 0}%` }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className="h-full rounded-full bg-rose-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Statistics Cards Grid */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {/* Contest Rating Card */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-950/40 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-slate-950/60 hover:-translate-y-0.5">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium tracking-wide text-slate-400">🏆 Contest Rating</span>
                  </div>
                  <div className="mt-3 font-display text-2xl font-bold text-white tracking-tight">
                    {(data?.contestRating !== null && data?.contestRating !== undefined) ? formatNum(displayContestRating) : "—"}
                  </div>
                  <div className="mt-1.5 text-[10px] text-slate-500 font-medium">
                    {(data?.contestRating !== null && data?.contestRating !== undefined) ? "Live Rating on LeetCode" : "No contest rating available"}
                  </div>
                </div>

                {/* Global Ranking Card */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-950/40 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-slate-950/60 hover:-translate-y-0.5">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium tracking-wide text-slate-400">🌍 Global Ranking</span>
                  </div>
                  <div className="mt-3 font-display text-xl font-bold text-white tracking-tight leading-7 truncate">
                    {(data?.globalRanking !== null && data?.globalRanking !== undefined) ? (
                      <>
                        {formatNum(displayGlobalRanking)}
                        <span className="text-xs font-normal text-slate-500"> / {formatNum(data.totalParticipants)}</span>
                      </>
                    ) : "—"}
                  </div>
                  <div className="mt-1 text-[10px] text-slate-500 font-medium">
                    {(data?.globalRanking !== null && data?.globalRanking !== undefined) ? "Contest percentile ranking" : "No ranking history found"}
                  </div>
                </div>

                {/* Profile Rank Card */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-950/40 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-slate-950/60 hover:-translate-y-0.5">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium tracking-wide text-slate-400">⭐ Rank</span>
                  </div>
                  <div className="mt-3 font-display text-2xl font-bold text-white tracking-tight">
                    {(data?.rank !== null && data?.rank !== undefined) ? formatNum(displayRank) : "—"}
                  </div>
                  <div className="mt-1.5 text-[10px] text-slate-500 font-medium">
                    Overall profile ranking globally
                  </div>
                </div>

                {/* Problems Solved % Card */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-950/40 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-slate-950/60 hover:-translate-y-0.5">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium tracking-wide text-slate-400">📈 Completion</span>
                  </div>
                  <div className="mt-3 font-display text-2xl font-bold text-white tracking-tight">
                    {data ? `${displayCompletion}%` : "—"}
                  </div>
                  <div className="mt-1.5 text-[10px] text-slate-500 font-medium">
                    Solved of {formatNum(data?.totalQuestions)} questions
                  </div>
                </div>
              </motion.div>
              
              {/* Profile Button / Last Updated Info */}
              <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-medium">
                <span className="flex items-center gap-2">
                  <span>Updated {relativeTime}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <span>Cached automatically hourly</span>
                </span>
                <a
                  href="https://leetcode.com/u/Aakash_S_P_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-cyan hover:text-cyan/80 hover:underline transition-all font-semibold"
                >
                  <span>View LeetCode Profile</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
