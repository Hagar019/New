import { showToast } from "../components/ToastNotification";

export interface Achievement {
  id: string;
  icon: string;
  title: {
    en: string;
    ar: string;
    ku_ba: string;
    ku_so: string;
  };
  description: {
    en: string;
    ar: string;
    ku_ba: string;
    ku_so: string;
  };
  badgeColor: string; // Tailwind bg/border classes
  glowColor: string; // Tailwind shadow/glow effect
  maxProgress: number;
  getProgress: (stats: any) => number;
  checkUnlocked: (stats: any) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_calc",
    icon: "Calculator",
    title: {
      en: "First Steps",
      ar: "خطوات أولى",
      ku_ba: "پێنگاڤێن دەستپێکێ",
      ku_so: "هەنگاوەکانی یەکەم"
    },
    description: {
      en: "Solve your first physics equation using the Cosmic Calculator.",
      ar: "حل أول معادلة فيزيائية باستخدام الحاسبة الكونية.",
      ku_ba: "ئێکەم هاوکێشا فیزیایی چارەسەر بکە ب حاسبا گەردوونی.",
      ku_so: "یەکەم هاوکێشەی فیزیایی چارەسەر بکە بە بەکارهێنانی حیساباتی گەردوونی."
    },
    badgeColor: "from-blue-500/20 to-indigo-500/10 border-indigo-500/30 text-indigo-400",
    glowColor: "shadow-indigo-500/20",
    maxProgress: 1,
    getProgress: (stats) => stats.totalCalculations,
    checkUnlocked: (stats) => stats.totalCalculations >= 1,
  },
  {
    id: "tenth_calc",
    icon: "Trophy",
    title: {
      en: "Cosmic Calculator",
      ar: "الحاسب الكوني",
      ku_ba: "حاسبا گەردوونی",
      ku_so: "حیساباتی گەردوونی"
    },
    description: {
      en: "Complete 10 physics calculations to achieve mathematical enlightenment.",
      ar: "أكمل 10 عمليات حسابية فيزيائية للوصول إلى الاستنارة الرياضية.",
      ku_ba: "١٠ حسايبێن فیزیایی تەواو بکە دا کو بگەهیە لێکتێگەهشتنا بیرکاری.",
      ku_so: "١٠ حیساباتی فیزیایی تەواو بکە بۆ بەدەستهێنانی ڕوونکردنەوەی بیرکاری."
    },
    badgeColor: "from-yellow-500/20 to-amber-500/10 border-amber-500/30 text-amber-400",
    glowColor: "shadow-amber-500/20",
    maxProgress: 10,
    getProgress: (stats) => stats.totalCalculations,
    checkUnlocked: (stats) => stats.totalCalculations >= 10,
  },
  {
    id: "first_idea",
    icon: "Lightbulb",
    title: {
      en: "Idea Spark",
      ar: "شرارة الأفكار",
      ku_ba: "پریسکا هزران",
      ku_so: "تریشقەی بیرۆکە"
    },
    description: {
      en: "Generate or save your first video script or creative idea.",
      ar: "قم بتوليد أو حفظ أول فكرة سيناريو أو محتوى إبداعي.",
      ku_ba: "ئێکەم هزر یان سکرین شۆتا دروستکراو پاشەکەفت بکە.",
      ku_so: "یەکەم بیرۆکەی سیناریۆ یان ناوەڕۆکی داهێنەرانە دروست بکە یان پاشەکەوتی بکە."
    },
    badgeColor: "from-purple-500/20 to-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-400",
    glowColor: "shadow-fuchsia-500/20",
    maxProgress: 1,
    getProgress: (stats) => stats.totalIdeasGenerated,
    checkUnlocked: (stats) => stats.totalIdeasGenerated >= 1,
  },
  {
    id: "first_video",
    icon: "Film",
    title: {
      en: "First Broadcast",
      ar: "البث الأول",
      ku_ba: "پەخشانێ ئێکێ",
      ku_so: "پەخشی یەکەم"
    },
    description: {
      en: "Compile and export your first video masterpiece in the editor.",
      ar: "قم بإنتاج وتصدير أول فيديو فني متكامل في محرر المونتاج.",
      ku_ba: "ئێکەم ڤیدیۆیا کۆمکرنا خۆ دروست بکە د ناڤ مۆنتاژێ دا.",
      ku_so: "یەکەم ڤیدیۆی هونەری یەکگرتوو بەرهەمبهێنە و بنێرە لە دەستکاریکەری مۆنتاژدا."
    },
    badgeColor: "from-cyan-500/20 to-teal-500/10 border-cyan-500/30 text-cyan-400",
    glowColor: "shadow-cyan-500/20",
    maxProgress: 1,
    getProgress: (stats) => stats.totalVideosExported,
    checkUnlocked: (stats) => stats.totalVideosExported >= 1,
  },
  {
    id: "high_earnings",
    icon: "DollarSign",
    title: {
      en: "Simulated Capitalist",
      ar: "الرأسمالي المحاكي",
      ku_ba: "سەرمایەدارێ دەستکرد",
      ku_so: "سەرمایەداری دەستکرد"
    },
    description: {
      en: "Reach $150 or more in simulated ad revenue earnings.",
      ar: "تجاوز حاجز 150$ من أرباح الإعلانات المحاكاة.",
      ku_ba: "بگەهە ١٥٠ دۆلاران یان زێدەتر ژ داهاتێ ڕیکلامێن دەستکرد.",
      ku_so: "بگە ڕادەی ١٥٠ دۆلار یان زیاتر لە داهاتی ڕیکلامی دەستکرد."
    },
    badgeColor: "from-emerald-500/20 to-green-500/10 border-emerald-500/30 text-emerald-400",
    glowColor: "shadow-emerald-500/20",
    maxProgress: 150,
    getProgress: (stats) => Math.floor(stats.totalEarnings),
    checkUnlocked: (stats) => stats.totalEarnings >= 150,
  },
  {
    id: "streak_master",
    icon: "Flame",
    title: {
      en: "Streak Pioneer",
      ar: "رائد الاستمرارية",
      ku_ba: "پێشەنگێ بەردەوامیێ",
      ku_so: "پێشەنگی بەردەوامی"
    },
    description: {
      en: "Maintain a 3-day physics solving streak using the simulator.",
      ar: "حافظ على سلسلة حل فيزيائية لمدة 3 أيام متتالية.",
      ku_ba: "بەردەوامییا ٣ ڕۆژان یا چارەسەرکرنا فیزیایێ بپارێزە.",
      ku_so: "بەردەوامیی ٣ ڕۆژ لەسەر یەک لە حیساباتی فیزیایی بپارێزە."
    },
    badgeColor: "from-red-500/20 to-orange-500/10 border-orange-500/30 text-orange-400",
    glowColor: "shadow-orange-500/20",
    maxProgress: 3,
    getProgress: (stats) => stats.currentStreak,
    checkUnlocked: (stats) => stats.currentStreak >= 3,
  },
  {
    id: "feedback_pilot",
    icon: "MessageSquare",
    title: {
      en: "Platform Architect",
      ar: "مهندس المنصة",
      ku_ba: "ئەندازیارێ پلاتفۆرمێ",
      ku_so: "ئەندازیاری سەکۆ"
    },
    description: {
      en: "Submit valuable feedback to improve our cosmic algorithms.",
      ar: "أرسل ملاحظاتك القيمة للمساعدة في تحسين خوارزمياتنا الكونية.",
      ku_ba: "پێشنیارێن خۆ یێن بهادار بنێرە بۆ باشترکرنا پلاتفۆرمێ.",
      ku_so: "پێشنیارە بەنرخەکانت بنێرە بۆ یارمەتیدان لە باشترکردنی خوارزمەیی گەردوونیمان."
    },
    badgeColor: "from-pink-500/20 to-rose-500/10 border-rose-500/30 text-rose-400",
    glowColor: "shadow-rose-500/20",
    maxProgress: 1,
    getProgress: (stats) => stats.feedbackSubmitted,
    checkUnlocked: (stats) => stats.feedbackSubmitted >= 1,
  }
];

