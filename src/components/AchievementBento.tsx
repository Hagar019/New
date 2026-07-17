import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Calculator, 
  Lightbulb, 
  Film, 
  DollarSign, 
  Flame, 
  MessageSquare, 
  Lock, 
  Unlock, 
  Award, 
  Sparkles, 
  CheckCircle2,
  RefreshCw
} from "lucide-react";
import { ACHIEVEMENTS, getUnifiedStats, checkAchievements, Achievement } from "../lib/achievements";
import { Language } from "../translations";

interface AchievementBentoProps {
  lang?: Language;
}

const iconMap: { [key: string]: any } = {
  Calculator,
  Trophy,
  Lightbulb,
  Film,
  DollarSign,
  Flame,
  MessageSquare,
  Award
};

export default function AchievementBento({ lang = "en" }: AchievementBentoProps) {
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [stats, setStats] = useState(getUnifiedStats());
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const isAr = lang === "ar";
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  const refreshAchievements = () => {
    setIsRefreshing(true);
    const updatedUnlocked = checkAchievements();
    setUnlockedIds(updatedUnlocked);
    setStats(getUnifiedStats());
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  useEffect(() => {
    // Load initial achievements
    const unlockedJson = localStorage.getItem("hagar_unlocked_achievements");
    if (unlockedJson) {
      setUnlockedIds(JSON.parse(unlockedJson));
    } else {
      // First run check
      const checked = checkAchievements();
      setUnlockedIds(checked);
    }

    // Listen to various events to reload achievements
    const handleUpdate = () => {
      const unlocked = checkAchievements();
      setUnlockedIds(unlocked);
      setStats(getUnifiedStats());
    };

    window.addEventListener("hagar_achievements_updated", handleUpdate);
    window.addEventListener("hagar_stats_updated", handleUpdate);
    window.addEventListener("hagar_streak_updated", handleUpdate);
    window.addEventListener("hagar_video_exported", handleUpdate);

    return () => {
      window.removeEventListener("hagar_achievements_updated", handleUpdate);
      window.removeEventListener("hagar_stats_updated", handleUpdate);
      window.removeEventListener("hagar_streak_updated", handleUpdate);
      window.removeEventListener("hagar_video_exported", handleUpdate);
    };
  }, []);

  const unlockedCount = unlockedIds.length;
  const totalCount = ACHIEVEMENTS.length;
  const progressPercent = Math.min(100, Math.round((unlockedCount / totalCount) * 100));

  const filteredAchievements = ACHIEVEMENTS.filter((achievement) => {
    const isUnlocked = unlockedIds.includes(achievement.id);
    if (filter === "unlocked") return isUnlocked;
    if (filter === "locked") return !isUnlocked;
    return true;
  });

  const getLocalizedText = (item: any) => {
    if (lang === "ar") return item.ar;
    if (lang === "ku_ba") return item.ku_ba;
    if (lang === "ku_so") return item.ku_so;
    return item.en;
  };

  const localT = {
    title: isAr ? "نظام شارات الإنجازات الكونية" : "Cosmic Achievement Matrix",
    subtitle: isAr 
      ? "تتبع خطواتك في فضاء الفيزياء والإنتاج الإبداعي لفتح الشارات والميداليات الفريدة." 
      : "Track your interactions across physics calculations, simulator tools, and creative scripting to earn unique astronomical badges.",
    statsSummary: isAr ? "ملخص الشارات المفتوحة" : "Badge Matrix Overview",
    unlockedBadge: isAr ? "شارات تم الحصول عليها" : "badges acquired",
    refreshBtn: isAr ? "تحديث وتدقيق" : "Audit & Refresh",
    filterAll: isAr ? "الكل" : "All Badges",
    filterUnlocked: isAr ? "المفتوحة" : "Unlocked",
    filterLocked: isAr ? "المغلقة" : "Locked",
    progressLabel: isAr ? "نسبة إتمام المسار" : "Cosmic Completion Index",
    currentProgress: isAr ? "التقدم الحالي" : "Current Progress",
    lockedStatus: isAr ? "مغلق" : "Locked Milestone",
    unlockedAt: isAr ? "تم إلغاء القفل بنجاح" : "Milestone Achieved",
  };

  return (
    <div 
      className="cosmic-panel p-6 rounded-3xl border border-slate-800/80 space-y-6 mt-8 relative overflow-hidden"
      id="achievement-system-panel"
      style={{ direction: isRtl ? "rtl" : "ltr" }}
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header with Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-800/80">
        <div className="space-y-1 text-left">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
              <Award className="w-5 h-5 animate-pulse" />
            </div>
            <h3 className="text-lg font-display font-bold text-white tracking-tight">
              {localT.title}
            </h3>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-xl">
            {localT.subtitle}
          </p>
        </div>

        <button
          onClick={refreshAchievements}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white rounded-xl border border-slate-800 hover:border-slate-700 text-xs font-semibold font-mono transition-all disabled:opacity-50 cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-cyan-400" : ""}`} />
          <span>{localT.refreshBtn}</span>
        </button>
      </div>

      {/* Overview Progress Matrix Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-slate-950/60 p-5 rounded-2xl border border-slate-900">
        <div className="md:col-span-4 flex items-center gap-4 text-left">
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            {/* SVG Circle Progress */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                className="stroke-slate-800 fill-none"
                strokeWidth="4"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                className="stroke-indigo-500 fill-none transition-all duration-1000"
                strokeWidth="4"
                strokeDasharray={175.9}
                strokeDashoffset={175.9 - (175.9 * progressPercent) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-sm font-mono font-bold text-white">
              {progressPercent}%
            </div>
          </div>
          <div>
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">
              {localT.statsSummary}
            </span>
            <span className="block text-lg font-bold text-white font-display">
              {unlockedCount} / {totalCount}
            </span>
            <span className="text-[10px] text-indigo-400 font-medium">
              {localT.unlockedBadge}
            </span>
          </div>
        </div>

        {/* Progress Bar Detail */}
        <div className="md:col-span-5 space-y-2 text-left">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">{localT.progressLabel}</span>
            <span className="text-white font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
            <motion.div 
              className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-400 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="md:col-span-3 flex justify-center md:justify-end gap-1.5 pt-2 md:pt-0">
          {(["all", "unlocked", "locked"] as const).map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                filter === opt
                  ? "bg-indigo-950/40 text-indigo-400 border border-indigo-500/30"
                  : "bg-slate-900 text-slate-400 border border-transparent hover:text-slate-300"
              }`}
            >
              {opt === "all" ? localT.filterAll : opt === "unlocked" ? localT.filterUnlocked : localT.filterLocked}
            </button>
          ))}
        </div>
      </div>

      {/* Bento-style Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pt-2">
        <AnimatePresence mode="popLayout">
          {filteredAchievements.map((achievement, index) => {
            const isUnlocked = unlockedIds.includes(achievement.id);
            const IconComp = iconMap[achievement.icon] || Trophy;
            const progressValue = achievement.getProgress(stats);
            const rawPercent = Math.min(100, Math.round((progressValue / achievement.maxProgress) * 100));
            
            return (
              <motion.div
                key={achievement.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between text-left relative overflow-hidden group ${
                  isUnlocked
                    ? `bg-gradient-to-br ${achievement.badgeColor} shadow-lg hover:shadow-xl hover:${achievement.glowColor}`
                    : "bg-slate-950/40 border-slate-900 text-slate-500 hover:border-slate-800"
                }`}
                id={`achievement-card-${achievement.id}`}
              >
                {/* Visual particles on hover for unlocked items */}
                {isUnlocked && (
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -mr-6 -mt-6 group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
                )}

                <div className="space-y-4">
                  {/* Badge Icon & Status Badge */}
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-2xl border transition-transform duration-500 group-hover:scale-110 ${
                      isUnlocked 
                        ? "bg-slate-950/50 text-white" 
                        : "bg-slate-900 text-slate-600 border-slate-800"
                    }`}>
                      <IconComp className="w-5 h-5" />
                    </div>

                    <div>
                      {isUnlocked ? (
                        <span className="inline-flex items-center gap-1 py-0.5 px-2 bg-emerald-950/40 text-emerald-400 border border-emerald-500/25 rounded-full text-[9px] font-mono font-semibold">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>{localT.unlockedAt}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 py-0.5 px-2 bg-slate-900 text-slate-500 border border-slate-800 rounded-full text-[9px] font-mono">
                          <Lock className="w-3 h-3 text-slate-600" />
                          <span>{localT.lockedStatus}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description Info */}
                  <div className="space-y-1">
                    <h4 className={`text-sm font-display font-bold transition-colors ${
                      isUnlocked ? "text-white" : "text-slate-400"
                    }`}>
                      {getLocalizedText(achievement.title)}
                    </h4>
                    <p className="text-[10.5px] leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">
                      {getLocalizedText(achievement.description)}
                    </p>
                  </div>
                </div>

                {/* Progress bar metrics for achievements */}
                <div className="pt-5 space-y-1.5 mt-auto">
                  <div className="flex justify-between items-center text-[9px] font-mono">
                    <span className="text-slate-500">{localT.currentProgress}</span>
                    <span className={isUnlocked ? "text-indigo-400 font-bold" : "text-slate-500"}>
                      {progressValue} / {achievement.maxProgress}
                    </span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isUnlocked 
                          ? "bg-gradient-to-r from-indigo-500 to-cyan-500" 
                          : "bg-slate-700"
                      }`}
                      style={{ width: `${rawPercent}%` }}
                    />
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {filteredAchievements.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 text-xs font-mono">
            {isAr ? "لا توجد شارات مطابقة للمرشح المحدد." : "No badges matching the selected filter index."}
          </div>
        )}
      </div>
    </div>
  );
}
