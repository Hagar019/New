import React, { useState, useEffect } from "react";
import {
  Trophy,
  Medal,
  Award,
  Zap,
  HelpCircle,
  Check,
  X,
  RefreshCw,
  User,
  Sparkles,
  TrendingUp,
  BrainCircuit,
  GraduationCap,
  Search
} from "lucide-react";
import { Language, translations } from "../translations";

interface PhysicsLeaderboardProps {
  lang?: Language;
}

interface Competitor {
  id: string;
  name: string;
  nameAr: string;
  avatar: string;
  calculations: number;
  triviaCorrect: number;
  score: number;
  title: string;
  titleAr: string;
  isUser?: boolean;
}

// Fixed set of legendary physicist competitors
const INITIAL_COMPETITORS: Competitor[] = [
  {
    id: "einstein",
    name: "Albert Einstein",
    nameAr: "ألبرت أينشتاين",
    avatar: "🪐",
    calculations: 18,
    triviaCorrect: 12,
    score: 570,
    title: "Grandmaster of Spacetime",
    titleAr: "سيد الزمكان الأكبر"
  },
  {
    id: "curie",
    name: "Marie Curie",
    nameAr: "ماري كوري",
    avatar: "🌌",
    calculations: 15,
    triviaCorrect: 11,
    score: 500,
    title: "Quantum Empress",
    titleAr: "إمبراطورة الكم"
  },
  {
    id: "newton",
    name: "Isaac Newton",
    nameAr: "إسحاق نيوتن",
    avatar: "🍎",
    calculations: 16,
    triviaCorrect: 9,
    score: 465,
    title: "Gravity Pioneer",
    titleAr: "رائد قوانين الجاذبية"
  },
  {
    id: "hawking",
    name: "Stephen Hawking",
    nameAr: "ستيفن هوكينغ",
    avatar: "🕳️",
    calculations: 12,
    triviaCorrect: 10,
    score: 430,
    title: "Black Hole Sentinel",
    titleAr: "حارس الثقوب السوداء"
  },
  {
    id: "tesla",
    name: "Nikola Tesla",
    nameAr: "نيكولا تسلا",
    avatar: "⚡",
    calculations: 14,
    triviaCorrect: 8,
    score: 410,
    title: "Resonance Architect",
    titleAr: "مهندس الرنين الكوني"
  },
  {
    id: "planck",
    name: "Max Planck",
    nameAr: "ماكس بلانك",
    avatar: "🧩",
    calculations: 13,
    triviaCorrect: 7,
    score: 370,
    title: "Quantum Constant Discoverer",
    titleAr: "مكتشف ثابت الكم"
  },
  {
    id: "schrodinger",
    name: "Erwin Schrödinger",
    nameAr: "إرفين شرودنغر",
    avatar: "🐈",
    calculations: 11,
    triviaCorrect: 8,
    score: 365,
    title: "Wave Mechanics Master",
    titleAr: "سيد ميكانيكا الموجات"
  },
  {
    id: "feynman",
    name: "Richard Feynman",
    nameAr: "ريتشارد فاينمان",
    avatar: "🎨",
    calculations: 12,
    triviaCorrect: 6,
    score: 330,
    title: "Path Integral Virtuoso",
    titleAr: "عازف مسارات التكامل"
  },
  {
    id: "bohr",
    name: "Niels Bohr",
    nameAr: "نيلز بور",
    avatar: "⚛️",
    calculations: 10,
    triviaCorrect: 7,
    score: 325,
    title: "Atomic Structure Pioneer",
    titleAr: "رائد البنية الذرية"
  },
  {
    id: "galileo",
    name: "Galileo Galilei",
    nameAr: "غاليليو غاليلي",
    avatar: "🔭",
    calculations: 9,
    triviaCorrect: 6,
    score: 285,
    title: "Observational Astronomer",
    titleAr: "مراقب النجوم والأقمار"
  },
  {
    id: "faraday",
    name: "Michael Faraday",
    nameAr: "مايكل فاراداي",
    avatar: "🧲",
    calculations: 8,
    triviaCorrect: 5,
    score: 245,
    title: "Induction Pioneer",
    titleAr: "رائد الحث الكهرومغناطيسي"
  },
  {
    id: "haytham",
    name: "Ibn al-Haytham",
    nameAr: "ابن الهيثم",
    avatar: "👁️",
    calculations: 7,
    triviaCorrect: 5,
    score: 230,
    title: "Father of modern Optics",
    titleAr: "مؤسس علم البصريات الحديث"
  }
];

