import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Download, 
  Type, 
  Palette, 
  User, 
  Image as ImageIcon, 
  RefreshCw, 
  Sliders, 
  Check, 
  Copy, 
  Eye, 
  Layers, 
  Upload, 
  RotateCcw,
  Plus,
  Trash2,
  Info
} from "lucide-react";
import html2canvas from "html2canvas";

interface CreativeCardDesignerProps {
  lang?: "ar" | "en";
  initialText?: string;
  initialImagePrompt?: string;
}

// Preset themes representing background styles in the video
const THEMES = [
  { id: "rose-pink", nameAr: "وردي هادئ (فضاء حِجر)", nameEn: "Hagar Rose Pink", bg: "#FFF0F3", textDefault: "#1e293b", label: "rose" },
  { id: "dark", nameAr: "فضاء مظلم (كحلي أسود)", nameEn: "Deep Dark Space", bg: "#0b0f19", textDefault: "#f8fafc", label: "dark" },
  { id: "white", nameAr: "أبيض فخم ناصع", nameEn: "Pure Elegant White", bg: "#ffffff", textDefault: "#0f172a", label: "white" },
  { id: "gold-black", nameAr: "ذهبي فخم عالي التباين", nameEn: "High Contrast Gold & Black", bg: "#050505", textDefault: "#fef08a", label: "gold" }
];

// Preset avatar symbols
const AVATARS = [
  { id: "lavya", name: "LAVYA Logo (الافتراضي)", icon: "🌌", isSvg: true },
  { id: "atom", name: "Physics Atom (ذرة الفيزياء)", icon: "⚛️" },
  { id: "space", name: "Astronaut (رائد الفضاء)", icon: "👨‍🚀" },
  { id: "galaxy", name: "Cosmic Galaxy (المجرّة)", icon: "🌀" }
];

// Preset Quick Examples for inspiration matching the video content
const EXAMPLES = [
  {
    titleAr: "قرارات جنونية اتخذها حكام عبر التاريخ",
    textAr: "قرارات جنونية\nاتخذها حكام\nعبر التاريخ",
    imagePrompt: "oil painting of an ancient majestic emperor playing chess with his generals in a dark warm candlelit chamber, highly detailed, dramatic shadows, historic art style, 8k",
    bgColor: "rose-pink",
    lines: ["قرارات جنونية", "اتخذها حكام", "عبر التاريخ"]
  },
  {
    titleAr: "لماذا تعيش أقمار الجي بي إس في المستقبل؟",
    textAr: "مفارقة الزمن العجيبة\nلماذا تعيش أقمار GPS\nفي المستقبل؟",
    imagePrompt: "3D render of a futuristic sleek GPS satellite orbiting high above a glowing neon earth planet, spacetime grid lines bending around it, cinematic science fiction, cyberpunk blue and violet hues",
    bgColor: "dark",
    lines: ["مفارقة الزمن العجيبة", "لماذا تعيش أقمار GPS", "في المستقبل؟"]
  },
  {
    titleAr: "ماذا يحدث لو سقطت داخل ثقب أسود؟",
    textAr: "تأثير الاسباجيتي\nماذا يحدث لو سقطت\nفي ثقب أسود؟",
    imagePrompt: "highly detailed atmospheric render of an astronaut being stretched into glowing spaghetti light streams as they fall into a massive cosmic black hole, event horizon, bending spacetime, epic physics art",
    bgColor: "dark",
    lines: ["تأثير الاسباجيتي", "ماذا يحدث لو سقطت", "في ثقب أسود؟"]
  }
];

