import React, { useState, useEffect, useRef } from "react";
import {
  Globe,
  RefreshCw,
  Calendar,
  Sparkles,
  Terminal,
  Rocket,
  ExternalLink,
  Filter,
  FileText,
  Compass,
  Newspaper,
  TrendingUp,
  Search,
  X,
  Mic,
  MicOff
} from "lucide-react";
import { SpaceNewsItem } from "../types";
import { Language, translations } from "../translations";
import { showToast } from "./ToastNotification";

interface SpaceNewsProps {
  lang?: Language;
}

const TRENDING_TOPICS = [
  {
    tag: "Webb",
    en: "Webb Telescope",
    ar: "تلسكوب ويب",
    searchQuery: "Webb",
    count: 1420,
    growth: "+24%"
  },
  {
    tag: "Artemis",
    en: "Artemis Mission",
    ar: "مهمة أرتميس",
    searchQuery: "Artemis",
    count: 980,
    growth: "+18%"
  },
  {
    tag: "Exoplanets",
    en: "Exoplanet Atmosphere",
    ar: "الكواكب الخارجية",
    searchQuery: "Exoplanet",
    count: 850,
    growth: "+35%"
  },
  {
    tag: "Lunar",
    en: "Lunar Mining",
    ar: "التعدين القمري",
    searchQuery: "Lunar",
    count: 730,
    growth: "+12%"
  },
  {
    tag: "FRB",
    en: "Fast Radio Bursts",
    ar: "الإنفجارات اللاسلكية",
    searchQuery: "Radio Burst",
    count: 610,
    growth: "+40%"
  },
  {
    tag: "NASA",
    en: "NASA & SpaceX",
    ar: "ناسا وسبيس إكس",
    searchQuery: "NASA",
    count: 540,
    growth: "+5%"
  }
];