// Trivia Questions pool
interface TriviaQuestion {
  question: string;
  questionAr: string;
  options: string[];
  optionsAr: string[];
  correctIdx: number;
  explanation: string;
  explanationAr: string;
}

const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    question: "What particle is proposed to carry the gravitational force in quantum field theories?",
    questionAr: "ما هو الجسيم المقترح لحمل قوة الجاذبية في نظريات المجال الكمي؟",
    options: ["Higgs Boson", "Graviton", "Gluon", "Gravitino"],
    optionsAr: ["بوزون هيغز", "الغرافيتون", "الغلوون", "الغرافيتينو"],
    correctIdx: 1,
    explanation: "The graviton is a hypothetical elementary particle that mediates the force of gravitation in the framework of quantum field theory.",
    explanationAr: "الغرافيتون هو جسيم أولي افتراضي ينقل قوة الجاذبية في إطار نظرية المجال الكمي."
  },
  {
    question: "According to Hawking, what happens to the mass of a black hole as it emits radiation?",
    questionAr: "وفقاً لستيفن هوكينغ، ماذا يحدث لكتلة الثقب الأسود عندما ينبعث منه إشعاع؟",
    options: ["It increases infinitely", "It remains constant", "It decreases and eventually evaporates", "It splits into two black holes"],
    optionsAr: ["تزداد إلى اللانهاية", "تبقى ثابتة تماماً", "تقل وتتبخر في النهاية", "ينقسم إلى ثقبين أسودين"],
    correctIdx: 2,
    explanation: "Hawking radiation reduces the mass and rotational energy of black holes, eventually leading to their complete evaporation.",
    explanationAr: "إشعاع هوكينغ يقلل من كتلة وطاقة دوران الثقوب السوداء، مما يؤدي في النهاية إلى تبخرها بالكامل."
  },
  {
    question: "What is the term for the boundary around a black hole from which nothing can escape?",
    questionAr: "ما هو المصطلح الذي يطلق على الحدود المحيطة بالثقب الأسود والتي لا يمكن لأي شيء الهروب منها؟",
    options: ["Schwarzschild Radius", "Singularity Plane", "Event Horizon", "Accretion Disk"],
    optionsAr: ["نصف قطر شوارزشيلد", "مستوى التفرد", "أفق الحدث", "القرص المزود"],
    correctIdx: 2,
    explanation: "The Event Horizon is the defining boundary around a black hole where the escape velocity exceeds the speed of light.",
    explanationAr: "أفق الحدث هو الحد الفاصل المحيط بالثقب الأسود حيث تتجاوز سرعة الإفلات سرعة الضوء."
  },
  {
    question: "Which of these stars has the highest density?",
    questionAr: "أي من هذه النجوم لديه أعلى كثافة؟",
    options: ["Red Giant", "White Dwarf", "Neutron Star", "Yellow Dwarf"],
    optionsAr: ["العملاق الأحمر", "القزم الأبيض", "النجم النيوتروني", "القزم الأصفر"],
    correctIdx: 2,
    explanation: "A neutron star is so dense that a single teaspoon of its material would weigh billions of tons on Earth.",
    explanationAr: "النجم النيوتروني ذو كثافة عالية جداً لدرجة أن ملعقة صغيرة من مادته تزن مليارات الأطنان على الأرض."
  },
  {
    question: "What does the 'c' stand for in Einstein's famous equation E = mc²?",
    questionAr: "ماذا يرمز الحرف 'c' في معادلة أينشتاين الشهيرة E = mc²؟",
    options: ["Cosmic constant", "Speed of light in vacuum", "Constant of gravitation", "Charge of electron"],
    optionsAr: ["الثابت الكوني", "سرعة الضوء في الفراغ", "ثابت الجاذبية", "شحنة الإلكترون"],
    correctIdx: 1,
    explanation: "The 'c' represents celeritas, the Latin word for swiftness, which is the physical constant for the speed of light.",
    explanationAr: "الحرف 'c' يرمز إلى كلمة celeritas اللاتينية وتعني السرعة، وهي الثابت الفيزيائي لسرعة الضوء."
  }
];