export interface UnifiedStats {
  totalCalculations: number;
  totalIdeasGenerated: number;
  feedbackSubmitted: number;
  totalVideosExported: number;
  totalEarnings: number;
  currentStreak: number;
}

export function getUnifiedStats(): UnifiedStats {
  try {
    const statsObj = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
    const producedVids = JSON.parse(localStorage.getItem("hagar_produced_videos") || "[]");
    const earnings = parseFloat(localStorage.getItem("ad_simulation_revenue") || "108.60");
    
    // Get streak
    let streakCount = 0;
    const streakStored = localStorage.getItem("hagar_physics_streak");
    if (streakStored) {
      try {
        const parsed = JSON.parse(streakStored);
        streakCount = parsed.count || 0;
      } catch {}
    }

    return {
      totalCalculations: statsObj.totalCalculations || 0,
      totalIdeasGenerated: statsObj.totalIdeasGenerated || 0,
      feedbackSubmitted: statsObj.feedbackSubmitted || 0,
      totalVideosExported: producedVids.length,
      totalEarnings: earnings,
      currentStreak: streakCount
    };
  } catch (e) {
    console.error("Error fetching unified stats", e);
    return {
      totalCalculations: 0,
      totalIdeasGenerated: 0,
      feedbackSubmitted: 0,
      totalVideosExported: 0,
      totalEarnings: 108.60,
      currentStreak: 0
    };
  }
}