export default function CreativeCardDesigner({ lang = "ar", initialText, initialImagePrompt }: CreativeCardDesignerProps) {
  const isAr = lang === "ar";
  
  // App state
  const [inputText, setInputText] = useState(
    initialText || (isAr 
      ? "قرارات جنونية\nاتخذها حكام\nعبر التاريخ" 
      : "Crazy decisions\nmade by rulers\nthrough history")
  );
  
  const [lines, setLines] = useState<string[]>(() => {
    if (initialText) {
      return initialText.split("\n").map(l => l.trim()).filter(l => l.length > 0).slice(0, 4);
    }
    return [
      isAr ? "قرارات جنونية" : "Crazy decisions",
      isAr ? "اتخذها حكام" : "made by rulers",
      isAr ? "عبر التاريخ" : "through history"
    ];
  });

  const [lineColors, setLineColors] = useState<string[]>([
    "#ef4444", // First line is Red as in the video template
    "#000000", // Second line black
    "#000000", // Third line black
    "#000000"  // Fourth line black
  ]);

  // Design Customization
  const [username, setUsername] = useState("lvai120h");
  const [selectedAvatar, setSelectedAvatar] = useState("lavya");
  const [customAvatarUrl, setCustomAvatarUrl] = useState<string | null>(null);
  const [themeId, setThemeId] = useState("rose-pink");
  const [customBgColor, setCustomBgColor] = useState<string>("");
  const [customTextColor, setCustomTextColor] = useState<string>("");

  // Typography state
  const [titleSize, setTitleSize] = useState(86); // px inside a 1080px canvas
  const [textSize, setTextSize] = useState(74); // px
  const [lineHeight, setLineHeight] = useState(1.18); // 1.18 as in the video
  const [alignment, setAlignment] = useState<"center" | "left" | "right">("center");
  const [fontFamily, setFontFamily] = useState("Cairo");

  // Visual additions
  const [showRedLine, setShowRedLine] = useState(true);
  const [redLineWidth, setRedLineWidth] = useState(180);
  const [showWatermark, setShowWatermark] = useState(false);

  // Lower Image state
  const [imagePrompt, setImagePrompt] = useState(
    initialImagePrompt || "oil painting of an ancient majestic emperor playing chess with his generals in a dark warm candlelit chamber, highly detailed, dramatic shadows, historic art style, 8k"
  );
  const [lowerImageUrl, setLowerImageUrl] = useState(() => {
    const promptToUse = initialImagePrompt || "oil painting of an ancient majestic emperor playing chess with his generals in a dark warm candlelit chamber, highly detailed, dramatic shadows, historic art style, 8k";
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(promptToUse)}?width=800&height=600&nologo=true`;
  });
  const [customImageUrl, setCustomImageUrl] = useState<string>("");

  useEffect(() => {
    if (initialText) {
      setInputText(initialText);
      const parsed = initialText.split("\n").map(l => l.trim()).filter(l => l.length > 0);
      setLines(parsed.slice(0, 4));
    }
  }, [initialText]);

  useEffect(() => {
    if (initialImagePrompt) {
      setImagePrompt(initialImagePrompt);
      const encodedPrompt = encodeURIComponent(initialImagePrompt);
      setLowerImageUrl(`https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&nologo=true`);
    }
  }, [initialImagePrompt]);

  // Loading and helper states
  const [generatingAI, setGeneratingAI] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error" | "info"; msg: string } | null>(null);

  const posterRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarFileInputRef = useRef<HTMLInputElement>(null);

  // Parse lines when user changes inputText manually
  const handleInputTextChange = (text: string) => {
    setInputText(text);
    const parsed = text.split("\n").map(l => l.trim()).filter(l => l.length > 0);
    setLines(parsed.slice(0, 4)); // Maximum 4 lines as supported by our template
  };

  // Synchronize text lines color depending on selected theme
  const getThemeColors = () => {
    const currentTheme = THEMES.find(t => t.id === themeId);
    let defaultText = currentTheme ? currentTheme.textDefault : "#000000";
    if (customTextColor) defaultText = customTextColor;
    
    // First line remains red, others follow theme default
    return [
      "#ef4444", // Always red for the hook line
      defaultText,
      defaultText,
      defaultText
    ];
  };

  useEffect(() => {
    const colors = getThemeColors();
    setLineColors(colors);
  }, [themeId, customTextColor]);

  const showNotification = (msg: string, type: "success" | "error" | "info" = "success") => {
    setNotification({ type, msg });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Generate image and structure text via our AI endpoint
  const handleAIEngineOptimize = async () => {
    if (!inputText.trim()) {
      showNotification(isAr ? "الرجاء كتابة فكرة أو نص أولاً!" : "Please write a topic or text first!", "error");
      return;
    }

    setGeneratingAI(true);
    showNotification(isAr ? "جاري تشغيل محرك الذكاء الاصطناعي لتهيئة الأسطر ووصف الصورة..." : "Activating AI Engine to structure lines and describe the visual...", "info");

    try {
      const response = await fetch("/api/creator/generate-design-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, lang: isAr ? "ar" : "en" })
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const data = await response.json();
      
      if (data.suggestedLines && data.suggestedLines.length > 0) {
        setLines(data.suggestedLines);
        setInputText(data.suggestedLines.join("\n"));
      }

      if (data.imagePrompt) {
        setImagePrompt(data.imagePrompt);
        // Build the Pollinations URL
        const encodedPrompt = encodeURIComponent(data.imagePrompt);
        const newImageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&nologo=true&seed=${Math.floor(Math.random() * 1000000)}`;
        setLowerImageUrl(newImageUrl);
      }

      if (data.suggestedBgColor) {
        setThemeId(data.suggestedBgColor);
      }

      showNotification(isAr ? "تم صياغة القالب وتوليد الصورة الذكية بنجاح! 🎨✨" : "Template generated and smart image rendered successfully! 🎨✨", "success");
    } catch (err) {
      console.error(err);
      // Fallback: Generate image from the text directly
      const encodedPrompt = encodeURIComponent(`cinematic majestic 3d render of ${inputText.substring(0, 100)}, ultra high quality, dramatic lighting`);
      setLowerImageUrl(`https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&nologo=true`);
      showNotification(isAr ? "تم توليد الصورة من النص مباشرة عبر محرك التوليد السريع." : "Generated image directly from text using the fast-render engine.", "success");
    } finally {
      setGeneratingAI(false);
    }
  };

  // Trigger regeneration of just the image
  const handleRegenerateImage = () => {
    if (!imagePrompt.trim()) {
      showNotification(isAr ? "الرجاء كتابة موجه الصورة أولاً!" : "Please write an image prompt first!", "error");
      return;
    }
    setLoadingImage(true);
    const randomSeed = Math.floor(Math.random() * 1000000);
    const encodedPrompt = encodeURIComponent(imagePrompt);
    const newUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&nologo=true&seed=${randomSeed}`;
    setLowerImageUrl(newUrl);
    
    setTimeout(() => {
      setLoadingImage(false);
      showNotification(isAr ? "تم تحديث الصورة الذكية بوجه كوني جديد!" : "Smart image updated with a new cosmic seed!", "success");
    }, 1000);
  };

  // Setup sample example
  const handleLoadExample = (ex: typeof EXAMPLES[0]) => {
    setInputText(ex.textAr);
    setLines(ex.lines);
    setImagePrompt(ex.imagePrompt);
    setThemeId(ex.bgColor);
    const encoded = encodeURIComponent(ex.imagePrompt);
    setLowerImageUrl(`https://image.pollinations.ai/prompt/${encoded}?width=800&height=600&nologo=true`);
    showNotification(isAr ? `تم تحميل مثال: ${ex.titleAr}` : "Loaded example template successfully", "success");
  };

  // Handle manual image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setLowerImageUrl(event.target.result as string);
          showNotification(isAr ? "تم تحميل الصورة المرفوعة بنجاح!" : "Uploaded your custom image successfully!", "success");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle avatar upload
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomAvatarUrl(event.target.result as string);
          setSelectedAvatar("custom");
          showNotification(isAr ? "تم تغيير صورة الحساب لصورتك المخصصة!" : "Avatar changed to your custom image!", "success");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Export full scale 1080x1920 image
  const handleExportCard = async () => {
    if (!posterRef.current) return;
    setExporting(true);
    showNotification(isAr ? "جاري تجميع التصميم ورسمه بدقة عالية 1080x1920..." : "Assembling design and rendering at high-res 1080x1920...", "info");

    try {
      // Create a temporary clone or directly capture our high-res div
      // html2canvas supports capturing scaled divs, but we want high resolution.
      // We will ensure our styles are perfectly computed.
      const canvas = await html2canvas(posterRef.current, {
        useCORS: true,
        scale: 2, // Double resolution for ultra crisp text and visuals
        backgroundColor: null,
        logging: false
      });

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `Hagar_Physics_Card_${username}_${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      showNotification(isAr ? "تم حفظ وتحميل التصميم بنجاح! جاهز للنشر على منصاتك. 🚀📸" : "Design downloaded successfully! Ready for your social feeds. 🚀📸", "success");
    } catch (err) {
      console.error(err);
      showNotification(isAr ? "فشل تصدير الصورة، يرجى المحاولة مرة أخرى أو تصوير الشاشة." : "Failed to export image. Please retry or take a screenshot.", "error");
    } finally {
      setExporting(false);
    }
  };

  const getActiveBgColor = () => {
    if (customBgColor) return customBgColor;
    const currentTheme = THEMES.find(t => t.id === themeId);
    return currentTheme ? currentTheme.bg : "#FFF0F3";
  };

  const copyPromptToClipboard = () => {
    navigator.clipboard.writeText(imagePrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
    showNotification(isAr ? "تم نسخ موجه توليد الصورة الكونية!" : "Cosmic image prompt copied to clipboard!");
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 space-y-8 text-slate-100" dir={isAr ? "rtl" : "ltr"}>
      {/* Title Header with elegant displays */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
        
        <div className="space-y-3 text-center md:text-right">
          <div className="inline-flex items-center gap-2 bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            {isAr ? "مصمم فضاء حِجر الإبداعي" : "Hagar Creative Design Suite"}
          </div>
          <h1 className="text-3xl md:text-4xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-indigo-300">
            {isAr ? "مُصمم بطاقات الفيديو والصور بالذكاء الاصطناعي" : "Social Media Card & AI Poster Designer"}
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl leading-relaxed">
            {isAr 
              ? "صمم بطاقات وقوالب مرئية فخمة ومخصصة للفيديوهات القصيرة (Reels/TikTok) بمقاس 9:16 وبدقة خارقة تماماً كالفيديو المطلوب! ولّد خلفيات ذكية بالذكاء الاصطناعي ونظم الأسطر بخط القاهرة الشهير."
              : "Generate professional-grade 9:16 vertical poster cards for TikTok and Instagram Reels. Includes auto-formatting, direct Pollinations AI image rendering, and high-fidelity PNG export."}
          </p>
        </div>
        
        <button
          onClick={handleExportCard}
          disabled={exporting}
          className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50"
        >
          {exporting ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <Download className="w-5 h-5" />
          )}
          <span>{isAr ? "تحميل التصميم بدقة عالية" : "Export High-Res Card"}</span>
        </button>
      </div>

      {/* Preset Inspiration Buttons */}
      <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 flex flex-wrap items-center gap-3">
        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-cyan-400" />
          {isAr ? "قوالب سريعة ومقترحات ملهمة:" : "Quick Inspiration Templates:"}
        </span>
        {EXAMPLES.map((ex, idx) => (
          <button
            key={idx}
            onClick={() => handleLoadExample(ex)}
            className="text-xs bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg transition"
          >
            {ex.titleAr}
          </button>
        ))}
      </div>

      {/* Floating Notifications */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-xl flex items-center gap-3 border animate-in fade-in slide-in-from-bottom-5 duration-300 ${
          notification.type === "success" 
            ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-300"
            : notification.type === "error"
              ? "bg-rose-950/90 border-rose-500/40 text-rose-300"
              : "bg-indigo-950/90 border-indigo-500/40 text-indigo-300"
        }`}>
          {notification.type === "success" && <Check className="w-5 h-5 text-emerald-400" />}
          {notification.type === "error" && <Info className="w-5 h-5 text-rose-400" />}
          {notification.type === "info" && <RefreshCw className="w-5 h-5 text-indigo-400 animate-spin" />}
          <span className="text-sm font-medium">{notification.msg}</span>
        </div>
      )}

      {/* Main Studio Workspace: 2-column layout (Editor controls left, 9:16 High-Res preview right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Creator Configuration Studio (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Main Text Input */}
          <div className="bg-slate-900/55 border border-slate-800/80 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-indigo-400">
              <Type className="w-5 h-5 text-indigo-400" />
              {isAr ? "1. اكتب الفكرة أو النص الأساسي" : "1. Write Idea or Text Content"}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isAr 
                ? "اكتب النص وسيتولى الذكاء الاصطناعي تقسيمه إلى أسطر قصيرة تناسب التيك توك وتوليد صورة جذابة تطابق المضمون." 
                : "Type your draft. AI will break it into high-impact lines for short videos and render a fitting thumbnail."}
            </p>
            
            <div className="space-y-3">
              <textarea
                value={inputText}
                onChange={(e) => handleInputTextChange(e.target.value)}
                placeholder={isAr ? "اكتب النص هنا... كل سطر سيظهر منفصلاً في البطاقة (السطر الأول أحمر دائماً)" : "Write text here... each line appears separated (the 1st line is always red)"}
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl p-3.5 text-sm font-sans placeholder-slate-600 text-slate-100 outline-none transition resize-none"
              />
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAIEngineOptimize}
                  disabled={generatingAI}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 disabled:opacity-50"
                >
                  <Sparkles className={`w-4 h-4 ${generatingAI ? "animate-spin" : ""}`} />
                  <span>{isAr ? "تنسيق وتوليد بالذكاء الاصطناعي 🤖✨" : "AI Format & Image Generator ✨"}</span>
                </button>
                
                <button
                  onClick={() => {
                    setInputText(isAr ? "قرارات جنونية\nاتخذها حكام\nعبر التاريخ" : "Crazy decisions\nmade by rulers\nthrough history");
                    setLines([
                      isAr ? "قرارات جنونية" : "Crazy decisions",
                      isAr ? "اتخذها حكام" : "made by rulers",
                      isAr ? "عبر التاريخ" : "through history"
                    ]);
                    showNotification(isAr ? "تم إعادة القالب للوضع الافتراضي." : "Reset back to default template.");
                  }}
                  className="px-4 py-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{isAr ? "إعادة تعيين" : "Reset"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: Layout & Aesthetics (Cairo font, sizes, style) */}
          <div className="bg-slate-900/55 border border-slate-800/80 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-bold flex items-center gap-2 text-indigo-400">
              <Sliders className="w-5 h-5 text-indigo-400" />
              {isAr ? "2. تخصيص التصميم والخطوط" : "2. Customization & Typography"}
            </h2>

            {/* Individual Line Editors */}
            <div className="space-y-3">
              <label className="text-xs font-mono text-slate-400">
                {isAr ? "تعديل الأسطر الفردية وألوانها:" : "Edit individual lines & colors:"}
              </label>
              {lines.map((line, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 w-16 font-mono text-center">
                    {isAr ? `سطر ${idx + 1}` : `Line ${idx + 1}`}
                  </span>
                  <input
                    type="text"
                    value={line}
                    onChange={(e) => {
                      const updated = [...lines];
                      updated[idx] = e.target.value;
                      setLines(updated);
                    }}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-indigo-500"
                  />
                  <input
                    type="color"
                    value={lineColors[idx]}
                    onChange={(e) => {
                      const updatedColors = [...lineColors];
                      updatedColors[idx] = e.target.value;
                      setLineColors(updatedColors);
                    }}
                    className="w-8 h-8 rounded-lg cursor-pointer border border-slate-800 bg-slate-950"
                    title={isAr ? "تغيير لون السطر" : "Change line color"}
                  />
                  <button
                    onClick={() => {
                      const updated = lines.filter((_, i) => i !== idx);
                      setLines(updated);
                      setInputText(updated.join("\n"));
                    }}
                    className="p-1.5 bg-slate-950 hover:bg-slate-900 text-slate-500 hover:text-rose-400 rounded-lg transition"
                    title={isAr ? "حذف السطر" : "Delete line"}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {lines.length < 4 && (
                <button
                  onClick={() => {
                    const updated = [...lines, isAr ? "سطر جديد" : "New Line"];
                    setLines(updated);
                    setInputText(updated.join("\n"));
                  }}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-mono flex items-center gap-1 mt-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {isAr ? "إضافة سطر جديد" : "Add custom line"}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Theme/Background select */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 block">
                  {isAr ? "ثيم الخلفية ولون القالب:" : "Background Theme & Style:"}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {THEMES.map(theme => (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setThemeId(theme.id);
                        setCustomBgColor("");
                      }}
                      className={`text-left p-2.5 rounded-xl border text-xs flex flex-col justify-between transition ${
                        themeId === theme.id && !customBgColor
                          ? "bg-slate-800/80 border-indigo-500 text-white"
                          : "bg-slate-950/60 border-slate-850 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span className="font-medium text-[11px] truncate">{isAr ? theme.nameAr : theme.nameEn}</span>
                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="w-4 h-4 rounded-full border border-slate-700" style={{ backgroundColor: theme.bg }} />
                        <span className="text-[9px] font-mono capitalize">{theme.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced font control */}
              <div className="space-y-4">
                {/* Text Alignment */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 block">
                    {isAr ? "محاذاة النصوص والترتيب:" : "Text Alignment:"}
                  </label>
                  <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-850">
                    {(["left", "center", "right"] as const).map(align => (
                      <button
                        key={align}
                        onClick={() => setAlignment(align)}
                        className={`flex-1 text-center py-1 rounded text-xs font-mono transition capitalize ${
                          alignment === align
                            ? "bg-indigo-600 text-white"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {align === "left" ? (isAr ? "يسار" : "left") : align === "center" ? (isAr ? "وسط" : "center") : (isAr ? "يمين" : "right")}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Family selector */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 block">
                    {isAr ? "نوع الخط الفخم:" : "Typography Font Pair:"}
                  </label>
                  <select
                    value={fontFamily}
                    onChange={(e) => setFontFamily(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 text-slate-300 rounded-lg p-2 text-xs outline-none focus:border-indigo-500"
                  >
                    <option value="Cairo">Cairo (خط القاهرة المميز بالفيديو)</option>
                    <option value="Inter">Inter (Sans-Serif فخم)</option>
                    <option value="Space Grotesk">Space Grotesk (كوني حديث)</option>
                    <option value="JetBrains Mono">JetBrains Mono (تقني مونو)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Sizes & heights sliders */}
            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>{isAr ? "حجم العنوان:" : "Title Size:"}</span>
                    <span>{titleSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="120"
                    value={titleSize}
                    onChange={(e) => setTitleSize(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>{isAr ? "حجم النص الكلي:" : "Body Text Size:"}</span>
                    <span>{textSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="100"
                    value={textSize}
                    onChange={(e) => setTextSize(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>{isAr ? "تباعد الأسطر:" : "Line Spacing:"}</span>
                    <span>{lineHeight}</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="2.0"
                    step="0.05"
                    value={lineHeight}
                    onChange={(e) => setLineHeight(parseFloat(e.target.value))}
                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
              </div>

              {/* Extra styling controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Red separator customization */}
                <div className="flex items-center justify-between p-2.5 bg-slate-950/40 rounded-xl border border-slate-850">
                  <div className="space-y-0.5">
                    <span className="text-xs font-medium text-slate-300 block">{isAr ? "الخط الفاصل الأحمر:" : "Red Separator Line:"}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{isAr ? "إضافة خط فاصل بالمنتصف" : "Add center boundary line"}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showRedLine}
                    onChange={(e) => setShowRedLine(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 bg-slate-950 border-slate-800"
                  />
                </div>

                {/* Watermark/Credits toggle */}
                <div className="flex items-center justify-between p-2.5 bg-slate-950/40 rounded-xl border border-slate-850">
                  <div className="space-y-0.5">
                    <span className="text-xs font-medium text-slate-300 block">{isAr ? "شعار فضاء حِجر المائي:" : "Hagar Cosmic Watermark:"}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{isAr ? "إضافة ختم جودة فلكي بالأسفل" : "Add dynamic cosmic bottom seal"}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showWatermark}
                    onChange={(e) => setShowWatermark(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 bg-slate-950 border-slate-800"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Reference Profile Details */}
          <div className="bg-slate-900/55 border border-slate-800/80 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-indigo-400">
              <User className="w-5 h-5 text-indigo-400" />
              {isAr ? "3. الحساب المرجعي (أعلى اليسار)" : "3. Reference Account Branding (Top-Left)"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Account Username */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400">
                  {isAr ? "اسم المستخدم (Username):" : "Reference Username:"}
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. lvai120h"
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-sm text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Account Avatar Presets */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400">
                  {isAr ? "صورة الحساب الرمزية:" : "Branded Avatar Symbol:"}
                </label>
                <div className="flex gap-2">
                  <select
                    value={selectedAvatar}
                    onChange={(e) => setSelectedAvatar(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-850 text-slate-300 rounded-lg p-2 text-xs outline-none focus:border-indigo-500"
                  >
                    {AVATARS.map(av => (
                      <option key={av.id} value={av.id}>{av.name}</option>
                    ))}
                    <option value="custom">{isAr ? "تحميل صورة خاصة..." : "Upload custom..."}</option>
                  </select>

                  {selectedAvatar === "custom" && (
                    <button
                      onClick={() => avatarFileInputRef.current?.click()}
                      className="p-2 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-700 rounded-lg text-slate-400 hover:text-white transition"
                      title={isAr ? "اختر صورة الحساب من جهازك" : "Upload avatar picture file"}
                    >
                      <Upload className="w-4 h-4" />
                    </button>
                  )}
                  <input
                    type="file"
                    ref={avatarFileInputRef}
                    onChange={handleAvatarUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: AI Lower Image Engine */}
          <div className="bg-slate-900/55 border border-slate-800/80 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-indigo-400">
              <ImageIcon className="w-5 h-5 text-indigo-400" />
              {isAr ? "4. الصورة السفلية المرجعية (AI Image Prompt)" : "4. Branded Bottom Image Prompt"}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isAr 
                ? "وصف بليغ للصورة التي تريد توليدها بالذكاء الاصطناعي لشد انتباه المتابعين في الأسفل." 
                : "Type a descriptive scene. Our built-in Pollinations AI engine renders beautiful results on the fly."}
            </p>

            <div className="space-y-3">
              <textarea
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                placeholder={isAr ? "اكتب تفاصيل المشهد بالإنجليزية لتوليد صورة سينمائية خارقة..." : "Write details of the visual scene in English..."}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl p-3.5 text-xs font-mono placeholder-slate-700 text-slate-300 outline-none transition resize-none"
              />

              <div className="flex flex-wrap gap-2.5 items-center justify-between">
                <div className="flex gap-2">
                  <button
                    onClick={handleRegenerateImage}
                    disabled={loadingImage}
                    className="flex items-center gap-2 py-2.5 px-4 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-200 hover:text-white rounded-xl text-xs font-medium transition"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingImage ? "animate-spin" : ""}`} />
                    <span>{isAr ? "تحديث الصورة بالذكاء الاصطناعي ✨" : "Regenerate AI Image ✨"}</span>
                  </button>

                  <button
                    onClick={copyPromptToClipboard}
                    className="p-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition"
                    title={isAr ? "نسخ الموجه للذاكرة" : "Copy prompt text"}
                  >
                    {copiedPrompt ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex gap-2 items-center">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 py-2 px-3 bg-indigo-950/40 hover:bg-indigo-950/60 border border-indigo-900 text-indigo-300 hover:text-indigo-200 rounded-lg text-xs transition cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isAr ? "تحميل صورة خاصة" : "Upload Custom"}</span>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: High-Res Scaled Poster Frame (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
          
          <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-900 w-full flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-indigo-400" />
              {isAr ? "معاينة لوحة النشر (9:16)" : "Live Video Card Preview (9:16)"}
            </span>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">
              1080 × 1920 PX (Ultra-HD)
            </span>
          </div>

          {/* Interactive Scaled Card Display Container */}
          {/* We design at exactly 1080x1920 width, and scale it down to fit neatly in any desktop screen using standard transform CSS */}
          <div className="relative border-2 border-slate-850 hover:border-indigo-500/60 rounded-3xl overflow-hidden shadow-2xl transition duration-500 group bg-slate-950 flex justify-center items-center p-4 w-full aspect-[9/16] max-w-[420px]">
            
            {/* Real 1080x1920 High Resolution Design Board */}
            {/* Scaled down dynamically via inline CSS scale calculated relative to parent */}
            <div 
              ref={posterRef}
              id="hagar-physics-card-canvas"
              className="absolute select-none overflow-hidden flex flex-col justify-between"
              style={{
                width: "1080px",
                height: "1920px",
                backgroundColor: getActiveBgColor(),
                padding: "85px 80px",
                fontFamily: fontFamily === "Cairo" ? "Cairo, sans-serif" : fontFamily,
                transform: "scale(0.35)", // Scale factor to fit 1080px nicely inside ~380px container
                transformOrigin: "center center",
                zIndex: 10,
              }}
            >
              
              {/* TOP BRANDING HEADER AREA */}
              <div className="flex items-center gap-5 justify-start w-full">
                
                {/* Scaled Profile Avatar */}
                <div className="w-[105px] h-[105px] rounded-full overflow-hidden border-4 border-[#ff2a5f]/10 shadow-lg flex items-center justify-center bg-slate-950/20 backdrop-blur-md shrink-0">
                  {selectedAvatar === "custom" && customAvatarUrl ? (
                    <img 
                      src={customAvatarUrl} 
                      alt="Custom Avatar" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : selectedAvatar === "lavya" ? (
                    // Beautiful LAVYA logo SVG preset with royal violet gradient and crescent constellation lines
                    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100" height="100" fill="url(#lavya-grad)" />
                      <circle cx="50" cy="50" r="42" stroke="#ffde43" strokeWidth="2.5" strokeDasharray="6 3" />
                      <path d="M42 28 C 58 28, 68 38, 68 54 C 68 70, 56 74, 42 74 L 42 28 Z" fill="#ffffff" opacity="0.95" />
                      <circle cx="42" cy="28" r="4.5" fill="#ffde43" />
                      <circle cx="68" cy="54" r="4.5" fill="#06b6d4" />
                      <circle cx="42" cy="74" r="4.5" fill="#ec4899" />
                      <defs>
                        <linearGradient id="lavya-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#1e1b4b" />
                          <stop offset="0.5" stopColor="#4c1d95" />
                          <stop offset="1" stopColor="#831843" />
                        </linearGradient>
                      </defs>
                    </svg>
                  ) : (
                    // Simple Emoji avatars with gorgeous orbital color backdrops
                    <div className="w-full h-full bg-slate-900 flex items-center justify-center text-4xl">
                      {AVATARS.find(av => av.id === selectedAvatar)?.icon || "🌌"}
                    </div>
                  )}
                </div>

                {/* Branded Username */}
                <div className="flex flex-col">
                  <span className="text-[44px] font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-[#ec4899] to-indigo-500 font-sans">
                    {username}
                  </span>
                  <span className="text-[26px] font-mono tracking-widest text-slate-500 font-medium">
                    CREATIVE SPACE
                  </span>
                </div>
              </div>

              {/* CORE CONTENT BLOCK - THE CUSTOM TYPOGRAPHY TEXTS */}
              <div 
                className="w-full flex flex-col justify-center my-auto px-2"
                style={{
                  textAlign: alignment,
                  lineHeight: lineHeight,
                }}
              >
                {lines.map((lineText, idx) => {
                  const size = idx === 0 ? titleSize : textSize;
                  const isBlackTheme = themeId === "dark" || themeId === "gold-black";
                  
                  // Color selection overrides
                  let color = lineColors[idx];
                  if (!customTextColor) {
                    if (idx > 0) {
                      color = isBlackTheme ? "#f8fafc" : "#1e293b";
                      if (themeId === "gold-black") color = "#fef08a";
                    }
                  }

                  return (
                    <div 
                      key={idx}
                      className="transition-all tracking-tight"
                      style={{
                        fontSize: `${size}px`,
                        color: color,
                        fontWeight: 900,
                        fontFamily: "Cairo, sans-serif",
                        marginBottom: "15px",
                        textShadow: isBlackTheme ? "0 4px 12px rgba(0,0,0,0.5)" : "none",
                      }}
                    >
                      {lineText}
                    </div>
                  );
                })}
              </div>

              {/* RED INTERACTIVE SEPARATOR LINE */}
              {showRedLine && (
                <div className="w-full flex justify-center mb-[85px]">
                  <div 
                    className="h-2 rounded-full" 
                    style={{ 
                      width: `${redLineWidth}px`,
                      backgroundColor: "#ef4444"
                    }} 
                  />
                </div>
              )}

              {/* DYNAMIC LOWER IMAGE PORTRAIT CARD */}
              <div className="w-full flex justify-center">
                <div 
                  className="w-full relative rounded-[45px] overflow-hidden border-8 border-slate-900/10 shadow-2xl"
                  style={{
                    height: "760px",
                  }}
                >
                  <img
                    src={lowerImageUrl}
                    alt="AI Visual"
                    className="w-full h-full object-cover transition duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // High-fidelity fallback if rate-limit occurs
                      (e.currentTarget as HTMLImageElement).src = `https://picsum.photos/seed/${Math.abs(imagePrompt.length)}/940/760`;
                    }}
                  />
                  
                  {/* Glassmorphic decorative blur band */}
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/20 backdrop-blur-[2px] h-12" />
                </div>
              </div>

              {/* DYNAMIC WATERMARK FOOTER SEAL */}
              {showWatermark && (
                <div className="w-full flex items-center justify-between text-[26px] font-mono text-slate-400 mt-6 pt-6 border-t border-slate-500/10">
                  <span>🌌 فضاء حِجر للفيزياء</span>
                  <span>hagarphysics.space</span>
                </div>
              )}

            </div>

          </div>

          <p className="text-[11px] text-slate-500 text-center font-mono max-w-xs leading-relaxed">
            {isAr 
              ? "💡 نصيحة: بعد الانتهاء من التعديل، اضغط على زر التحميل بدقة عالية وسيقوم المتصفح بتصدير الملف فوراً بجودته الكاملة." 
              : "Tip: After editing, click export. The system renders the image at true 1080x1920 for high-quality uploads."}
          </p>
        </div>

      </div>
    </div>
  );
}