// Dynamic Badge Resolver based on Milestone Achievements
export function getCompetitorBadge(calculations: number, triviaCorrect: number, score: number) {
  if (calculations >= 15) {
    return {
      type: "gravity" as const,
      name: "Gravity Guru",
      nameAr: "معلم الجاذبية",
      desc: "Milestone Reached: 15+ Kinematics Calculations",
      descAr: "تم تحقيق الإنجاز: أكثر من 15 عملية حسابية حركية",
      bg: "bg-amber-500/10 hover:bg-amber-500/20",
      text: "text-amber-400",
      border: "border-amber-500/30",
      iconColor: "text-amber-400"
    };
  } else if (triviaCorrect >= 10) {
    return {
      type: "pioneer" as const,
      name: "Physics Pioneer",
      nameAr: "رائد الفيزياء",
      desc: "Milestone Reached: 10+ Trivia Answers",
      descAr: "تم تحقيق الإنجاز: أكثر من 10 إجابات صحيحة في التحدي",
      bg: "bg-purple-500/10 hover:bg-purple-500/20",
      text: "text-purple-400",
      border: "border-purple-500/30",
      iconColor: "text-purple-400"
    };
  } else if (score >= 300) {
    return {
      type: "quantum" as const,
      name: "Quantum Explorer",
      nameAr: "مكتشف الكم",
      desc: "Milestone Reached: 300+ Standing Points",
      descAr: "تم تحقيق الإنجاز: أكثر من 300 نقطة ترتيب كوني",
      bg: "bg-cyan-500/10 hover:bg-cyan-500/20",
      text: "text-cyan-400",
      border: "border-cyan-500/30",
      iconColor: "text-cyan-400"
    };
  } else {
    return {
      type: "apprentice" as const,
      name: "Apprentice Spark",
      nameAr: "شعلة مبتدئة",
      desc: "Embarking on the cosmic physics calculations journey",
      descAr: "بدأ رحلته في دراسة الحسابات الفيزيائية الكونية",
      bg: "bg-slate-500/10 hover:bg-slate-500/20",
      text: "text-slate-400",
      border: "border-slate-500/30",
      iconColor: "text-slate-400"
    };
  }
}

// Badge Icon helper using pre-imported Lucide icons
export function BadgeIcon({ type, className }: { type: "gravity" | "pioneer" | "quantum" | "apprentice"; className?: string }) {
  switch (type) {
    case "gravity":
      return <Zap className={className} />;
    case "pioneer":
      return <Award className={className} />;
    case "quantum":
      return <Sparkles className={className} />;
    case "apprentice":
      return <GraduationCap className={className} />;
  }
}

