import React, { useState, useEffect } from "react";
import { LayoutDashboard, Video, Bookmark, Compass, DollarSign, Smartphone, ArrowRight, Activity, Sparkles, Award, Lock, Cpu, Plus, RotateCcw, Check, Flame, Calendar, Target, Trophy, Minus } from "lucide-react";
import { motion } from "motion/react";
import { Language, translations } from "../translations";
import PhysicsLeaderboard from "./PhysicsLeaderboard";
import FormulaGraphD3 from "./FormulaGraphD3";
import { getPhysicsStreak } from "../types";

interface CreatorDashboardProps {
  lang?: Language;
  onNavigate?: (tab: string) => void;
}

export default function CreatorDashboard({ lang = "en", onNavigate }: CreatorDashboardProps) {
  const [physicsStreak, setPhysicsStreak] = useState(() => getPhysicsStreak());
  const [stats, setStats] = useState({
    ideasGenerated: 1,
    ideasSaved: 0,
    calculations: 4,
    simulatedEarnings: "0.00",
    connectedChannels: 0,
  });

  const [streak, setStreak] = useState<{
    currentStreak: number;
    lastActiveDate: string;
    highestStreak: number;
    history: string[];
  }>({
    currentStreak: 0,
    lastActiveDate: "",
    highestStreak: 0,
    history: []
  });

  const [weeklyGoal, setWeeklyGoal] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("hagar_content_weekly_goal");
      return stored ? parseInt(stored, 10) : 3;
    } catch {
      return 3;
    }
  });

  const [weeklyProgress, setWeeklyProgress] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("hagar_content_weekly_progress");
      return stored ? parseInt(stored, 10) : 1;
    } catch {
      return 1;
    }
  });

  const handleUpdateGoal = (newGoal: number) => {
    const val = Math.max(1, Math.min(newGoal, 20));
    setWeeklyGoal(val);
    try {
      localStorage.setItem("hagar_content_weekly_goal", val.toString());
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateProgress = (newProgress: number) => {
    const val = Math.max(0, Math.min(newProgress, weeklyGoal + 10)); // allow exceeding goal
    setWeeklyProgress(val);
    try {
      localStorage.setItem("hagar_content_weekly_progress", val.toString());
    } catch (e) {
      console.error(e);
    }
  };

  // Predefined Daily Quests list
  const QUESTS = [
    {
      id: "quest_1",
      type: "calc_velocity",
      title: "Solve for velocity using the calculator",
      titleAr: "احسب السرعة باستخدام الحاسبة الفيزيائية",
      instructions: "Navigate to the Physics Calculator, select 'Basic Motion', and solve a 'Velocity (v)' problem by entering distance and time.",
      instructionsAr: "انتقل إلى الحاسبة الفيزيائية، واختر 'الحركة الأساسية'، وقم بحساب 'السرعة المتجهة (v)' بإدخال المسافة والزمن.",
      targetTab: "calculator",
      targetTabName: "Physics Calculator",
      targetTabNameAr: "الحاسبة الفيزيائية",
      rewardCoins: 15.00,
      rewardXP: 50
    },
    {
      id: "quest_2",
      type: "gravity_sim",
      title: "Simulate custom orbit vectors",
      titleAr: "قم بمحاكاة متجهات المدارات المخصصة",
      instructions: "Launch the Gravity Simulator, select any celestial launcher, and click or drag inside the space to launch a custom body into orbit.",
      instructionsAr: "انتقل إلى محاكي الجاذبية، واختر قاذف الأجرام السماوية، وانقر أو اسحب داخل الفضاء لإطلاق جرم سماوي في المدار.",
      targetTab: "gravity-simulator",
      targetTabName: "Gravity Simulator",
      targetTabNameAr: "محاكي الجاذبية",
      rewardCoins: 20.00,
      rewardXP: 60
    },
    {
      id: "quest_3",
      type: "trivia_challenge",
      title: "Conquer the Daily Physics Trivia",
      titleAr: "تحدي الأسئلة الفيزيائية اليومية",
      instructions: "Head to the Cosmic Physics Creator Leaderboard on this dashboard and answer at least one trivia question correctly.",
      instructionsAr: "توجه إلى لوحة صدارة منشئي الفيزياء الكونية في هذه الصفحة وأجب عن سؤال فيزيائي واحد على الأقل بشكل صحيح.",
      targetTab: "dashboard",
      targetTabName: "Creator Leaderboard",
      targetTabNameAr: "لوحة الصدارة الكونية",
      rewardCoins: 10.00,
      rewardXP: 40
    },
    {
      id: "quest_4",
      type: "save_script",
      title: "Outline a new cosmic video script",
      titleAr: "خطط لنص فيديو فلكي مذهل",
      instructions: "Navigate to the AI Shorts Creator, generate an idea based on any cosmic topic, and click 'Save Idea' to store it in your archives.",
      instructionsAr: "انتقل إلى منشئ الفيديوهات القصيرة بالذكاء الاصطناعي، وولّد فكرة فلكية جديدة، ثم اضغط على 'حفظ الفكرة' لتخزينها.",
      targetTab: "creator",
      targetTabName: "AI Shorts Creator",
      targetTabNameAr: "منشئ الفيديوهات",
      rewardCoins: 15.00,
      rewardXP: 50
    }
  ];

  const [activeQuest, setActiveQuest] = useState<any>(() => {
    try {
      const storedId = localStorage.getItem("hagar_active_quest_id") || "quest_1";
      return QUESTS.find(q => q.id === storedId) || QUESTS[0];
    } catch {
      return QUESTS[0];
    }
  });

  const [isQuestCompleted, setIsQuestCompleted] = useState<boolean>(() => {
    try {
      return localStorage.getItem("hagar_active_quest_completed") === "true";
    } catch {
      return false;
    }
  });

  const handleRerollQuest = () => {
    const currentIndex = QUESTS.findIndex(q => q.id === activeQuest.id);
    const nextIndex = (currentIndex + 1) % QUESTS.length;
    const nextQuest = QUESTS[nextIndex];
    
    setActiveQuest(nextQuest);
    setIsQuestCompleted(false);
    
    try {
      localStorage.setItem("hagar_active_quest_id", nextQuest.id);
      localStorage.setItem("hagar_active_quest_completed", "false");
    } catch (e) {
      console.error(e);
    }
  };

  const completeActiveQuest = (quest: any) => {
    try {
      localStorage.setItem("hagar_active_quest_completed", "true");
      setIsQuestCompleted(true);

      // 1. Reward Coins (Simulated Ad Revenue)
      const storedCoins = localStorage.getItem("ad_simulation_revenue");
      const currentCoins = storedCoins ? parseFloat(storedCoins) : 108.60;
      const nextCoins = Number((currentCoins + quest.rewardCoins).toFixed(2));
      localStorage.setItem("ad_simulation_revenue", nextCoins.toString());

      // 2. Reward Experience Points (XP)
      const storedStats = localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalTriviaCorrect":0,"totalIdeasGenerated":0}';
      const statsObj = JSON.parse(storedStats);
      statsObj.questPoints = (statsObj.questPoints || 0) + quest.rewardXP;
      localStorage.setItem("hagar_user_stats", JSON.stringify(statsObj));

      // 3. Dispatch global stats event to trigger immediate visual sync
      window.dispatchEvent(new Event("hagar_stats_updated"));

      // 4. Trigger success toast notification!
      const title = isAr ? "🏆 اكتملت المهمة اليومية الكونية!" : "🏆 Daily Cosmic Quest Completed!";
      const message = isAr
        ? `لقد أتممت بنجاح مهمة: "${quest.titleAr}". لقد كسبت $${quest.rewardCoins.toFixed(2)} عملات محاكاة و +${quest.rewardXP} نقطة خبرة!`
        : `You completed "${quest.title}". You earned $${quest.rewardCoins.toFixed(2)} simulated coins and +${quest.rewardXP} XP!`;
      
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { title, message, type: "success" }
        })
      );
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    const handleQuestProgress = (event: Event) => {
      const customEvent = event as CustomEvent<{ type: string }>;
      if (!customEvent.detail) return;
      
      const currentQuestId = localStorage.getItem("hagar_active_quest_id") || "quest_1";
      const questCompleted = localStorage.getItem("hagar_active_quest_completed") === "true";
      
      if (questCompleted) return;

      const activeQ = QUESTS.find(q => q.id === currentQuestId) || QUESTS[0];
      
      if (customEvent.detail.type === activeQ.type) {
        completeActiveQuest(activeQ);
      }
    };

    window.addEventListener("hagar_quest_progress", handleQuestProgress);
    return () => {
      window.removeEventListener("hagar_quest_progress", handleQuestProgress);
    };
  }, [activeQuest]);

  const getLocalDateString = (date = new Date()) => {
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60 * 1000);
    return localDate.toISOString().split("T")[0];
  };

  const getDaysDiff = (dateStr1: string, dateStr2: string) => {
    if (!dateStr1 || !dateStr2) return 0;
    const d1 = new Date(dateStr1 + "T00:00:00");
    const d2 = new Date(dateStr2 + "T00:00:00");
    const diffTime = d2.getTime() - d1.getTime();
    return Math.round(diffTime / (1000 * 60 * 60 * 24));
  };

  const updateStreakOnLoad = () => {
    try {
      const todayStr = getLocalDateString();
      const streakDataStr = localStorage.getItem("hagar_learning_streak");
      let streakData = streakDataStr ? JSON.parse(streakDataStr) : null;

      if (!streakData) {
        streakData = {
          currentStreak: 1,
          lastActiveDate: todayStr,
          highestStreak: 1,
          history: [todayStr]
        };
      } else {
        const lastDate = streakData.lastActiveDate;
        const diff = getDaysDiff(lastDate, todayStr);

        if (diff === 1) {
          // Yesterday! Streak continues
          streakData.currentStreak += 1;
          streakData.lastActiveDate = todayStr;
          if (!streakData.history.includes(todayStr)) {
            streakData.history.push(todayStr);
          }
          if (streakData.currentStreak > (streakData.highestStreak || 1)) {
            streakData.highestStreak = streakData.currentStreak;
          }
        } else if (diff > 1) {
          // Missed a day! Reset to 1
          streakData.currentStreak = 1;
          streakData.lastActiveDate = todayStr;
          if (!streakData.history.includes(todayStr)) {
            streakData.history.push(todayStr);
          }
        } else {
          // Same day or negative diff, make sure history has today
          if (!streakData.history.includes(todayStr)) {
            streakData.history.push(todayStr);
          }
        }
      }

      localStorage.setItem("hagar_learning_streak", JSON.stringify(streakData));
      setStreak(streakData);
    } catch (e) {
      console.error(e);
    }
  };

  const [favTopics, setFavTopics] = useState<{ topic: string; percentage: number; color: string }[]>([
    { topic: lang === "ar" ? "النسبية العامة والثقوب السوداء" : "General Relativity & Black Holes", percentage: 40, color: "bg-indigo-500" },
    { topic: lang === "ar" ? "ميكانيكا الكم والتشابك" : "Quantum Spookiness", percentage: 30, color: "bg-cyan-500" },
    { topic: lang === "ar" ? "الفيزياء الكلاسيكية والحركة" : "Classical Kinematics", percentage: 20, color: "bg-teal-500" },
    { topic: lang === "ar" ? "علم الكونيات والاتساع" : "Cosmic Inflation", percentage: 10, color: "bg-purple-500" },
  ]);

  const [activities, setActivities] = useState<{ title: string; desc: string; date: string }[]>([]);

  const t = translations[lang];
  const isAr = lang === "ar";

  const getWeekDays = () => {
    const current = new Date();
    const day = current.getDay();
    // Adjust so Monday is 0, Sunday is 6
    const distanceToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(current);
    monday.setDate(current.getDate() + distanceToMonday);

    const days = [];
    const daysShortEN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const daysShortAR = ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"];

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dateStr = getLocalDateString(d);
      days.push({
        dateStr,
        label: isAr ? daysShortAR[i] : daysShortEN[i],
        isToday: dateStr === getLocalDateString(),
      });
    }
    return days;
  };

  const loadStats = () => {
    try {
      // Load saved ideas count
      const storedSaved = JSON.parse(localStorage.getItem("hagar_saved_ideas") || "[]");
      
      // Load general stats
      const storedStats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      
      // Load simulated earnings (from monetize tab simulator, key: ad_simulation_revenue)
      const storedEarnings = localStorage.getItem("ad_simulation_revenue") || "0.00";
      
      // Check connected platforms count
      const ig = localStorage.getItem("hagar_ig_account");
      const tt = localStorage.getItem("hagar_tt_account");
      let activeChannelsCount = 0;
      if (ig) activeChannelsCount++;
      if (tt) activeChannelsCount++;

      setStats({
        ideasGenerated: Math.max(storedStats.totalIdeasGenerated || 0, storedSaved.length),
        ideasSaved: storedSaved.length,
        calculations: storedStats.totalCalculations || 0,
        simulatedEarnings: parseFloat(storedEarnings).toFixed(2),
        connectedChannels: activeChannelsCount
      });

      // Compose interactive activity logs
      const logs: any[] = [];
      if (storedSaved.length > 0) {
        logs.push({
          title: isAr ? "تم حفظ سيناريو فيديو" : "Saved Video Script",
          desc: isAr ? `تم حفظ الفيديو "${storedSaved[0]?.idea?.title || ""}"` : `Saved script "${storedSaved[0]?.idea?.title || ""}"`,
          date: isAr ? "مؤخراً" : "Recent"
        });
      }
      if (storedStats.totalCalculations > 0) {
        logs.push({
          title: isAr ? "عمليات حسابية جديدة" : "New Theoretical Run",
          desc: isAr ? "تم تشغيل حاسبة الجاذبية والميكانيكا الرياضية" : "Evaluated kinematics or relative constants.",
          date: isAr ? "مؤخراً" : "Recent"
        });
      }
      if (activeChannelsCount > 0) {
        logs.push({
          title: isAr ? "ربط منصات التواصل" : "Active Grid Sync",
          desc: isAr ? "قناة تواصل اجتماعي واحدة أو أكثر متصلة وجاهزة للبث" : "Ready to share content ideas automatically.",
          date: isAr ? "نشط" : "Active"
        });
      }
      setActivities(logs);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadStats();
    updateStreakOnLoad();
    
    const handleStreakUpdate = () => {
      try {
        const stored = localStorage.getItem("hagar_learning_streak");
        if (stored) {
          setStreak(JSON.parse(stored));
        }
      } catch (e) {
        console.error(e);
      }
    };

    const handlePhysicsStreakUpdate = () => {
      setPhysicsStreak(getPhysicsStreak());
    };

    // Listen to statistics update events
    window.addEventListener("hagar_stats_updated", loadStats);
    window.addEventListener("hagar_saved_ideas_updated", loadStats);
    window.addEventListener("hagar_profile_updated", loadStats);
    window.addEventListener("hagar_streak_updated", handleStreakUpdate);
    window.addEventListener("hagar_streak_updated", handlePhysicsStreakUpdate);
    window.addEventListener("hagar_stats_updated", handlePhysicsStreakUpdate);
    return () => {
      window.removeEventListener("hagar_stats_updated", loadStats);
      window.removeEventListener("hagar_saved_ideas_updated", loadStats);
      window.removeEventListener("hagar_profile_updated", loadStats);
      window.removeEventListener("hagar_streak_updated", handleStreakUpdate);
      window.removeEventListener("hagar_streak_updated", handlePhysicsStreakUpdate);
      window.removeEventListener("hagar_stats_updated", handlePhysicsStreakUpdate);
    };
  }, []);

  const handleSimulateMetric = (metric: "ideas" | "calculations") => {
    try {
      const storedStats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      if (metric === "ideas") {
        storedStats.totalIdeasGenerated = (storedStats.totalIdeasGenerated || 0) + 1;
      } else {
        storedStats.totalCalculations = (storedStats.totalCalculations || 0) + 1;
      }
      localStorage.setItem("hagar_user_stats", JSON.stringify(storedStats));
      window.dispatchEvent(new Event("hagar_stats_updated"));
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetMetrics = () => {
    try {
      const storedStats = { totalCalculations: 0, totalIdeasGenerated: 0, feedbackSubmitted: 0 };
      localStorage.setItem("hagar_user_stats", JSON.stringify(storedStats));
      window.dispatchEvent(new Event("hagar_stats_updated"));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSimulateNextDay = () => {
    try {
      const todayStr = getLocalDateString();
      const streakDataStr = localStorage.getItem("hagar_learning_streak");
      let streakData = streakDataStr ? JSON.parse(streakDataStr) : {
        currentStreak: 0,
        lastActiveDate: "",
        highestStreak: 0,
        history: []
      };

      // Calculate a simulated next day date string based on last active date or today
      let baseDate = new Date();
      if (streakData.lastActiveDate) {
        baseDate = new Date(streakData.lastActiveDate + "T12:00:00");
      }
      baseDate.setDate(baseDate.getDate() + 1);
      const nextDayStr = getLocalDateString(baseDate);

      const newStreak = (streakData.currentStreak || 0) + 1;
      const newHighest = Math.max(streakData.highestStreak || 1, newStreak);
      
      const newHistory = [...(streakData.history || [])];
      if (!newHistory.includes(nextDayStr)) {
        newHistory.push(nextDayStr);
      }

      const updatedData = {
        currentStreak: newStreak,
        lastActiveDate: nextDayStr,
        highestStreak: newHighest,
        history: newHistory
      };

      localStorage.setItem("hagar_learning_streak", JSON.stringify(updatedData));
      setStreak(updatedData);
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetStreak = () => {
    try {
      const todayStr = getLocalDateString();
      const resetData = {
        currentStreak: 1,
        lastActiveDate: todayStr,
        highestStreak: 1,
        history: [todayStr]
      };
      localStorage.setItem("hagar_learning_streak", JSON.stringify(resetData));
      setStreak(resetData);
    } catch (e) {
      console.error(e);
    }
  };

  const badgesList = [
    {
      id: "spark",
      title: isAr ? "أول شرارة كونية" : "Cosmic Spark",
      desc: isAr ? "أطلق أول فكرة لمشروع فيديو فلكي مذهل." : "Generate your first mind-blowing space video idea.",
      metric: "ideas" as const,
      target: 1,
      icon: Sparkles,
      color: "text-yellow-400 bg-yellow-950/25 border-yellow-500/25 text-yellow-300",
      progressColor: "bg-yellow-500",
      glow: "hover:shadow-yellow-500/10 hover:border-yellow-500/50"
    },
    {
      id: "nebula",
      title: isAr ? "كاتب السدم الكونية" : "Nebula Writer",
      desc: isAr ? "أنتج 5 أفكار متميزة من نصوص الفيديوهات العميقة." : "Generate 5 distinct deep space script ideas.",
      metric: "ideas" as const,
      target: 5,
      icon: Bookmark,
      color: "text-cyan-400 bg-cyan-950/25 border-cyan-500/25 text-cyan-300",
      progressColor: "bg-cyan-500",
      glow: "hover:shadow-cyan-500/10 hover:border-cyan-500/50"
    },
    {
      id: "supernova",
      title: isAr ? "مخرج المستعر الأعظم" : "Supernova Director",
      desc: isAr ? "قم بصياغة 15 فكرة لتهيئة قناتك للانتشار الفيروسي!" : "Draft 15 custom script ideas to prime your viral channel.",
      metric: "ideas" as const,
      target: 15,
      icon: Video,
      color: "text-pink-400 bg-pink-950/25 border-pink-500/25 text-pink-300",
      progressColor: "bg-pink-500",
      glow: "hover:shadow-pink-500/10 hover:border-pink-500/50"
    },
    {
      id: "quantum",
      title: isAr ? "مبتدئ الكوانتم" : "Quantum Novice",
      desc: isAr ? "قم بإجراء عملية حسابية فيزيائية أولية واحدة بنجاح." : "Successfully run your first relativistic physics calculation.",
      metric: "calculations" as const,
      target: 1,
      icon: Cpu,
      color: "text-indigo-400 bg-indigo-950/25 border-indigo-500/25 text-indigo-300",
      progressColor: "bg-indigo-500",
      glow: "hover:shadow-indigo-500/10 hover:border-indigo-500/50"
    },
    {
      id: "gravity",
      title: isAr ? "محلل قوى الجاذبية" : "Gravity Analyst",
      desc: isAr ? "قم بحل 5 معادلات فلكية أو حركية معقدة." : "Evaluate 5 complex gravitational or kinematics equations.",
      metric: "calculations" as const,
      target: 5,
      icon: Activity,
      color: "text-emerald-400 bg-emerald-950/25 border-emerald-500/25 text-emerald-300",
      progressColor: "bg-emerald-500",
      glow: "hover:shadow-emerald-500/10 hover:border-emerald-500/50"
    },
    {
      id: "astrophysics",
      title: isAr ? "أستاذ الفيزياء الفلكية" : "Astrophysics Master",
      desc: isAr ? "قم بحل 15 معادلة ونظام رياضي في المختبر الكوني." : "Solve 15 advanced astrophysics equations in the lab.",
      metric: "calculations" as const,
      target: 15,
      icon: Award,
      color: "text-purple-400 bg-purple-950/25 border-purple-500/25 text-purple-300",
      progressColor: "bg-purple-500",
      glow: "hover:shadow-purple-500/10 hover:border-purple-500/50"
    }
  ];

  return (
    <div className="space-y-6" id="creator-dashboard" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-indigo-400" />
            <span>{t.tabCreatorDashboard}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            {isAr
              ? "لوحة إحصائيات عامة لمشاهدة أدائك في حل الحسابات، وإنتاج نصوص الفيديوهات القصيرة، وتتبع نمو أرباحك الإعلانية المحاكاة."
              : "A central dashboard monitoring calculation frequencies, short script generations, and active sandbox ad revenue streams."}
          </p>
        </div>

        {/* Daily Physics Streak Badge */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-amber-950/40 to-orange-950/40 p-3 rounded-2xl border border-amber-500/20 shadow-lg shadow-amber-500/5 self-start sm:self-center">
          <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500 animate-pulse">
            <Flame className="w-5 h-5 fill-amber-500/20" />
          </div>
          <div>
            <div className="text-[10px] text-amber-400 uppercase font-mono tracking-wider font-bold">
              {isAr ? "سلسلة حلول الفيزياء اليومية" : "Daily Physics Streak"}
            </div>
            <div className="text-sm font-mono font-bold text-white flex items-baseline gap-1">
              <span className="text-xl text-amber-400">{physicsStreak}</span>
              <span className="text-xs text-slate-400">{isAr ? "أيام متتالية" : "consecutive days"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Core Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        {/* Total Generated */}
        <div className="cosmic-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono">{t.dashTotalIdeas}</span>
            <h3 className="text-2xl font-mono font-bold text-white">{stats.ideasGenerated}</h3>
          </div>
          <div className="p-3 bg-indigo-950/40 rounded-xl text-indigo-400 border border-indigo-500/10">
            <Video className="w-5 h-5" />
          </div>
        </div>

        {/* Saved Scripts */}
        <div className="cosmic-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono">{t.dashSavedIdeas}</span>
            <h3 className="text-2xl font-mono font-bold text-emerald-400">{stats.ideasSaved}</h3>
          </div>
          <div className="p-3 bg-emerald-950/40 rounded-xl text-emerald-400 border border-emerald-500/10">
            <Bookmark className="w-5 h-5" />
          </div>
        </div>

        {/* Simulated Wallet */}
        <div className="cosmic-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono">{t.simulatedWallet}</span>
            <h3 className="text-2xl font-mono font-bold text-cyan-400">${stats.simulatedEarnings}</h3>
          </div>
          <div className="p-3 bg-cyan-950/40 rounded-xl text-cyan-400 border border-cyan-500/10">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        {/* Connected social integration */}
        <div className="cosmic-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono">{t.dashConnectedIntegrations}</span>
            <h3 className="text-2xl font-mono font-bold text-pink-400">{stats.connectedChannels} / 2</h3>
          </div>
          <div className="p-3 bg-pink-950/40 rounded-xl text-pink-400 border border-pink-500/10">
            <Smartphone className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Daily Quest Widget */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-5 text-left relative overflow-hidden" id="daily-quest-panel">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-5">
          <div className="space-y-1.5 flex-1">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-400 animate-pulse" />
              <span>{isAr ? "المهمة اليومية الكونية" : "Daily Cosmic Quest"}</span>
            </h3>
            <p className="text-[11.5px] text-slate-400 max-w-2xl leading-relaxed">
              {isAr
                ? "أكمل التحدي الفيزيائي اليومي للحصول على نقاط خبرة وعملات معدنية محاكاة لزيادة نمو قناتك الكونية!"
                : "Complete your assigned physics challenge today to secure virtual coins and experience points for channel growth!"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!isQuestCompleted && (
              <button
                onClick={handleRerollQuest}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 rounded-xl border border-slate-800 text-[10.5px] font-mono flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 font-sans"
                title={isAr ? "تغيير المهمة الحالية" : "Skip or cycle to the next daily physics quest"}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? "تغيير المهمة" : "Reroll Quest"}</span>
              </button>
            )}
            <button
              onClick={() => completeActiveQuest(activeQuest)}
              disabled={isQuestCompleted}
              className={`px-3 py-1.5 text-[10.5px] font-mono font-bold rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                isQuestCompleted
                  ? "bg-emerald-950/20 text-emerald-500 border-emerald-500/20 cursor-not-allowed"
                  : "bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300 border-indigo-500/20 active:scale-95"
              }`}
              title={isAr ? "محاكاة إنجاز المهمة" : "Simulate completion of current quest"}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isQuestCompleted ? (isAr ? "مكتملة!" : "Completed!") : (isAr ? "محاكاة الإنجاز" : "Simulate Complete")}</span>
            </button>
          </div>
        </div>

        {/* Quest Challenge Details Box */}
        <div className={`p-5 rounded-2xl border transition-all ${
          isQuestCompleted
            ? "bg-emerald-950/5 border-emerald-500/20"
            : "bg-slate-950/40 border-slate-850"
        }`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase font-bold border ${
                  isQuestCompleted
                    ? "bg-emerald-950 text-emerald-400 border-emerald-500/20"
                    : "bg-indigo-950 text-indigo-400 border-indigo-500/20"
                }`}>
                  {isQuestCompleted ? (isAr ? "تم النجاح" : "Victory") : (isAr ? "نشط" : "Active Challenge")}
                </span>
                <span className="text-[10.5px] font-mono text-slate-500 font-sans">
                  {isAr ? "مطلوب في:" : "Location:"} <span className="text-cyan-400 font-semibold">{isAr ? activeQuest.targetTabNameAr : activeQuest.targetTabName}</span>
                </span>
              </div>

              <h4 className={`text-lg font-bold font-sans ${isQuestCompleted ? "text-slate-400 line-through" : "text-white"}`}>
                {isAr ? activeQuest.titleAr : activeQuest.title}
              </h4>

              <p className="text-xs text-slate-400 leading-relaxed max-w-3xl font-sans">
                {isAr ? activeQuest.instructionsAr : activeQuest.instructions}
              </p>
            </div>

            {/* Rewards Card */}
            <div className="flex flex-row md:flex-col gap-3 shrink-0 justify-between items-center md:items-stretch min-w-[140px] md:border-l md:border-slate-800 md:pl-6">
              <div className="text-[10px] font-mono text-slate-500 uppercase md:text-center block">
                {isAr ? "مكافآت المهمة:" : "Quest Rewards:"}
              </div>
              
              <div className="flex items-center gap-4 md:justify-center">
                <div className="flex items-center gap-1.5" title="Simulated Coins">
                  <span className="text-sm font-extrabold text-amber-400 font-mono">+${activeQuest.rewardCoins.toFixed(2)}</span>
                  <span className="text-[10px] text-slate-500 font-mono font-sans">{isAr ? "عملة" : "Coins"}</span>
                </div>
                <div className="flex items-center gap-1.5" title="Experience Points">
                  <span className="text-sm font-extrabold text-purple-400 font-mono">+{activeQuest.rewardXP}</span>
                  <span className="text-[10px] text-slate-500 font-mono">XP</span>
                </div>
              </div>

              {!isQuestCompleted ? (
                <button
                  onClick={() => onNavigate(activeQuest.targetTab)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold font-sans rounded-xl transition-all shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer w-full md:w-auto"
                >
                  <span>{isAr ? "انطلق للمهمة" : "Launch Mission"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="flex items-center justify-center gap-1.5 py-1.5 text-emerald-400 font-bold font-sans text-xs">
                  <Check className="w-4 h-4" />
                  <span>{isAr ? "تم الحصول على الجوائز" : "Rewards Claimed"}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Learning Streak Widget */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-5 text-left relative overflow-hidden" id="daily-learning-streak-panel">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-900 pb-5">
          <div className="space-y-1.5 flex-1">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500 animate-bounce" />
              <span>{isAr ? "سلسلة التعلّم اليومية" : "Daily Learning Streak"}</span>
            </h3>
            <p className="text-[11.5px] text-slate-400 max-w-2xl leading-relaxed">
              {isAr
                ? "حافظ على استمرارية تعلّمك اليومي بالفيزياء وصناعة المحتوى لتنشيط المفاعلات الفلكية والحصول على أوسمة تميّز."
                : "Consistently explore physics and plan daily scripts to maintain your continuous cosmic fusion active."}
            </p>
          </div>

          {/* Interactive Simulation Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase block mr-1">
              {isAr ? "تعديل السلسلة:" : "Control Streak:"}
            </span>
            <button
              onClick={handleSimulateNextDay}
              className="px-3 py-1.5 bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 rounded-xl border border-amber-500/20 text-[10.5px] font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 font-sans"
              title={isAr ? "محاكاة الانتقال لليوم التالي" : "Simulate passing to tomorrow (+1 day consecutive)"}
            >
              <Plus className="w-3.5 h-3.5 text-amber-300" />
              <span>{isAr ? "محاكاة اليوم التالي (+1)" : "Simulate Next Day (+1)"}</span>
            </button>
            <button
              onClick={handleResetStreak}
              className="p-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-red-400 rounded-xl border border-slate-800 cursor-pointer transition-all active:scale-95"
              title={isAr ? "إعادة ضبط السلسلة" : "Reset streak"}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Active Flame Indicator */}
          <div className="lg:col-span-5 flex items-center gap-5 p-4 bg-slate-950/40 rounded-xl border border-slate-900/60 relative overflow-hidden">
            {/* Pulsing glow background for active streak */}
            {streak.currentStreak > 0 && (
              <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 to-transparent pointer-events-none" />
            )}
            
            <motion.div
              animate={streak.currentStreak > 0 ? { scale: [1, 1.1, 1], rotate: [0, 2, -2, 0] } : { scale: 1 }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className={`p-3.5 rounded-2xl shrink-0 transition-all ${
                streak.currentStreak > 0
                  ? "bg-amber-500/10 text-amber-500 border border-amber-500/30 shadow-lg shadow-amber-500/5"
                  : "bg-slate-900 text-slate-600 border border-slate-800"
              }`}
            >
              <Flame className="w-8 h-8" />
            </motion.div>

            <div className="space-y-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-mono font-black text-white">{streak.currentStreak}</span>
                <span className="text-xs font-semibold text-slate-400">
                  {isAr ? "أيام متتالية" : "consecutive days"}
                </span>
              </div>
              
              <p className="text-[11px] leading-snug">
                {streak.currentStreak > 0 ? (
                  <span className="text-amber-400 font-medium flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300 animate-spin" />
                    {isAr ? "سلسلة نشطة! ذكاؤك الكوني يتضاعف." : "Streak Active! Your space intellect is fusing."}
                  </span>
                ) : (
                  <span className="text-slate-500">
                    {isAr ? "زرنا غداً لمواصلة وتنشيط السلسلة." : "Visit tomorrow to keep the flame burning."}
                  </span>
                )}
              </p>
              <div className="text-[9.5px] text-slate-500 font-mono">
                {isAr ? "الرقم القياسي:" : "Personal Best:"} {streak.highestStreak || streak.currentStreak || 1} {isAr ? "أيام" : "days"}
              </div>
            </div>
          </div>

          {/* Weekly Status Indicator */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex justify-between items-center text-[11px] font-mono">
              <span className="text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>{isAr ? "سجل النشاط الأسبوعي الحالي" : "Current Weekly Log"}</span>
              </span>
              <span className="text-slate-500">
                {isAr ? "النطاق الزمني الحالي" : "Monday to Sunday"}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {getWeekDays().map((day) => {
                const isActive = streak.history?.includes(day.dateStr);
                return (
                  <div
                    key={day.dateStr}
                    className={`p-2 rounded-xl flex flex-col items-center justify-between gap-1.5 transition-all text-center relative ${
                      day.isToday
                        ? "bg-indigo-950/20 border-indigo-500/30 border shadow-md"
                        : "bg-slate-950/60 border border-slate-900"
                    }`}
                  >
                    <span className={`text-[9px] font-mono ${day.isToday ? "text-indigo-400 font-bold" : "text-slate-500"}`}>
                      {day.label}
                    </span>

                    {isActive ? (
                      <motion.div
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        className="p-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      >
                        <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400/20" />
                      </motion.div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border border-dashed border-slate-800 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                      </div>
                    )}

                    {day.isToday && (
                      <span className="absolute -bottom-1 text-[7px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1 rounded-full scale-90">
                        {isAr ? "اليوم" : "NOW"}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Content Goal Setting & Progress Tracker */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-5 text-left relative overflow-hidden" id="content-goal-panel">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-full blur-2xl pointer-events-none" />
        
        {/* Header section with Target Icon */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-900 pb-5">
          <div className="space-y-1.5 flex-1">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400 animate-pulse" />
              <span>{isAr ? "هدف المحتوى الأسبوعي" : "Weekly Content Goal"}</span>
            </h3>
            <p className="text-[11.5px] text-slate-400 max-w-2xl leading-relaxed">
              {isAr
                ? "حدد عدد الفيديوهات الفلكية التي تريد إنتاجها هذا الأسبوع وتابع مدى قربك من تحقيق هدفك بنجاح."
                : "Define how many cosmic videos you want to produce this week and monitor your trajectory toward success."}
            </p>
          </div>

          {/* Interactive controls to set/adjust goal */}
          <div className="flex items-center gap-3 bg-slate-950/60 px-3.5 py-2 rounded-xl border border-slate-900">
            <span className="text-[10.5px] font-semibold text-slate-400 uppercase tracking-wider">
              {isAr ? "تحديد الهدف الأسبوعي:" : "Set Weekly Goal:"}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleUpdateGoal(weeklyGoal - 1)}
                disabled={weeklyGoal <= 1}
                className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-40 rounded-lg border border-slate-800 transition-all cursor-pointer active:scale-95"
                title={isAr ? "تقليل الهدف" : "Decrease Goal"}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-mono font-bold text-cyan-400 w-6 text-center">{weeklyGoal}</span>
              <button
                onClick={() => handleUpdateGoal(weeklyGoal + 1)}
                disabled={weeklyGoal >= 20}
                className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-40 rounded-lg border border-slate-800 transition-all cursor-pointer active:scale-95"
                title={isAr ? "زيادة الهدف" : "Increase Goal"}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Progress and Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Progress Overview Panel */}
          <div className="lg:col-span-5 flex items-center gap-5 p-4 bg-slate-950/40 rounded-xl border border-slate-900/60 relative overflow-hidden">
            {weeklyProgress >= weeklyGoal && (
              <div className="absolute inset-0 bg-radial-gradient from-emerald-500/5 to-transparent pointer-events-none" />
            )}

            <motion.div
              animate={weeklyProgress >= weeklyGoal ? { scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] } : {}}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className={`p-3.5 rounded-2xl shrink-0 transition-all ${
                weeklyProgress >= weeklyGoal
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-lg shadow-emerald-500/5"
                  : "bg-slate-900 text-slate-400 border border-slate-800"
              }`}
            >
              {weeklyProgress >= weeklyGoal ? (
                <Trophy className="w-8 h-8 text-emerald-400 animate-pulse" />
              ) : (
                <Video className="w-8 h-8 text-cyan-400" />
              )}
            </motion.div>

            <div className="space-y-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-mono font-black text-white">{weeklyProgress}</span>
                <span className="text-xs text-slate-500">/</span>
                <span className="text-xl font-mono font-bold text-slate-400">{weeklyGoal}</span>
                <span className="text-xs font-semibold text-slate-400">
                  {isAr ? "فيديوهات" : "videos"}
                </span>
              </div>
              
              <p className="text-[11px] leading-snug">
                {weeklyProgress >= weeklyGoal ? (
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    {isAr ? "تهانينا! حققت هدفك الأسبوعي الكامل." : "Splendid! Goal complete for this week."}
                  </span>
                ) : (
                  <span className="text-slate-400">
                    {isAr
                      ? `تبقت ${Math.max(0, weeklyGoal - weeklyProgress)} فيديوهات للوصول للهدف.`
                      : `${Math.max(0, weeklyGoal - weeklyProgress)} more videos needed to lock target.`}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Progress Bar Visualizer */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-slate-400">
                  {isAr ? "تقدّم الإنجاز الأسبوعي" : "Weekly Progress"}
                </span>
                <span className="font-bold text-cyan-400">
                  {Math.round((weeklyProgress / weeklyGoal) * 100)}%
                </span>
              </div>

              {/* Styled Interactive Progress Bar */}
              <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900/80 p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((weeklyProgress / weeklyGoal) * 100, 100)}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${
                    weeklyProgress >= weeklyGoal
                      ? "from-emerald-500 to-teal-400"
                      : "from-cyan-500 via-blue-500 to-indigo-500"
                  }`}
                />
              </div>
            </div>

            {/* Manual progress logging controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">
                {isAr ? "تسجيل تقدّم أسرع:" : "Log Progress:"}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleUpdateProgress(weeklyProgress - 1)}
                  disabled={weeklyProgress <= 0}
                  className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white disabled:opacity-40 rounded-xl border border-slate-800 text-[10px] font-mono cursor-pointer transition-all active:scale-95"
                >
                  {isAr ? "تراجع (-1)" : "Subtract (-1)"}
                </button>
                <button
                  onClick={() => handleUpdateProgress(weeklyProgress + 1)}
                  className="px-3 py-1.5 bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 rounded-xl border border-cyan-500/20 text-[10.5px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? "سجّل فيديو (+1)" : "Log Video (+1)"}</span>
                </button>
                <button
                  onClick={() => handleUpdateProgress(0)}
                  className="p-1.5 bg-slate-900 hover:bg-slate-850 text-slate-500 hover:text-red-400 rounded-xl border border-slate-800 cursor-pointer transition-all active:scale-95"
                  title={isAr ? "إعادة تعيين تقدّم الأسبوع" : "Reset weekly progress"}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Physics Leaderboard Section */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-5 text-left relative overflow-hidden" id="physics-leaderboard-section">
        <PhysicsLeaderboard lang={lang} />
      </div>

      {/* D3 Physics Formula Visualizer Component */}
      <FormulaGraphD3 lang={lang} />

      {/* Achievements & Cosmic Badges */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-5 text-left" id="creator-achievements">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
          <div className="space-y-1">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400 animate-pulse" />
              <span>{isAr ? "الأوسمة والإنجازات الكونية" : "Achievements & Cosmic Badges"}</span>
            </h3>
            <p className="text-[11.5px] text-slate-400 max-w-2xl leading-relaxed">
              {isAr
                ? "افتح الأوسمة الكونية المرموقة من خلال كتابة أفكار نصوص الفيديوهات وإجراء العمليات الحسابية المتقدمة للفيزياء الفلكية."
                : "Unlock prestigious cosmic badges by planning video ideas and solving advanced astrophysics calculations."}
            </p>
          </div>

          {/* Activity Simulation Hub */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase block mr-1 sm:text-right">
              {isAr ? "منصة المحاكاة:" : "Simulator:"}
            </span>
            <button
              onClick={() => handleSimulateMetric("ideas")}
              className="px-2.5 py-1.5 bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300 rounded-xl border border-indigo-500/10 text-[10.5px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95"
              title={isAr ? "محاكاة إضافة فكرة فيديو" : "Simulate video idea draft (+1)"}
            >
              <Plus className="w-3 h-3" />
              <span>{isAr ? "فكرة فيديو (+1)" : "Idea (+1)"}</span>
            </button>
            <button
              onClick={() => handleSimulateMetric("calculations")}
              className="px-2.5 py-1.5 bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 rounded-xl border border-emerald-500/10 text-[10.5px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95"
              title={isAr ? "محاكاة إجراء عملية حسابية" : "Simulate formula calculation (+1)"}
            >
              <Plus className="w-3 h-3" />
              <span>{isAr ? "حساب فيزيائي (+1)" : "Calc (+1)"}</span>
            </button>
            <button
              onClick={handleResetMetrics}
              className="p-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-red-400 rounded-xl border border-slate-800 cursor-pointer transition-all active:scale-95"
              title={isAr ? "إعادة تعيين إحصائيات التقدّم" : "Reset progress metrics to 0"}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badgesList.map((badge) => {
            const currentVal = badge.metric === "ideas" ? stats.ideasGenerated : stats.calculations;
            const isUnlocked = currentVal >= badge.target;
            const progressPercent = Math.min((currentVal / badge.target) * 100, 100);
            const BadgeIcon = badge.icon;

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between gap-4 relative overflow-hidden ${
                  isUnlocked
                    ? `bg-slate-900/40 border-slate-800 ${badge.glow} shadow-md`
                    : "bg-slate-950/20 border-slate-900/40 opacity-60"
                }`}
              >
                {/* Visual Glow Effect for Unlocked Badges */}
                {isUnlocked && (
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-xl pointer-events-none" />
                )}

                {/* Badge Header info */}
                <div className="flex gap-3.5 items-start">
                  <div
                    className={`p-2.5 rounded-xl border shrink-0 transition-all duration-500 ${
                      isUnlocked
                        ? badge.color
                        : "text-slate-600 bg-slate-950 border-slate-900"
                    }`}
                  >
                    <BadgeIcon className={`w-5 h-5 ${isUnlocked ? "animate-pulse" : ""}`} />
                  </div>

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <h4 className={`text-xs font-bold font-display leading-none truncate ${isUnlocked ? "text-slate-100" : "text-slate-500"}`}>
                        {badge.title}
                      </h4>
                      {isUnlocked ? (
                        <span className="inline-flex items-center text-[9px] font-bold font-mono px-1.5 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/10 uppercase tracking-wider shrink-0">
                          {isAr ? "مفتوح" : "UNLOCKED"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 text-[9px] font-bold font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-500 border border-slate-850 shrink-0">
                          <Lock className="w-2.5 h-2.5" />
                          <span>{isAr ? "مقفل" : "LOCKED"}</span>
                        </span>
                      )}
                    </div>
                    <p className={`text-[10.5px] leading-relaxed ${isUnlocked ? "text-slate-300" : "text-slate-500"}`}>
                      {badge.desc}
                    </p>
                  </div>
                </div>

                {/* Progress bar container */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-center text-[9px] font-mono">
                    <span className="text-slate-500">
                      {isAr ? "متطلب الإنجاز" : "Requirement"}: {badge.target} {badge.metric === "ideas" ? (isAr ? "فكرة" : "ideas") : (isAr ? "عملية" : "calcs")}
                    </span>
                    <span className={isUnlocked ? "text-emerald-400 font-bold" : "text-slate-400 font-medium"}>
                      {currentVal} / {badge.target}
                    </span>
                  </div>

                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        isUnlocked ? badge.progressColor : "bg-slate-850"
                      }`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        {/* Left Side: Topic Explored Distribution */}
        <div className="lg:col-span-7 cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>{t.dashExploreTopicsChart}</span>
          </h3>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            {isAr
              ? "مستويات تركيزك على المواضيع والعلوم الفيزيائية المختلفة أثناء كتابة نصوص الفيديو وإجراء الحسابات الكونية."
              : "Analytical view of physical field exploration based on simulated interactions and topics keyed."}
          </p>

          <div className="space-y-4 pt-2">
            {favTopics.map((topic, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs text-slate-300">
                  <span className="font-medium truncate pr-2">{topic.topic}</span>
                  <span className="font-mono text-cyan-400 font-semibold">{topic.percentage}%</span>
                </div>
                {/* Visual Bar representing percentages */}
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                  <div className={`h-full ${topic.color} rounded-full transition-all duration-1000`} style={{ width: `${topic.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-900 flex justify-between items-center text-xs text-slate-300">
              <span className="text-[10.5px] text-slate-400">{isAr ? "هل تريد التوسع في موضوع جديد؟" : "Want to expand scientific margins?"}</span>
              <button
                onClick={() => onNavigate?.("creator")}
                className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer transition-all"
              >
                <span>{isAr ? "ابدأ الكتابة الآن" : "Launch AI Creator"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Activity log logs */}
        <div className="lg:col-span-5 cosmic-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t.dashUsageHistory}</span>
            </h3>

            {activities.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <p className="text-xs text-slate-500">{isAr ? "لا توجد نشاطات مسجلة بعد" : "No recent telemetry."}</p>
                <p className="text-[10px] text-slate-600 max-w-xs mx-auto">
                  {isAr ? "جرّب استخدام الحاسبة الفيزيائية أو صانع السيناريو لحفظ السجلات هنا." : "Run calculators or create video kits to register logs."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {activities.map((act, index) => (
                  <div key={index} className="p-3.5 bg-slate-950 rounded-xl border border-slate-900 flex justify-between gap-3 text-xs items-start">
                    <div className="space-y-1 flex-1 min-w-0">
                      <strong className="text-slate-200 block truncate">{act.title}</strong>
                      <span className="text-[11px] text-slate-400 leading-normal block truncate">{act.desc}</span>
                    </div>
                    <span className="text-[9px] font-mono font-semibold bg-indigo-950/50 border border-indigo-500/20 px-2 py-0.5 rounded text-indigo-400 shrink-0">
                      {act.date}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-6">
            <div className="p-4 bg-gradient-to-r from-indigo-950/20 to-cyan-950/10 rounded-xl border border-indigo-500/10 text-left relative overflow-hidden">
              <Sparkles className="w-6 h-6 text-yellow-500/30 absolute top-2 right-2 animate-pulse" />
              <div className="space-y-1.5">
                <span className="text-[9px] text-indigo-400 font-bold uppercase font-mono tracking-wider block">{isAr ? "نصيحة المنشئ اليومية" : "Cosmic Creator Insight"}</span>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  {isAr
                    ? "الخوارزميات تعشق العناوين والمفارقات! كرر استخدام كلمات مثل 'سر سرعة الضوء' أو 'هل نعيش في ثقب أسود؟' في بداية الثواني الـ 3 الأولى من الفيديو للحصول على تماسك أعلى ومعدل بقاء أطول للمشاهد."
                    : "Social graphs favor high curiosity loops! Frame your first 3 seconds with absolute contrast (e.g., 'Spacetime on Jupiter is broken') to double visual retention metrics."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