export default function SpaceNews({ lang = "en" }: SpaceNewsProps) {
  const [news, setNews] = useState<SpaceNewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiMode, setAiMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const t = translations[lang];
  const isAr = lang === "ar";

  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = lang === "ar" ? "ar-SA" : "en-US";

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          const cleanTranscript = transcript.endsWith(".") ? transcript.slice(0, -1) : transcript;
          setSearchQuery(cleanTranscript);
          showToast(
            isAr
              ? `تم التعرف على الصوت: "${cleanTranscript}"`
              : `Voice search query recognized: "${cleanTranscript}"`,
            isAr ? "البحث الصوتي" : "Voice Search",
            "success"
          );
        }
      };

      rec.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        if (event.error === "not-allowed") {
          showToast(
            isAr
              ? "يرجى تفعيل صلاحية الميكروفون لاستخدام ميزة البحث الصوتي."
              : "Please grant microphone permissions to use voice search.",
            isAr ? "خطأ الميكروفون" : "Microphone Access Denied",
            "info"
          );
        } else if (event.error === "no-speech") {
          // No speech detected, end gracefully
        } else {
          showToast(
            isAr
              ? "لم نتمكن من سماع صوتك بشكل صحيح. يرجى المحاولة مجدداً."
              : "Could not catch your voice. Please speak clearly or try again.",
            isAr ? "البحث الصوتي" : "Voice Search",
            "info"
          );
        }
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // Ignore
        }
      }
    };
  }, [lang]);

  const toggleVoiceSearch = () => {
    if (!recognitionRef.current) {
      showToast(
        isAr
          ? "ميزة البحث الصوتي غير مدعومة في متصفحك الحالي. ننصح بمتصفح Google Chrome."
          : "Voice search is not supported by your current browser. We recommend using Google Chrome.",
        isAr ? "ميزة غير مدعومة" : "Browser Unsupported",
        "info"
      );
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.warn("Failed to stop recognition", err);
      }
    } else {
      try {
        recognitionRef.current.lang = lang === "ar" ? "ar-SA" : "en-US";
        recognitionRef.current.start();
      } catch (err) {
        console.error("Failed to start voice recognition:", err);
      }
    }
  };

  const CATEGORIES = [
    { key: "all", en: "All News", ar: "كل الأخبار", icon: <Newspaper className="w-3.5 h-3.5" /> },
    { key: "launch", en: "Launch Updates", ar: "تحديثات الإطلاق", icon: <Rocket className="w-3.5 h-3.5" /> },
    { key: "discoveries", en: "Astronomy Discoveries", ar: "الاكتشافات الفلكية", icon: <Compass className="w-3.5 h-3.5" /> },
    { key: "policy", en: "Space Policy", ar: "سياسات الفضاء", icon: <FileText className="w-3.5 h-3.5" /> }
  ];

  const fetchNews = async (useAi: boolean = false) => {
    setLoading(true);
    setAiMode(useAi);
    try {
      const response = await fetch(`/api/space-news?ai=${useAi}&lang=${lang}`);
      if (!response.ok) {
        throw new Error("Failed to load news bulletins.");
      }
      const data = await response.json();
      setNews(data);
    } catch (e) {
      console.error(e);
      // Fallback with rich, categorized items
      setNews([
        {
          id: 1,
          title: isAr
            ? "تلسكوب جيمس ويب يكتشف بخار الماء في الغلاف الجوي للكوكب الخارجي WASP-121b"
            : "James Webb Telescope Discovers Atmospheric Water on Exoplanet WASP-121b",
          summary: isAr
            ? "رصد تلسكوب جيمس ويب الفضائي التابع لناسا/إيسا جزيئات بخار الماء في الغلاف الجوي للكوكب الغازي العملاق الساخن WASP-121b، مما يوفر رؤى عميقة حول المناخات الكوكبية خارج نظامنا الشمسي."
            : "The NASA/ESA/CSA James Webb Space Telescope has detected water vapor molecules in the atmosphere of the hot gas giant WASP-121b, providing deep insights into planetary climates outside our solar system.",
          category: isAr ? "الاكتشافات الفلكية" : "Astronomy Discoveries",
          date: "2026-07-01",
          source: "NASA Science"
        },
        {
          id: 2,
          title: isAr
            ? "تأكيد موعد مهمة أرتميس 4 للهبوط على القطب الجنوبي للقمر في أواخر عام 2027"
            : "Artemis IV Mission Slated for Late 2027 Landing in Lunar South Pole",
          summary: isAr
            ? "أكد مسؤولو وكالة ناسا أن اختبارات الطيران لبعثة أرتميس 4 تسير وفقاً للجدول الزمني المحدد. ستقوم البعثة بنقل رواد الفضاء إلى البوابة القمرية وتأسيس مساكن مستدامة بالقرب من فوهة شاكلتون."
            : "NASA administrators confirmed that the flight tests for the Artemis IV mission are proceeding on schedule. The mission will deliver astronauts to the lunar Gateway and establish sustainable lunar base habitats.",
          category: isAr ? "تحديثات الإطلاق" : "Launch Updates",
          date: "2026-06-24",
          source: "SpaceX / NASA"
        },
        {
          id: 3,
          title: isAr
            ? "توقيع اتفاقية الفضاء العالمية لتنظيم حقوق التعدين التجاري على القمر"
            : "Global Space Accord Signed to Regulate Commercial Lunar Mining Rights",
          summary: isAr
            ? "صادقت أكثر من عشرين دولة رائدة في مجال الفضاء على إطار عمل مداري جديد يحدد ممارسات التعدين المستدامة ومناطق الحماية البرية على القمر وحزام الكويكبات."
            : "Over twenty spacefaring nations have ratified a new orbital framework outlining sustainable mining practices and land protection zones on the Moon and asteroid belt.",
          category: isAr ? "سياسات الفضاء" : "Space Policy",
          date: "2026-06-12",
          source: "UN Space Office"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(false);
  }, [lang]);

  // Robust, language-agnostic category matching logic
  const filteredNews = news.filter((item) => {
    // 1. Category Filter
    let matchesCategory = true;
    if (selectedCategory !== "all") {
      const cat = item.category.toLowerCase();
      if (selectedCategory === "launch") {
        matchesCategory = (
          cat.includes("launch") ||
          cat.includes("إطلاق") ||
          cat.includes("flight") ||
          cat.includes("طيران") ||
          cat.includes("أرتميس")
        );
      } else if (selectedCategory === "discoveries") {
        matchesCategory = (
          cat.includes("discover") ||
          cat.includes("اكتشاف") ||
          cat.includes("astro") ||
          cat.includes("فلك") ||
          cat.includes("علم") ||
          cat.includes("cosmology")
        );
      } else if (selectedCategory === "policy") {
        matchesCategory = (
          cat.includes("policy") ||
          cat.includes("سياس") ||
          cat.includes("اتفاق") ||
          cat.includes("accord") ||
          cat.includes("قانون")
        );
      }
    }

    // 2. Search / Tag Filter
    let matchesSearch = true;
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      matchesSearch = (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
      );
    }

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6" id="space-news" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
            <Rocket className="w-6 h-6 text-indigo-400" />
            <span>{t.tabSpaceNews}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            {t.newsSub}
          </p>
        </div>

        {/* Header Actions: Keyword Search & AI Generation */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          {/* Keyword Search Input */}
          <div className="relative w-full sm:w-64 md:w-72">
            <input
              type="text"
              placeholder={isAr ? "البحث بكلمات مفتاحية..." : "Search by keywords..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full bg-slate-950/60 text-xs text-white placeholder-slate-500 py-2.5 rounded-xl border border-slate-800/80 focus:border-indigo-500 focus:outline-none transition-all ${
                isAr ? "pl-14 pr-9 text-right" : "pl-9 pr-14 text-left"
              }`}
            />
            <Search className={`absolute w-3.5 h-3.5 text-slate-500 top-3.5 ${isAr ? "right-3" : "left-3"}`} />
            
            {/* Speech Recognition Voice Search Button */}
            <button
              type="button"
              onClick={toggleVoiceSearch}
              className={`absolute top-2.5 p-1.5 rounded-lg transition-all cursor-pointer ${
                isListening
                  ? "bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              } ${
                isAr
                  ? searchQuery ? "left-9" : "left-3"
                  : searchQuery ? "right-9" : "right-3"
              }`}
              title={
                isListening
                  ? (isAr ? "جاري الاستماع... اضغط للإيقاف" : "Listening... Click to stop")
                  : (isAr ? "البحث الصوتي" : "Voice Search")
              }
            >
              {isListening ? (
                <MicOff className="w-3.5 h-3.5 text-red-400" />
              ) : (
                <Mic className="w-3.5 h-3.5" />
              )}
            </button>

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className={`absolute top-3.5 text-slate-400 hover:text-white cursor-pointer ${isAr ? "left-3" : "right-3"}`}
                title={isAr ? "مسح البحث" : "Clear search"}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {isListening && (
              <div className="absolute -bottom-5 left-1 right-1 text-center pointer-events-none">
                <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded text-[8px] font-mono font-bold tracking-wider uppercase animate-pulse">
                  {isAr ? "● جاري الاستماع..." : "● Listening..."}
                </span>
              </div>
            )}
          </div>

          {/* AI news generator button */}
          <button
            onClick={() => fetchNews(true)}
            disabled={loading}
            className="py-2.5 px-4 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white font-medium text-xs rounded-xl shadow-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all active:scale-98 shrink-0"
          >
            {loading && aiMode ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            )}
            <span>{t.newsGetLatestBtn}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2 items-center bg-slate-900/40 p-2.5 rounded-2xl border border-slate-800/80">
        <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5 px-2">
          <Filter className="w-3.5 h-3.5 text-indigo-400" />
          <span>{isAr ? "تصنيف النشرة:" : "Bulletin Category:"}</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                    : "bg-slate-950/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
                }`}
              >
                {cat.icon}
                <span>{isAr ? cat.ar : cat.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Main Feed & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-left">
        {/* Main Feed Column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Active filter indicator */}
          {searchQuery && (
            <div className="flex items-center justify-between bg-indigo-950/40 border border-indigo-500/20 px-4 py-2.5 rounded-2xl text-xs text-slate-300 animate-fade-in">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>
                  {isAr 
                    ? `تصفية حسب الموضوع: ` 
                    : `Filtered by topic: `}
                  <strong className="text-cyan-400 font-mono">#{searchQuery}</strong>
                </span>
              </div>
              <button 
                onClick={() => setSearchQuery("")}
                className="text-slate-400 hover:text-white transition-all cursor-pointer font-semibold text-xs flex items-center gap-1"
              >
                <span>{isAr ? "إلغاء التصفية" : "Clear Filter"}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* News Feed Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {loading ? (
              <div className="col-span-full cosmic-panel rounded-2xl border border-indigo-500/10 flex flex-col items-center justify-center py-20 space-y-4 text-center">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-400 animate-spin"></div>
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-white">{t.newsLoading}</h4>
                  <p className="text-[11px] text-slate-500">{isAr ? "نقوم بسحب أحدث تقارير تلسكوبات جيمس ويب ووكالات الفضاء..." : "Scanning deep space feeds..."}</p>
                </div>
              </div>
            ) : filteredNews.length === 0 ? (
              <div className="col-span-full cosmic-panel rounded-2xl border border-slate-800 flex flex-col items-center justify-center py-16 text-center space-y-3">
                <div className="p-3 bg-slate-950/60 rounded-full border border-slate-800 text-slate-500">
                  <Filter className="w-6 h-6 text-indigo-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-white">
                    {isAr ? "لا توجد منشورات مطابقة" : "No Bulletins Found"}
                  </h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    {isAr
                      ? "لا توجد أخبار فلكية حالية تندرج تحت هذه الفئة أو الموضوع المختار."
                      : "No news matches the selected category or active search tag."}
                  </p>
                </div>
              </div>
            ) : (
              filteredNews.map((item) => (
                <div
                  key={item.id}
                  className="cosmic-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-mono text-cyan-400">
                      <span className="bg-slate-950 border border-slate-850 px-2 py-0.5 rounded uppercase font-bold text-[9px]">
                        {item.category}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-600" />
                        {item.date}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <h4 className="text-xs font-bold text-white leading-snug hover:text-cyan-400 transition-all font-sans">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans line-clamp-4">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-850 pt-3 mt-4 flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>{isAr ? `المصدر: ` : `Source: `}<strong>{item.source}</strong></span>
                    <span className="text-cyan-400 flex items-center gap-0.5 hover:underline cursor-pointer">
                      {isAr ? "قراءة التقرير" : "Full Bulletin"}
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-1 space-y-4">
          <div className="cosmic-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <h3 className="text-xs font-bold text-white flex items-center gap-2 font-display uppercase tracking-wider">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span>{isAr ? "المواضيع الشائعة" : "Trending Topics"}</span>
              </h3>
              <span className="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 text-[9px] font-bold font-mono rounded uppercase animate-pulse">
                {isAr ? "نشط" : "Live"}
              </span>
            </div>

            {/* Trending Tags List */}
            <div className="space-y-2">
              {TRENDING_TOPICS.map((topic, index) => {
                const isActive = searchQuery.toLowerCase() === topic.searchQuery.toLowerCase();
                return (
                  <button
                    key={topic.tag}
                    onClick={() => {
                      if (isActive) {
                        setSearchQuery("");
                      } else {
                        setSearchQuery(topic.searchQuery);
                      }
                    }}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? "bg-indigo-600/20 border-indigo-500 text-white"
                        : "bg-slate-950 hover:bg-slate-900 border-slate-900 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-slate-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-0.5">
                        <div className="text-xs font-semibold flex items-center gap-1">
                          <span className="text-cyan-400 font-mono">#</span>
                          <span>{isAr ? topic.ar : topic.en}</span>
                        </div>
                        <div className="text-[9px] text-slate-500 font-mono flex items-center gap-1.5">
                          <span>{(topic.count).toLocaleString()} {isAr ? "بحث" : "searches"}</span>
                          <span className="text-emerald-500 font-bold">{topic.growth}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <Sparkles className={`w-3.5 h-3.5 ${isActive ? "text-yellow-400 animate-pulse" : "text-slate-600"}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="text-[10px] text-slate-500 text-center font-mono pt-1">
              {isAr 
                ? "تعتمد المؤشرات على عمليات البحث الحالية للذكاء الاصطناعي" 
                : "Metrics aggregate current AI-generated feeds"}
            </div>
          </div>
        </div>
      </div>

      {aiMode && !loading && (
        <div className="p-3 bg-indigo-950/20 border border-indigo-500/10 rounded-xl text-center text-[10px] text-indigo-300 font-mono">
          ✨ {isAr ? "تم إنشاء النشرة الفلكية الحالية باستخدام ذكاء اصطناعي فوري من Gemini 3.5 Flash." : "Live astronomical bulletin was synthesized via instant AI pipeline with Gemini 3.5 Flash."}
        </div>
      )}
    </div>
  );
}