export default function PhysicsLeaderboard({ lang = "en" }: PhysicsLeaderboardProps) {
  const isAr = lang === "ar";
  const t = translations[lang];

  // User stats state
  const [userCalcs, setUserCalcs] = useState(0);
  const [userTrivia, setUserTrivia] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [userName, setUserName] = useState("Dr. Hagar Astro");
  const [competitors, setCompetitors] = useState<Competitor[]>([]);

  // Interactive Trivia States
  const [triviaActiveIdx, setTriviaActiveIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [triviaChecked, setTriviaChecked] = useState(false);
  const [triviaIsCorrect, setTriviaIsCorrect] = useState(false);
  const [triviaCompletedToday, setTriviaCompletedToday] = useState(false);
  const [triviaScore, setTriviaScore] = useState(0); // number of correct answers this session
  const [searchQuery, setSearchQuery] = useState("");

  // Load and calculate scores
  const loadLeaderboardData = () => {
    try {
      // 1. Get User Profile Name
      const storedProfile = localStorage.getItem("hagar_user_profile");
      let uName = "Dr. Hagar Astro";
      if (storedProfile) {
        const profileObj = JSON.parse(storedProfile);
        uName = profileObj.name || "Dr. Hagar Astro";
      }
      setUserName(uName);

      // 2. Get User Stats
      const storedStats = localStorage.getItem("hagar_user_stats");
      let calcs = 4; // defaults
      let trivia = 0;

      if (storedStats) {
        const statsObj = JSON.parse(storedStats);
        calcs = statsObj.totalCalculations || 0;
        trivia = statsObj.totalTriviaCorrect || 0;
      } else {
        // Set initial stats if not present
        const initStats = { totalCalculations: 4, totalTriviaCorrect: 0, totalIdeasGenerated: 1, feedbackSubmitted: 0 };
        localStorage.setItem("hagar_user_stats", JSON.stringify(initStats));
      }

      setUserCalcs(calcs);
      setUserTrivia(trivia);

      // Formula: 15 points per calculation + 25 points per correct trivia answer
      const score = calcs * 15 + trivia * 25;
      setUserScore(score);

      // 3. Load or initialize competitor scores to keep simulation persistent
      const storedCompetitors = localStorage.getItem("hagar_simulated_competitors");
      let compList = INITIAL_COMPETITORS;
      if (storedCompetitors) {
        compList = JSON.parse(storedCompetitors);
      } else {
        localStorage.setItem("hagar_simulated_competitors", JSON.stringify(INITIAL_COMPETITORS));
      }

      // Check if user completed trivia today
      const triviaDone = localStorage.getItem("hagar_trivia_done_today") === "true";
      setTriviaCompletedToday(triviaDone);

      // 4. Merge user into leaderboard list and sort
      const userLevelTitle = score >= 500 ? (isAr ? "سيد الزمكان الأكبر" : "Grandmaster of Spacetime")
                           : score >= 350 ? (isAr ? "مستكشف الكون النخبة" : "Elite Cosmic Voyager")
                           : score >= 150 ? (isAr ? "فيزيائي كمي واعد" : "Rising Quantum Physicist")
                           : (isAr ? "تلميذ الجاذبية المبتدئ" : "Gravity Apprentice");

      const userCompetitor: Competitor = {
        id: "current_user",
        name: uName + " (You)",
        nameAr: uName + " (أنت)",
        avatar: "🚀",
        calculations: calcs,
        triviaCorrect: trivia,
        score: score,
        title: userLevelTitle,
        titleAr: userLevelTitle,
        isUser: true
      };

      const sorted = [...compList, userCompetitor].sort((a, b) => b.score - a.score);
      setCompetitors(sorted);
    } catch (e) {
      console.error("Error loading leaderboard stats", e);
    }
  };

  useEffect(() => {
    loadLeaderboardData();

    // Listen for global updates
    window.addEventListener("hagar_stats_updated", loadLeaderboardData);
    window.addEventListener("hagar_profile_updated", loadLeaderboardData);

    return () => {
      window.removeEventListener("hagar_stats_updated", loadLeaderboardData);
      window.removeEventListener("hagar_profile_updated", loadLeaderboardData);
    };
  }, [lang, triviaCompletedToday]);

  // Simulate other players getting dynamic score updates (to make it a live game!)
  const handleSimulateCompetition = () => {
    try {
      const storedCompetitors = localStorage.getItem("hagar_simulated_competitors");
      let compList = storedCompetitors ? JSON.parse(storedCompetitors) : INITIAL_COMPETITORS;

      // Randomly boost 1 or 2 competitors
      compList = compList.map((comp: Competitor) => {
        if (Math.random() > 0.4) {
          const calcIncr = Math.floor(Math.random() * 2) + 1;
          const trivIncr = Math.floor(Math.random() * 2);
          const newCalcs = comp.calculations + calcIncr;
          const newTrivia = comp.triviaCorrect + trivIncr;
          const newScore = comp.score + (calcIncr * 15) + (trivIncr * 25);
          return {
            ...comp,
            calculations: newCalcs,
            triviaCorrect: newTrivia,
            score: newScore
          };
        }
        return comp;
      });

      localStorage.setItem("hagar_simulated_competitors", JSON.stringify(compList));
      loadLeaderboardData();
    } catch (e) {
      console.error(e);
    }
  };

  // Reset simulated competitor scores
  const handleResetCompetition = () => {
    try {
      localStorage.removeItem("hagar_simulated_competitors");
      localStorage.removeItem("hagar_trivia_done_today");
      setTriviaCompletedToday(false);
      setTriviaActiveIdx(0);
      setSelectedOpt(null);
      setTriviaChecked(false);
      setTriviaScore(0);
      
      // Also update user's trivia correct back to 0 in user stats for a fresh start
      const storedStats = localStorage.getItem("hagar_user_stats");
      if (storedStats) {
        const statsObj = JSON.parse(storedStats);
        statsObj.totalTriviaCorrect = 0;
        localStorage.setItem("hagar_user_stats", JSON.stringify(statsObj));
      }

      window.dispatchEvent(new Event("hagar_stats_updated"));
    } catch (e) {
      console.error(e);
    }
  };

  // Submit Trivia Option
  const handleCheckAnswer = () => {
    if (selectedOpt === null) return;
    const currentQ = TRIVIA_QUESTIONS[triviaActiveIdx];
    const correct = selectedOpt === currentQ.correctIdx;
    
    setTriviaIsCorrect(correct);
    setTriviaChecked(true);

    if (correct) {
      setTriviaScore(prev => prev + 1);
      
      // Update global user stats in localStorage
      try {
        const storedStats = localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalTriviaCorrect":0,"totalIdeasGenerated":0}';
        const statsObj = JSON.parse(storedStats);
        statsObj.totalTriviaCorrect = (statsObj.totalTriviaCorrect || 0) + 1;
        localStorage.setItem("hagar_user_stats", JSON.stringify(statsObj));
        
        // Dispatch event to sync immediately
        window.dispatchEvent(new Event("hagar_stats_updated"));

        // Dispatch quest progress event
        window.dispatchEvent(
          new CustomEvent("hagar_quest_progress", {
            detail: { type: "trivia_challenge" }
          })
        );
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Proceed to next trivia question
  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setTriviaChecked(false);

    if (triviaActiveIdx + 1 < TRIVIA_QUESTIONS.length) {
      setTriviaActiveIdx(prev => prev + 1);
    } else {
      // Completed all questions!
      localStorage.setItem("hagar_trivia_done_today", "true");
      setTriviaCompletedToday(true);
    }
  };

  const activeQuestion = TRIVIA_QUESTIONS[triviaActiveIdx];

  return (
    <div className="space-y-6" id="physics-leaderboard-container">
      {/* Title Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4 text-left">
        <div className="space-y-1">
          <h3 className="text-md font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400 animate-pulse" />
            <span>{isAr ? "متصدرو منشئي الفيزياء الكونية" : "Cosmic Physics Creator Leaderboard"}</span>
          </h3>
          <p className="text-xs text-slate-400">
            {isAr
              ? "تنافس مع كبار الفلكيين! يتم حساب ترتيبك بناءً على أدائك في حاسبة الفيزياء والأسئلة اليومية."
              : "Compete with legendary scholars! Ranks compute instantly from kinematics calculations and daily trivia."}
          </p>
        </div>

        {/* Administration Simulation Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSimulateCompetition}
            className="px-3 py-1.5 bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300 rounded-xl border border-indigo-500/20 text-[10.5px] font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
            title={isAr ? "محاكاة تنافس الخصوم" : "Simulate automated competitor activity logs"}
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow text-indigo-400" />
            <span>{isAr ? "محاكاة تنافس كوني" : "Simulate Rivals Activity"}</span>
          </button>
          <button
            onClick={handleResetCompetition}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-red-400 rounded-xl border border-slate-850 text-[10.5px] font-mono flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
            title={isAr ? "إعادة تعيين أرقام التنافس" : "Reset simulated competitors and trivia metrics"}
          >
            <span>{isAr ? "إعادة ضبط اللوحة" : "Reset Board"}</span>
          </button>
        </div>
      </div>

      {/* Grid Layout: Leaderboard on Left, Trivia Challenge on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        
        {/* Left: Leaderboard Standings */}
        <div className="lg:col-span-7 bg-slate-950/40 border border-slate-850 rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
              {isAr ? "ترتيب فضاء هاجر للفيزياء" : "Galactic Standing Spectrum"}
            </span>
            <div className="text-[10px] font-mono text-cyan-400 font-semibold bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-500/10">
              {isAr ? "معامل النقاط: العملية = 15 | السؤال = 25" : "Point Weight: Calc = 15 | Trivia = 25"}
            </div>
          </div>

          {/* Milestone Badges Showcase Legend */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pb-3 border-b border-slate-900/60">
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-900/40 border border-slate-850 text-[10px]" title="15+ Kinematics calculations in Physics Calculator">
              <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold text-amber-400 block truncate leading-none mb-0.5">{isAr ? "معلم الجاذبية" : "Gravity Guru"}</span>
                <span className="text-[8px] text-slate-500 block truncate leading-none">{isAr ? "15+ عملية" : "15+ Calcs"}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-900/40 border border-slate-850 text-[10px]" title="10+ Trivia questions answered correctly in Cosmic Challenge">
              <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold text-purple-400 block truncate leading-none mb-0.5">{isAr ? "رائد الفيزياء" : "Physics Pioneer"}</span>
                <span className="text-[8px] text-slate-500 block truncate leading-none">{isAr ? "10+ أسئلة" : "10+ Trivia Ans"}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-900/40 border border-slate-850 text-[10px]" title="Reach 300+ standing score points">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold text-cyan-400 block truncate leading-none mb-0.5">{isAr ? "مكتشف الكم" : "Quantum Explorer"}</span>
                <span className="text-[8px] text-slate-500 block truncate leading-none">{isAr ? "300+ نقطة" : "300+ Standing"}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-900/40 border border-slate-850 text-[10px]" title="Starting physics journey">
              <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold text-slate-300 block truncate leading-none mb-0.5">{isAr ? "شعلة مبتدئة" : "Apprentice Spark"}</span>
                <span className="text-[8px] text-slate-500 block truncate leading-none">{isAr ? "البداية الكونية" : "Journey Start"}</span>
              </div>
            </div>
          </div>

          {/* Cosmic search tool */}
          <div className="flex flex-col sm:flex-row items-center gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-850" id="leaderboard-search-container">
            <div className="relative w-full flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                id="leaderboard-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? "ابحث عن اسم الفيزيائي أو لقبه الكوني..." : "Search physicist or quantum title..."}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl py-2 pl-10 pr-8 focus:outline-none placeholder-slate-500 font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer"
                  id="clear-search-button"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            
            <button
              onClick={() => setSearchQuery(isAr ? "أنت" : "You")}
              className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-cyan-950/50 to-indigo-950/50 hover:from-cyan-900 hover:to-indigo-900 text-cyan-400 font-bold border border-cyan-500/20 rounded-xl text-[11px] font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap active:scale-95 shrink-0"
              id="find-my-rank-button"
              title={isAr ? "اعثر على ترتيبي الحالي فوراً" : "Instantly locate your rank"}
            >
              <User className="w-3.5 h-3.5" />
              <span>{isAr ? "أين أنا؟ 🚀" : "Find Me 🚀"}</span>
            </button>
          </div>

          {(() => {
            const filteredCompetitors = competitors.filter(comp => {
              const q = searchQuery.toLowerCase().trim();
              if (!q) return true;
              
              const isYouQuery = q === "you" || q === "أنت" || q === "me" || q === "انا" || q === "أنا" || q === "current_user";
              if (isYouQuery && comp.isUser) return true;

              const nameMatch = comp.name.toLowerCase().includes(q) || comp.nameAr.toLowerCase().includes(q);
              const titleMatch = comp.title.toLowerCase().includes(q) || comp.titleAr.toLowerCase().includes(q);
              return nameMatch || titleMatch;
            });

            if (filteredCompetitors.length === 0) {
              return (
                <div className="py-8 text-center bg-slate-950/20 border border-slate-900 rounded-xl space-y-2" id="search-no-results">
                  <p className="text-xs text-slate-500 font-sans">
                    {isAr 
                      ? "لم يتم العثور على أي علماء في هذا المدار من الزمكان. جرب مصطلحاً آخر!" 
                      : "No physicists detected in this spacetime sector. Try another query!"}
                  </p>
                  <button 
                    onClick={() => setSearchQuery("")} 
                    className="text-xs text-cyan-400 hover:underline font-semibold cursor-pointer"
                  >
                    {isAr ? "عرض كل المنافسين" : "Clear search query"}
                  </button>
                </div>
              );
            }

            return (
              <div className="space-y-3">
                {filteredCompetitors.map((comp) => {
                  const trueRank = competitors.findIndex(c => c.id === comp.id) + 1;
                  const isFirst = trueRank === 1;
                  const isSecond = trueRank === 2;
                  const isThird = trueRank === 3;
                  const badge = getCompetitorBadge(comp.calculations, comp.triviaCorrect, comp.score);

                  return (
                    <div
                      key={comp.id}
                      className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-4 relative overflow-hidden ${
                        comp.isUser
                          ? "bg-indigo-950/30 border-indigo-500 glow-purple shadow-md shadow-indigo-500/5"
                          : "bg-slate-950/80 border-slate-900 hover:bg-slate-900/50"
                      }`}
                    >
                      {/* Participant info block */}
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        {/* Rank Badge */}
                        <div className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center font-mono font-bold text-xs relative">
                          {isFirst ? (
                            <Trophy className="w-6 h-6 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]" />
                          ) : isSecond ? (
                            <Medal className="w-5 h-5 text-slate-300" />
                          ) : isThird ? (
                            <Medal className="w-5 h-5 text-amber-600" />
                          ) : (
                            <span className="text-slate-500 font-bold">{trueRank}</span>
                          )}
                        </div>

                        {/* Avatar Sphere */}
                        <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-lg shrink-0">
                          {comp.avatar}
                        </div>

                        {/* Competitor Bio info */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className={`text-xs font-bold leading-none truncate ${comp.isUser ? "text-indigo-200" : "text-slate-200"}`}>
                              {isAr ? comp.nameAr : comp.name}
                            </h4>
                            {comp.isUser && (
                              <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 uppercase tracking-wide animate-pulse shrink-0">
                                YOU
                              </span>
                            )}
                            {/* Mobile view badge icon indicator */}
                            <span className="sm:hidden" title={isAr ? badge.descAr : badge.desc}>
                              <BadgeIcon type={badge.type} className={`w-3.5 h-3.5 ${badge.iconColor}`} />
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 block mt-1 truncate">
                            {isAr ? comp.titleAr : comp.title}
                          </span>
                        </div>
                      </div>

                      {/* Tablet/Desktop badge pill (Explicit Column) */}
                      <div 
                        className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold font-mono transition-all duration-300 cursor-help relative group ${badge.bg} ${badge.border} ${badge.text}`}
                      >
                        <BadgeIcon type={badge.type} className="w-3.5 h-3.5 shrink-0" />
                        <span>{isAr ? badge.nameAr : badge.name}</span>

                        {/* Tooltip on Hover */}
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2.5 py-1.5 bg-slate-900 text-slate-200 text-[9px] font-sans font-medium rounded-lg border border-slate-800 shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap z-30">
                          {isAr ? badge.descAr : badge.desc}
                          <div className="w-1.5 h-1.5 bg-slate-900 border-r border-b border-slate-800 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></div>
                        </div>
                      </div>

                      {/* Score block */}
                      <div className="text-right shrink-0">
                        <span className="block text-sm font-mono font-black text-white leading-none">
                          {comp.score}
                        </span>
                        <span className="text-[9px] text-slate-500 block mt-1 font-mono">
                          {comp.calculations} C | {comp.triviaCorrect} T
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>

        {/* Right: Daily Cosmic Trivia Game Card */}
        <div className="lg:col-span-5 bg-slate-950/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">
                  {isAr ? "تحدي الأسئلة الكونية" : "Daily Cosmic Challenge"}
                </h4>
              </div>
              <span className="text-[9px] font-mono text-slate-500 uppercase">
                {isAr ? "أسئلة اليوم" : "Quick Quiz"}
              </span>
            </div>

            {triviaCompletedToday ? (
              // Quiz Finished screen
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-950/30 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                  <Award className="w-8 h-8" />
                </div>
                <div className="space-y-1 max-w-xs mx-auto">
                  <h5 className="text-xs font-bold text-white">
                    {isAr ? "اكتمل تحدي اليوم بنجاح!" : "Today's Challenge Completed!"}
                  </h5>
                  <p className="text-[10.5px] text-slate-400 leading-relaxed">
                    {isAr
                      ? `أحسنت صنعاً! لقد حصدت نقاطاً قيمة لدعم تصنيفك في اللوحة الكونية.`
                      : `Splendid job! Your analytical answers have updated your standing on the cosmic leaderboards.`}
                  </p>
                </div>
                <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-900 inline-block font-mono text-xs">
                  <span className="text-slate-400">{isAr ? "النتيجة النهائية للكون:" : "Quiz Event Score:"}</span>{" "}
                  <strong className="text-cyan-400">{userTrivia} Correct</strong>
                </div>
              </div>
            ) : (
              // Quiz Active State
              <div className="space-y-4">
                {/* Question Info */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9.5px] font-mono text-cyan-400">
                    <span>{isAr ? `السؤال ${triviaActiveIdx + 1} من ${TRIVIA_QUESTIONS.length}` : `Question ${triviaActiveIdx + 1} of ${TRIVIA_QUESTIONS.length}`}</span>
                    <span className="font-semibold text-indigo-400">+25 pts each</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-200 font-sans leading-relaxed pt-1">
                    {isAr ? activeQuestion.questionAr : activeQuestion.question}
                  </p>
                </div>

                {/* Multiple choice options */}
                <div className="space-y-2">
                  {(isAr ? activeQuestion.optionsAr : activeQuestion.options).map((opt, idx) => {
                    const isSelected = selectedOpt === idx;
                    const isCorrect = activeQuestion.correctIdx === idx;

                    return (
                      <button
                        key={idx}
                        onClick={() => !triviaChecked && setSelectedOpt(idx)}
                        disabled={triviaChecked}
                        className={`w-full p-3 rounded-xl border text-xs text-left cursor-pointer transition-all flex items-center justify-between ${
                          triviaChecked
                            ? isCorrect
                              ? "bg-emerald-950/40 border-emerald-500 text-emerald-300 font-bold"
                              : isSelected
                                ? "bg-red-950/40 border-red-500 text-red-300 font-bold"
                                : "bg-slate-950/80 border-slate-900/60 text-slate-600"
                            : isSelected
                              ? "bg-indigo-950/40 border-indigo-500 text-white font-medium"
                              : "bg-slate-950/80 border-slate-900/60 text-slate-400 hover:text-white hover:border-slate-800"
                        }`}
                      >
                        <span>{opt}</span>
                        {triviaChecked && isCorrect && <Check className="w-4 h-4 text-emerald-400" />}
                        {triviaChecked && isSelected && !isCorrect && <X className="w-4 h-4 text-red-400" />}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation text showing after verification */}
                {triviaChecked && (
                  <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1 text-[11px] leading-relaxed">
                    <strong className={triviaIsCorrect ? "text-emerald-400 block" : "text-red-400 block"}>
                      {triviaIsCorrect ? (isAr ? "✓ إجابة صحيحة! (+25 نقطة)" : "✓ CORRECT ANSWER! (+25 pts)") : (isAr ? "✗ إجابة خاطئة" : "✗ INCORRECT ANSWER")}
                    </strong>
                    <p className="text-slate-400 font-sans">
                      {isAr ? activeQuestion.explanationAr : activeQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action button row */}
          {!triviaCompletedToday && (
            <div className="pt-4 border-t border-slate-900 mt-4">
              {triviaChecked ? (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>{triviaActiveIdx + 1 === TRIVIA_QUESTIONS.length ? (isAr ? "إنهاء التحدي" : "Finish Challenge") : (isAr ? "السؤال التالي" : "Next Question")}</span>
                </button>
              ) : (
                <button
                  onClick={handleCheckAnswer}
                  disabled={selectedOpt === null}
                  className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold font-display disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>{isAr ? "تحقق من الإجابة" : "Submit Answer"}</span>
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