export function checkAchievements(): string[] {
  try {
    const stats = getUnifiedStats();
    const unlockedJson = localStorage.getItem("hagar_unlocked_achievements");
    const currentlyUnlocked: string[] = unlockedJson ? JSON.parse(unlockedJson) : [];
    
    const newlyUnlocked: string[] = [];
    
    for (const achievement of ACHIEVEMENTS) {
      if (!currentlyUnlocked.includes(achievement.id)) {
        if (achievement.checkUnlocked(stats)) {
          currentlyUnlocked.push(achievement.id);
          newlyUnlocked.push(achievement.id);
          
          // Determine language for toast
          const savedLang = localStorage.getItem("hagar_lang") || "en";
          let badgeTitle = achievement.title.en;
          let toastMessage = `You unlocked the "${achievement.title.en}" badge!`;
          let toastHeader = "🏆 New Badge Unlocked!";
          
          if (savedLang === "ar") {
            badgeTitle = achievement.title.ar;
            toastMessage = `لقد قمت بإلغاء قفل شارة "${achievement.title.ar}" الجديدة بنجاح!`;
            toastHeader = "🏆 شارة إنجاز جديدة!";
          } else if (savedLang === "ku_ba") {
            badgeTitle = achievement.title.ku_ba;
            toastMessage = `تە نیشانا "${achievement.title.ku_ba}" یا نوو ب دەست ڤە ئینا!`;
            toastHeader = "🏆 دەستکەفتەکێ نوو!";
          } else if (savedLang === "ku_so") {
            badgeTitle = achievement.title.ku_so;
            toastMessage = `تۆ نیشانەی "${achievement.title.ku_so}"ی نوێت بەدەستهێنا!`;
            toastHeader = "🏆 دەستکەوتێکی نوێ!";
          }
          
          // Trigger the beautiful quest toast notification
          showToast(toastMessage, toastHeader, "quest");
        }
      }
    }
    
    if (newlyUnlocked.length > 0) {
      localStorage.setItem("hagar_unlocked_achievements", JSON.stringify(currentlyUnlocked));
      window.dispatchEvent(new Event("hagar_achievements_updated"));
      // Emit physics confetti event
      window.dispatchEvent(new CustomEvent("hagar_physics_confetti", { detail: { type: "milestone" } }));
    }
    
    return currentlyUnlocked;
  } catch (e) {
    console.error("Error in checkAchievements", e);
    return [];
  }
}
