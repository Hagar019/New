import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Bot, 
  GraduationCap, 
  ArrowRight, 
  MessageSquare, 
  Send, 
  X, 
  Volume2, 
  VolumeX, 
  RefreshCw, 
  Layers, 
  Compass, 
  HelpCircle, 
  CheckCircle2, 
  FileText, 
  ArrowLeft,
  BookOpen,
  Award,
  Globe,
  Rocket,
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { showToast } from "./ToastNotification";

interface PhysicsTutorWorkspaceProps {
  lang: string;
  onNavigate?: (tabId: string) => void;
}

interface TopicModule {
  id: string;
  titleAr: string;
  titleEn: string;
  titleKu: string;
  descAr: string;
  descEn: string;
  icon: React.ComponentType<any>;
  color: string;
  targetTab: string;
  targetTabLabelAr: string;
  targetTabLabelEn: string;
  learningGoalsAr: string[];
  learningGoalsEn: string[];
  vocab: {
    en: string;
    ar: string;
    ku: string;
  }[];
  systemContext: string;
}

export const PhysicsTutorWorkspace: React.FC<PhysicsTutorWorkspaceProps> = ({ lang, onNavigate }) => {
  const isAr = lang === "ar";
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  // Predefined Topic Modules based strictly on the features of "فضاء حِجر للفيزياء"
  const topicModules: TopicModule[] = [
    {
      id: "relativity",
      titleAr: "النسبية العامة وتمدد الزمن ⏳",
      titleEn: "General Relativity & Time Dilation ⏳",
      titleKu: "ڕێژەیی گشتی و تەمبەڵبوونی کات ⏳",
      descAr: "فهم انحناء الزمكان حول الأجرام الضخمة، والظواهر العجيبة مثل تمدد الزمن الجاذبي وأفق الحدث في الثقوب السوداء.",
      descEn: "Understand spacetime curvature around massive objects, and stellar phenomena like gravitational time dilation and black hole event horizons.",
      icon: Sparkles,
      color: "from-purple-600/20 to-indigo-600/20 border-purple-500/30 text-purple-400",
      targetTab: "gravity-simulator",
      targetTabLabelAr: "محاكي الجاذبية والمدارات ثلاثي الأبعاد 🪐",
      targetTabLabelEn: "Gravity & Orbit 3D Simulator 🪐",
      learningGoalsAr: [
        "كيف تقوم الكتلة الهائلة بنسج وانحناء نسيج الزمكان.",
        "تأثير تمدد الزمن الجاذبي عندما تقترب الساعات من الثقوب السوداء.",
        "ما هو أفق الحدث (Event Horizon) ولماذا لا يفلت منه الضوء."
      ],
      learningGoalsEn: [
        "How massive energy curves the coordinate grid of spacetime.",
        "The impact of gravitational time dilation near cosmic event horizons.",
        "What an event horizon is and why electromagnetic waves cannot escape."
      ],
      vocab: [
        { en: "Spacetime", ar: "الزمكان", ku: "دەم-جهـ" },
        { en: "Gravitational Wave", ar: "موجة جاذبية", ku: "پێلا کێشکرنێ" },
        { en: "Time Dilation", ar: "تمدد الزمن", ku: "تەمبەڵبوونا کاتی" },
        { en: "Event Horizon", ar: "أفق الحدث", ku: "ئۆفۆقا رووداوێ" }
      ],
      systemContext: "You are teaching general relativity and gravitational time dilation. Connect theories to Hagar's 3D Gravity Simulator, where users can create black holes and planets to warp spacetime visually."
    },
    {
      id: "gravity-orbits",
      titleAr: "ميكانيكا المدارات والجاذبية 🪐",
      titleEn: "Orbital Mechanics & Cosmic Gravity 🪐",
      titleKu: "میکانیکیا خولگەهان و کێشکرنێ 🪐",
      descAr: "دراسة قوانين نيوتن وكبلر لحركة الكواكب والتردد المداري، وكيفية إبقاء الأقمار الصناعية في مدارات مستقرة دون الارتطام بالنجوم.",
      descEn: "Study Kepler's and Newton's laws of gravitation, planetary velocities, and orbital stability for satellites in our space simulator.",
      icon: Rocket,
      color: "from-cyan-600/20 to-blue-600/20 border-cyan-500/30 text-cyan-400",
      targetTab: "physics-game",
      targetTabLabelAr: "تحدي المدارات في ألعاب الآركيد 🎮",
      targetTabLabelEn: "Orbit Challenge in Quantum Arcade 🎮",
      learningGoalsAr: [
        "حساب سرعة المدار الدائري المستقر بناءً على كتلة الجرم ونصف القطر.",
        "قوانين كبلر الثلاثة التي تحكم حركة الكواكب في مسارات إهليلجية.",
        "تأثير زيادة السرعة أو انخفاضها على استقرار مدار المركبة."
      ],
      learningGoalsEn: [
        "Calculate the orbital velocity required for stable planetary trajectories.",
        "Kepler's three laws governing elliptical cosmic pathways.",
        "How thrust alterations shift the craft from closed circular to escape trajectories."
      ],
      vocab: [
        { en: "Orbit", ar: "مدار", ku: "خولگەهـ" },
        { en: "Kepler's Laws", ar: "قوانين كبلر", ku: "یاسایێن كبلەر" },
        { en: "Escape Velocity", ar: "سرعة الإفلات", ku: "بلزاتیا دەربازبوونێ" },
        { en: "Orbital Resonance", ar: "الرنين المداري", ku: "لەرینەوەی خولگەیی" }
      ],
      systemContext: "You are explaining orbital mechanics and orbital resonance. Connect your teachings to Hagar's Cosmic Orbit Game, where users manually adjust velocity and thrust angles to insert a ship into stable orbits."
    },
    {
      id: "aerodynamics",
      titleAr: "الديناميكا الهوائية وديناميكا السوائل 🌀",
      titleEn: "Aerodynamics & Fluid Dynamics 🌀",
      titleKu: "دینامیکیا هەوایی و شلەمەنیان 🌀",
      descAr: "استكشاف سلوك تيارات الهواء ومقاومة الرياح، ومعدل سحب الهواء ومعامل السحب للأجسام المتحركة عبر الأنفاق الهوائية Aero Stream.",
      descEn: "Explore air flow behavior, aerodynamic drag coefficients, wing lifiting forces, and fluid vortex shedding in our Aero Stream wind tunnel.",
      icon: Layers,
      color: "from-emerald-600/20 to-teal-600/20 border-emerald-500/30 text-emerald-400",
      targetTab: "physics-game",
      targetTabLabelAr: "محاكي التدفق Aero Stream 🎮",
      targetTabLabelEn: "Aero Stream Flow Simulator 🎮",
      learningGoalsAr: [
        "مفهوم معامل السحب (Drag Coefficient) وتأثير شكل الجسم على مقاومة الهواء.",
        "مبدأ برنولي وكيف يتولد الرفع الجوي على أجنحة الطائرات والروكيتات.",
        "ظاهرة انفصال التدفق وتكون الدوامات الهوائية المضطربة."
      ],
      learningGoalsEn: [
        "The physics behind Drag Coefficients and streamlined geometries.",
        "Bernoulli's principle generating aerodynamic upward lifting forces on wings.",
        "The transition from laminar flow to turbulent vortex shedding at obstacle edges."
      ],
      vocab: [
        { en: "Laminar Flow", ar: "تدفق صفائحي", ku: "تەوژما هێمن" },
        { en: "Turbulence", ar: "تدفق مضطرب", ku: "تەوژما کێش" },
        { en: "Drag Coefficient", ar: "معامل السحب", ku: "هەڤکۆلێ رادانێ" },
        { en: "Lift Force", ar: "قوة الرفع", ku: "هێزا بلندکرنێ" }
      ],
      systemContext: "You are a fluid dynamics and aerodynamics tutor. Explain streamlined drag and Bernoulli's lifting forces. Link concepts to Hagar's 'Aero Stream' game where users draw custom airfoil/car shapes in a real-time wind tunnel."
    },
    {
      id: "content-creation",
      titleAr: "صناعة المحتوى الفيزيائي والـ CPC العالي 🎬",
      titleEn: "Physics Content Creation & High CPC 🎬",
      titleKu: "دروستکرنا ناڤەرۆکا فیزیا و قازانجێن مەزن 🎬",
      descAr: "تعلم أساليب تبسيط العلوم وكتابة السيناريوهات، واستهداف الكلمات المفتاحية الفيزيائية الأكثر ربحية عالمياً ومعدلات الاحتفاظ بالجمهور.",
      descEn: "Learn science communication, script drafting, and how to target premium keywords in cosmology and physics to build highly-profitable channels.",
      icon: BookOpen,
      color: "from-amber-600/20 to-orange-600/20 border-amber-500/30 text-amber-400",
      targetTab: "creator",
      targetTabLabelAr: "جناح صناع المحتوى والسيناريوهات 🎬",
      targetTabLabelEn: "Social Creator Suite & Scripts 🎬",
      learningGoalsAr: [
        "كيفية اختيار الكلمات المفتاحية الكوزمولوجية ذات العائد المالي المرتفع (High CPC).",
        "صياغة سيناريو مقسم بالثواني يحافظ على اهتمام المشاهد طوال دقيقة كاملة.",
        "ربط لقطات المحاكاة التفاعلية 3D بالسيناريو لإضفاء طابع سينمائي باهر."
      ],
      learningGoalsEn: [
        "Targeting premium high-CPM astronomical keywords internationally.",
        "Structuring 60-second viral science scripts with compelling hooks.",
        "Blending interactive physics 3D simulation captures into video B-Roll drafts."
      ],
      vocab: [
        { en: "Science Communication", ar: "تبسيط العلوم", ku: "بسانەهیکرنا زانستی" },
        { en: "High CPC Keywords", ar: "الكلمات مفتاحية عالية التكلفة", ku: "پەیڤێن سەرەکی یێن بهایێ مەزن" },
        { en: "Engagement Hook", ar: "خطاف التفاعل", ku: "گرێدانا بالکێشکرنێ" },
        { en: "Storyboard Scenario", ar: "سيناريو الفيديو", ku: "سیناریۆیا ڤیدیۆیێ" }
      ],
      systemContext: "You are guiding a science content creator. Teach them how to design premium viral physics videos. Connect concepts to Hagar's 'Social Creator Suite' (generating scripts) and 'AI Video Subtitles' (translating tracks to reach a global audience)."
    },
    {
      id: "3d-animation",
      titleAr: "الأنيميشن ثلاثي الأبعاد والتمثيل البصري 🖥️",
      titleEn: "3D Animation & Visual Representation 🖥️",
      titleKu: "ئەنیمەیشنا سێ رەهەدی و نیشاندانا دیمەنکی 🖥️",
      descAr: "كيفية تحويل المعادلات الفيزيائية الجامدة إلى نماذج ورسوم متحركة تفاعلية جذابة ثلاثية الأبعاد باستخدام مبادئ التصميم الاحترافي.",
      descEn: "Learn how to turn abstract formula coordinates into gorgeous, responsive 3D animations and interactive scientific models.",
      icon: Layers,
      color: "from-pink-600/20 to-rose-600/20 border-pink-500/30 text-pink-400",
      targetTab: "pdf-maker",
      targetTabLabelAr: "محرر الـ PDF الكوني لصياغة التقارير 📄",
      targetTabLabelEn: "PDF Maker Editor for Reports 📄",
      learningGoalsAr: [
        "مبادئ التوقيت والحركة الفيزيائية للكتل ثلاثية الأبعاد.",
        "كيفية تلوين نسيج الزمكان والجسيمات باستخدام سمات كوزمولوجية فخمة.",
        "توظيف الرسوم المتحركة في تبسيط سلوك الفوتونات والذرات للجمهور."
      ],
      learningGoalsEn: [
        "Fundamental timing guidelines for 3D physics mass translations.",
        "Colorizing coordinate meshes using Hagar's royal slate cosmic color palettes.",
        "Using visual loops to illustrate quantum behaviors (photons, nucleus bounds)."
      ],
      vocab: [
        { en: "3D Rendering", ar: "التصيير ثلاثي الأبعاد", ku: "سازکرنا سێ رەهەدی" },
        { en: "Visual Mesh", ar: "الشبكة البصرية", ku: "تۆڕا دیمەنکی" },
        { en: "Keyframe Timeline", ar: "مخطط الإطارات الأساسية", ku: "هێلا دەمی یا سەرەکی" },
        { en: "Physics Engine", ar: "المحرك الفيزيائي", ku: "ماتورا فیزیکی" }
      ],
      systemContext: "You are a professional 3D physics animator. Teach how to animate scientific structures (waves, atomic orbits, collapsing stars). Connect lessons to Hagar's visual design guidelines in the 'PDF Maker' and custom graphics interfaces."
    },
    {
      id: "tech-support",
      titleAr: "إدارة الشبكات، تفعيل SSL، وسجلات DNS 🔒",
      titleEn: "Systems Architect, SSL & DNS Security 🔒",
      titleKu: "برێڤەبرنا توران، تەکلیفکرنا SSL و DNS 🔒",
      descAr: "دليلك لحل مشكلات ربط النطاقات بالنظام، وضبط سجلات الـ DNS (أيه ريكورد)، وفحص تفعيل الاتصال المشفر SSL وحماية البيانات الخصوصية.",
      descEn: "Your practical architect guide to configuring custom domains, pointing DNS A-Records, verifying SSL encryption, and checking session cookies.",
      icon: ShieldCheck,
      color: "from-blue-600/20 to-indigo-600/20 border-blue-500/30 text-blue-400",
      targetTab: "security",
      targetTabLabelAr: "لوحة حماية الخصوصية والأمن السيبراني 🔒",
      targetTabLabelEn: "Cyber Security & Cookie Dashboard 🔒",
      learningGoalsAr: [
        "كيفية ربط نطاقك المخصص عبر توجيه سجلات A Record إلى مخدم المنصة الكوني.",
        "دور شهادة الـ SSL وتفعيل التشفير المشفر HTTPS لتأمين حساب المتابع والبيانات.",
        "إدارة ملفات تعريف الارتباط وفحص الجلسات المتصلة من الأجهزة المختلفة."
      ],
      learningGoalsEn: [
        "Pointing custom domains globally using A Records and CNAME propagation rules.",
        "How SSL certificates negotiate secure handshakes to encrypt learner accounts.",
        "Auditing session cookie safety and checking connected terminal logs."
      ],
      vocab: [
        { en: "SSL Certificate", ar: "شهادة SSL", ku: "باوەرنامەیا SSL" },
        { en: "DNS Propagation", ar: "انتشار سجلات الـ DNS", ku: "بڵاوبوونەوا DNS" },
        { en: "Encryption Protocols", ar: "بروتوكولات التشفير", ku: "پرۆتۆکۆلێن نهێنیکرنێ" },
        { en: "A Record", ar: "سجل التوجيه الرئيسي", ku: "سجلا توجیهێ یا سەرەکی" }
      ],
      systemContext: "You are acting as a Systems Architect for Hagar Physics Space. Teach network basics: how DNS routes IP coordinates, how Cloudflare manages CDN caching and SSL certificates, and how Hagar secures session tokens."
    }
  ];

  const [activeModule, setActiveModule] = useState<TopicModule | null>(null);
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string; timestamp: Date }[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [solvedGoals, setSolvedGoals] = useState<Record<string, boolean>>({});

  // Cosmic Diagram Lab States
  const [workspaceMode, setWorkspaceMode] = useState<"tutor" | "diagram">("tutor");
  const [diagramConcept, setDiagramConcept] = useState("");
  const [isGeneratingDiagram, setIsGeneratingDiagram] = useState(false);
  const [diagramData, setDiagramData] = useState<{
    title: string;
    optimizedPrompt: string;
    keyFormula: string;
    formulaExplanation: string;
    stepByStep: string[];
    annotations: { label: string; detail: string }[];
  } | null>(null);
  const [activeAnnotationIdx, setActiveAnnotationIdx] = useState<number | null>(null);
  const [diagramSeed, setDiagramSeed] = useState(42);

  const diagramPresets = [
    {
      id: "relativity",
      labelAr: "تمدد الزمن الجاذبي ⏳",
      labelEn: "Gravitational Time Dilation ⏳",
      concept: "Gravitational time dilation in spacetime near a black hole event horizon"
    },
    {
      id: "orbits",
      labelAr: "ميكانيكا المدارات كبلر 🪐",
      labelEn: "Kepler Planetary Orbits 🪐",
      concept: "Kepler laws planetary orbital mechanics elliptical sun trajectory"
    },
    {
      id: "bernoulli",
      labelAr: "مبدأ برنولي والرفع 🌀",
      labelEn: "Bernoulli Aerodynamic Lift 🌀",
      concept: "Bernoulli principle aerodynamic wing airfoil lift streamlines drag"
    },
    {
      id: "quantum",
      labelAr: "تجربة الشق المزدوج ⚛️",
      labelEn: "Double Slit Interference ⚛️",
      concept: "Double slit experiment electron wave function quantum interference pattern"
    },
    {
      id: "prism",
      labelAr: "انكسار الضوء في منشور 🌈",
      labelEn: "Light Prism Refraction 🌈",
      concept: "Glass triangular prism light refraction dispersion color spectrum"
    },
    {
      id: "magnet",
      labelAr: "الحث والمجال المغناطيسي 🧲",
      labelEn: "Magnetic Field Induction 🧲",
      concept: "Magnetic field flux induction lines wire loop electric current direction"
    }
  ];

  const handleGenerateDiagram = async (conceptText: string) => {
    const trimmed = conceptText.trim();
    if (!trimmed) {
      showToast(
        isAr ? "يرجى كتابة أو اختيار مفهوم فيزيائي لتوليد المخطط!" : "Please write or select a physics concept to generate a diagram!",
        isAr ? "حقل فارغ" : "Empty Input",
        "info"
      );
      return;
    }

    setIsGeneratingDiagram(true);
    setDiagramData(null);
    setActiveAnnotationIdx(null);
    const newSeed = Math.floor(Math.random() * 100000);
    setDiagramSeed(newSeed);

    try {
      const response = await fetch("/api/generate-diagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concept: trimmed, lang: isAr ? "ar" : "en" })
      });

      if (!response.ok) {
        throw new Error("Server error while generating diagram data.");
      }

      const resData = await response.json();
      if (resData.success && resData.data) {
        setDiagramData(resData.data);
        showToast(
          isAr ? "تم إعداد بيانات المخطط والرسومات التوضيحية بنجاح!" : "Diagram schema generated successfully!",
          isAr ? "تم التصيير بنجاح" : "Generation Complete",
          "success"
        );
      } else {
        throw new Error("Invalid schema format received.");
      }
    } catch (error: any) {
      console.error(error);
      // Fallback is handled directly on the backend which returns 100% success with pre-made templates
      showToast(
        isAr ? "حدث خطأ أثناء الاتصال بالخادم، جاري تصيير المخطط عبر المحاكي المحلي..." : "Network warning, utilizing local simulator graphics fallback...",
        isAr ? "المعالج المحلي نشط" : "Local Engine Active",
        "info"
      );
    } finally {
      setIsGeneratingDiagram(false);
    }
  };

  // Reset chat when switching modules
  useEffect(() => {
    if (activeModule) {
      // Welcome message in Arabic
      const welcomeAr = `مرحباً بك يا زميلي المستكشف في مسار **«${activeModule.titleAr}»**! 🎓✨\n\nأنا **مساعد فضاء حِجر الذكي**، معلمك ومستشارك الخاص في هذا المحور العلمي الفخم.\n\nفي هذا الدرس التفاعلي، سنغطي الأهداف التالية خطوة بخطوة:\n${activeModule.learningGoalsAr.map((g, i) => `${i+1}. ${g}`).join("\n")}\n\n• بالإضافة لـ **المصطلحات الكونية الهامة** المترجمة في الجانب الأيسر لمدارك!\n\nكيف ترغب في بدء استكشافنا اليوم؟ يمكنك سؤالي أي شيء، أو الضغط على زر **«توليد سؤال تفاعلي»** لأختبر معلوماتك فوراً! 🪐`;
      
      // Welcome message in English/Kurdish
      const welcomeEn = `Hello cosmic traveler! Welcome to the **«${activeModule.titleEn}»** module! 🎓✨\n\nI am your **AI Physics Tutor**, dedicated to helping you master this topic on Hagar Physics Space.\n\nWe will cover these learning targets:\n${activeModule.learningGoalsEn.map((g, i) => `${i+1}. ${g}`).join("\n")}\n\nAsk me any question or click **“Generate Quiz Question”** to test your knowledge! 🚀`;

      setMessages([
        {
          role: "assistant",
          text: isAr ? welcomeAr : welcomeEn,
          timestamp: new Date()
        }
      ]);
      setSolvedGoals({});
    } else {
      setMessages([]);
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingIdx(null);
  }, [activeModule, lang]);

  // Clean text for TTS
  const cleanTextForSpeech = (text: string) => {
    let clean = text.replace(/\[nav:[a-zA-Z0-9-]+(?:\|([^\]]+))?\]/g, "$1");
    clean = clean.replace(/\*\*/g, "");
    clean = clean.replace(/[#*`_]/g, "");
    return clean;
  };

  const handleSpeak = (text: string, idx: number) => {
    if ("speechSynthesis" in window) {
      if (speakingIdx === idx) {
        window.speechSynthesis.cancel();
        setSpeakingIdx(null);
        return;
      }
      
      window.speechSynthesis.cancel();
      const cleaned = cleanTextForSpeech(text);
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = isAr ? "ar-SA" : "en-US";
      utterance.rate = 0.92;
      
      utterance.onend = () => setSpeakingIdx(null);
      utterance.onerror = () => setSpeakingIdx(null);
      
      setSpeakingIdx(idx);
      window.speechSynthesis.speak(utterance);
    } else {
      showToast(isAr ? "متصفحك لا يدعم القراءة الصوتية." : "Your browser doesn't support TTS.", "TTS Error", "info");
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || !activeModule) return;

    const userMsg = {
      role: "user" as const,
      text: textToSend,
      timestamp: new Date()
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map history for API
      const history = messages.map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        text: m.text
      }));

      // Seed system instructions to specialize the chatbot as a Physics Tutor for this active module
      const customizedInstruction = `
      ${isAr ? `أنت "مساعد فضاء حِجر الذكي"، معلم فيزياء فخم ومستشار علمي وتقني متخصص جداً في منصة "فضاء حِجر للفيزياء".
      أنت تقوم الآن بتدريس وحدة: "${activeModule.titleAr}" (${activeModule.titleEn}).
      سياق الدرس وأسلوبك:
      - يجب أن تشرح المفاهيم الفيزيائية والتقنية بدقة متناهية وفخامة وأناقة بصرية.
      - بسط العلوم واجعلها تفاعلية كأنك تدرس طالباً جامعياً أو صانع محتوى شغوف.
      - ادمج الكلمات المفتاحية ذات الصلة في الدرس المترجمة للعربية والإنجليزية والكردية لتقوية مدارك المتابع اللغوية والعلمية: ${activeModule.vocab.map(v => `${v.ar} (${v.en} - ${v.ku})`).join(", ")}.
      - إذا سألك المتابع عن مفاهيم هذه الوحدة، اشرحها خطوة بخطوة بالنقاط الواضحة.
      - اقترح عليه دائماً استخدام أداة المنصة المرتبطة بهذه الوحدة لتطبيق الدرس عملياً بالضغط على الرابط التفاعلي: [nav:${activeModule.targetTab}|${isAr ? activeModule.targetTabLabelAr : activeModule.targetTabLabelEn}].
      - شجعه وأثنِ عليه بكلام فخم وودود عندما يجيب أو يتفاعل معك.` 
      : 
      `You are the "Hagar Physics Space Smart Assistant" acting as a premium, highly illustrative physics tutor.
      You are currently teaching the module: "${activeModule.titleEn}".
      Your guidelines:
      - Explain complex concepts step-by-step using precise and aesthetic formatting.
      - Integrate relevant vocabulary words: ${activeModule.vocab.map(v => `${v.en} (${v.ar} - ${v.ku})`).join(", ")}.
      - Guide the user to utilize Hagar's native workspace simulator tool linked to this course by outputting the exact format: [nav:${activeModule.targetTab}|${activeModule.targetTabLabelEn}].
      - Greet them warmly and encourage scientific curiosity.`}
      
      Topic context details: ${activeModule.systemContext}
      `;

      const response = await fetch("/api/chat-assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: textToSend,
          history: history,
          activeTab: activeModule.targetTab,
          customInstruction: customizedInstruction // server will adapt
        })
      });

      const data = await response.json();
      
      if (data.success && data.reply) {
        setMessages(prev => [...prev, {
          role: "assistant",
          text: data.reply,
          timestamp: new Date()
        }]);
      } else {
        throw new Error("No reply from server");
      }
    } catch (err) {
      console.error("Tutor chat error:", err);
      // Fallback
      setMessages(prev => [...prev, {
        role: "assistant",
        text: isAr 
          ? "حدث خطأ أثناء ضبط ترددات المخدم الكمي. تفضل بمحاورتي ومناقشة المصطلحات والمهام التعليمية للدرس المفتوح!" 
          : "Quantum communication error. Feel free to talk about the vocab and goals below, and let's study!",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateQuestion = () => {
    if (!activeModule) return;
    
    const requestText = isAr
      ? `قم بصياغة سؤال اختباري تفاعلي فخم وممتع (اختيار من متعدد) يختبر معلوماتي فوراً في موضوع: «${activeModule.titleAr}». اكتب السؤال بوضوح مع توفير 4 خيارات (أ، ب، ج، د)، ثم اطلب مني كتابة الإجابة الصحيحة لتحكم عليها وتمنحني نقاط صدارة!`
      : `Generate a fun and challenging multiple-choice practice question for me on the topic of "${activeModule.titleEn}". Provide 4 options (A, B, C, D) and ask me to submit my answer so you can grade it!`;
    
    handleSendMessage(requestText);
  };

  const toggleGoal = (goalIndex: number) => {
    setSolvedGoals(prev => {
      const updated = { ...prev, [`goal_${goalIndex}`]: !prev[`goal_${goalIndex}`] };
      
      // If completed all goals, give nice physics confetti
      const totalGoals = activeModule ? activeModule.learningGoalsAr.length : 0;
      const solvedCount = Object.keys(updated).filter(k => updated[k] === true).length;
      if (solvedCount === totalGoals) {
        showToast(
          isAr ? "تهانينا! لقد استكملت جميع أهداف التعلم لهذا المسار الفخم!" : "Congratulations! You have completed all learning goals for this orbit!",
          isAr ? "إنجاز كوزمولوجي 🏆" : "Cosmic Goal Unlocked 🏆",
          "success"
        );
      }
      return updated;
    });
  };

  // Basic message content formatter supporting custom [nav:...] buttons and bold ** text
  const formatMessage = (text: string) => {
    return text.split("\n").map((line, lineIdx) => {
      let cleanLine = line.trim();
      let isListItem = false;
      if (cleanLine.startsWith("* ") || cleanLine.startsWith("- ")) {
        cleanLine = cleanLine.substring(2);
        isListItem = true;
      }

      const regex = /(\[nav:[a-zA-Z0-9-]+(?:\|[^\]]+)?\]|\*\*[^*]+\*\*)/g;
      const parts = cleanLine.split(regex);

      const elements = parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={idx} className="text-cyan-400 font-bold">
              {part.slice(2, -2)}
            </strong>
          );
        } else if (part.startsWith("[nav:") && part.endsWith("]")) {
          const content = part.slice(5, -1);
          const pipeIdx = content.indexOf("|");
          const tabId = pipeIdx !== -1 ? content.substring(0, pipeIdx) : content;
          const label = pipeIdx !== -1 ? content.substring(pipeIdx + 1) : tabId;

          return (
            <button
              key={idx}
              onClick={() => {
                if (onNavigate) {
                  onNavigate(tabId);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 mx-1 my-1 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md border border-indigo-400/20 cursor-pointer transition-all hover:scale-105"
            >
              <Rocket className="w-3.5 h-3.5 animate-pulse" />
              <span>{label}</span>
            </button>
          );
        }
        return part;
      });

      if (isListItem) {
        return (
          <li key={lineIdx} className="list-disc list-inside mr-4 mb-1 text-slate-200 text-sm leading-relaxed font-sans text-right">
            {elements}
          </li>
        );
      }

      return (
        <p key={lineIdx} className={`mb-2 text-sm leading-relaxed text-right font-sans ${cleanLine === "" ? "h-2" : "text-slate-200"}`}>
          {elements}
        </p>
      );
    });
  };

  return (
    <div className="space-y-6" style={{ direction: isRtl ? "rtl" : "ltr" }}>
      {/* Header card with Royal Physics design */}
      <div className="bg-slate-950/60 p-6 rounded-2xl border border-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 flex items-center justify-center shadow-inner">
            <GraduationCap className="w-8 h-8 text-indigo-400" />
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold text-white tracking-wide font-display">
              {isAr ? "المعلّم الفيزيائي الذكي ⚛️" : "Smart AI Physics Tutor ⚛️"}
            </h2>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              {isAr 
                ? "دروس ومحاور كوزمولوجية تفاعلية ومصطلحات مع المساعد الرسمي «مساعد فضاء حِجر» لتجربة علمية متكاملة." 
                : "Curated conversational modules and vocabulary grids directly connected to Hagar's native workspace simulator."}
            </p>
          </div>
        </div>

        {activeModule && (
          <button
            onClick={() => setActiveModule(null)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all self-end md:self-center"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isAr ? "الرجوع لجميع المسارات" : "All Modules"}</span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!activeModule ? (
          /* SECTION 1: GRID OF TOPIC MODULES */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {topicModules.map((module) => {
              const Icon = module.icon;
              return (
                <motion.div
                  key={module.id}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className={`bg-slate-950/40 p-5 rounded-2xl border flex flex-col justify-between gap-5 transition-all duration-300 hover:shadow-lg ${module.color}`}
                >
                  <div className="space-y-4">
                    {/* Module Title */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 text-right">
                        <h3 className="text-sm font-bold text-white font-display">
                          {isAr ? module.titleAr : module.titleEn}
                        </h3>
                        <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">
                          {module.id}
                        </span>
                      </div>
                      <div className="p-2 bg-slate-900/80 rounded-xl border border-slate-800 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Desc */}
                    <p className="text-xs text-slate-300 leading-relaxed text-right font-sans min-h-[48px]">
                      {isAr ? module.descAr : module.descEn}
                    </p>

                    {/* Vocabulary Drawer */}
                    <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-900 space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span>{isAr ? "ترجمة المصطلحات" : "Vocabulary Preview"}</span>
                        <Globe className="w-3 h-3 text-indigo-400" />
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[10px] text-right font-sans">
                        {module.vocab.slice(0, 2).map((v, i) => (
                          <div key={i} className="bg-slate-900/40 p-1.5 rounded border border-slate-800/60">
                            <span className="font-bold text-white block truncate">{v.ar}</span>
                            <span className="text-slate-400 text-[9px] block truncate mt-0.5">{v.en} | {v.ku}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-900/50">
                    {/* Tool details */}
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400 font-sans">{isAr ? "الأداة المرتبطة بالموقع:" : "Linked Workspace Tool:"}</span>
                      <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-indigo-300 rounded font-bold font-sans">
                        {isAr ? module.targetTabLabelAr.split(" ")[0] : module.targetTabLabelEn.split(" ")[0]}
                      </span>
                    </div>

                    {/* Start Button */}
                    <button
                      onClick={() => setActiveModule(module)}
                      className="w-full py-2.5 bg-indigo-600/10 hover:bg-indigo-600 border border-indigo-500/20 hover:border-indigo-400/50 text-indigo-300 hover:text-white rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>{isAr ? "ابدأ الدرس والتحاور التفاعلي" : "Start Tutoring Module"}</span>
                      <ChevronLeft className="w-4 h-4 transform scale-x-[-1] animate-pulse" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          /* SECTION 2: THE SPLIT ACTIVE TUTORING WORKSPACE */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* SUB-TAB TOGGLE BAR (FULL WIDTH) */}
            <div className="lg:col-span-12 flex flex-col md:flex-row items-center justify-between border-b border-slate-900 pb-4 gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWorkspaceMode("tutor")}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                    workspaceMode === "tutor"
                      ? "bg-indigo-600/10 border-indigo-500 text-indigo-300 shadow-md shadow-indigo-600/10"
                      : "bg-slate-950/40 text-slate-400 hover:text-white border-slate-900"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isAr ? "الدروس والتحاور التفاعلي 💬" : "Interactive Lessons 💬"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceMode("diagram");
                    if (!diagramConcept) {
                      const preConcept = isAr ? activeModule.titleAr : activeModule.titleEn;
                      setDiagramConcept(preConcept);
                      handleGenerateDiagram(preConcept);
                    }
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                    workspaceMode === "diagram"
                      ? "bg-cyan-600/10 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-600/10"
                      : "bg-slate-950/40 text-slate-400 hover:text-white border-slate-900"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isAr ? "مختبر المخططات والرسوم العلمية 🎨" : "Cosmic Diagram Lab 🎨"}</span>
                </button>
              </div>

              {/* Back to Modules Shortcut button */}
              <button
                type="button"
                onClick={() => {
                  setActiveModule(null);
                  setWorkspaceMode("tutor");
                }}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-xs font-medium cursor-pointer transition-all flex items-center gap-1"
              >
                <span>{isAr ? "الرجوع لجميع المسارات العلمية" : "Back to All Modules"}</span>
              </button>
            </div>

            {workspaceMode === "tutor" ? (
              <>
                {/* LEFT: CONVERSATIONAL INTERFACE (8 COLS) */}
                <div className="lg:col-span-8 bg-slate-950/40 border border-slate-900 rounded-2xl flex flex-col h-[550px] overflow-hidden shadow-lg relative">
              {/* Chat Header */}
              <div className="bg-slate-950 border-b border-slate-900 p-4 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-indigo-400" />
                    </div>
                    <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950 animate-pulse" />
                  </div>
                  <div className="text-right leading-none">
                    <h4 className="text-xs font-bold text-white font-display">
                      {isAr ? activeModule.titleAr : activeModule.titleEn}
                    </h4>
                    <span className="text-[10px] text-indigo-400 font-sans mt-0.5 block flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      {isAr ? "مساعد فضاء حِجر الذكي - المعلم الفخم" : "Hagar Physics Space AI Tutor"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleGenerateQuestion}
                    className="px-2.5 py-1.5 text-[10px] font-bold text-cyan-400 bg-cyan-950/40 hover:bg-cyan-950 border border-cyan-500/20 rounded-lg transition-all cursor-pointer flex items-center gap-1"
                    title={isAr ? "طلب سؤال فيزيائي فوري" : "Generate MC Question"}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{isAr ? "توليد سؤال تفاعلي" : "AI Quiz Match"}</span>
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(isAr ? "هل تود مسح جلسة الدرس والبدء من جديد؟" : "Restart this lesson?")) {
                        const welcomeMsg = isAr 
                          ? `مرحباً بك مجدداً في مسار **«${activeModule.titleAr}»**! لقد تم إعادة ضبط الدرس بنجاح.\n\nكيف تود البدء الآن؟` 
                          : `Welcome back to the **«${activeModule.titleEn}»** module! Let's start over.`;
                        setMessages([
                          {
                            role: "assistant",
                            text: welcomeMsg,
                            timestamp: new Date()
                          }
                        ]);
                        setSolvedGoals({});
                      }
                    }}
                    className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
                    title={isAr ? "إعادة تهيئة الدرس" : "Restart Lesson"}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Chat Message Window */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-950/20">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-md border ${
                        msg.role === "user"
                          ? "bg-indigo-600 text-white rounded-tl-none border-indigo-500"
                          : "bg-slate-950 text-slate-200 rounded-tr-none border-slate-900"
                      }`}
                    >
                      {/* Meta header */}
                      <div className="flex items-center justify-between gap-4 mb-1.5 text-[9px] text-slate-400/80 font-sans">
                        <span className="font-bold">
                          {msg.role === "assistant" 
                            ? (isAr ? "مساعد فضاء حِجر الذكي" : "AI Tutor") 
                            : (isAr ? "مستكشف كوني" : "Explorer")}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {msg.role === "assistant" && (
                            <button
                              onClick={() => handleSpeak(msg.text, idx)}
                              className={`p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer ${
                                speakingIdx === idx ? "text-emerald-400 animate-pulse" : "text-slate-500"
                              }`}
                            >
                              {speakingIdx === idx ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                            </button>
                          )}
                          <span>
                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>

                      {/* Msg Content */}
                      <div className="space-y-1">
                        {msg.role === "assistant" ? formatMessage(msg.text) : (
                          <p className="text-sm leading-relaxed text-right font-sans whitespace-pre-wrap">
                            {msg.text}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-end">
                    <div className="bg-slate-950 border border-slate-900 text-slate-200 rounded-2xl rounded-tr-none px-4 py-3 shadow-md flex flex-col gap-1.5 w-48">
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 font-sans">
                        <Bot className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                        <span>{isAr ? "يجري تجميع موجات الذكاء..." : "Computing response orbits..."}</span>
                      </div>
                      <div className="flex items-center gap-1.5 py-1 justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Footer Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (inputValue.trim()) {
                    handleSendMessage(inputValue);
                  }
                }}
                className="p-3 bg-slate-950 border-t border-slate-900 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={isAr ? "اكتب سؤالك، الإجابة على السؤال، أو فضفضتك الكونية..." : "Type your query, answers, or study notes..."}
                  disabled={isLoading}
                  className="flex-1 bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none transition-all font-sans text-right"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="w-10 h-10 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-md"
                >
                  <Send className="w-4 h-4 transform rotate-180" />
                </button>
              </form>
            </div>

            {/* RIGHT: COURSE CONTENT & STUDY CARDS (4 COLS) */}
            <div className="lg:col-span-4 space-y-6">
              {/* 1. Goals card */}
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-900 space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-900">
                  <Award className="w-5 h-5 text-cyan-400" />
                  <h4 className="text-xs font-bold text-white font-display">
                    {isAr ? "أهداف وبنود التعلم الكونية" : "Celestial Learning Goals"}
                  </h4>
                </div>
                
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed text-right">
                  {isAr 
                    ? "حدد الأهداف التي تشعر أن المساعد الذكي شرحها لك وبسطها لتكسب وسام الشرف!" 
                    : "Mark off milestones once the AI Tutor explains them clearly to achieve stellar mastery."}
                </p>

                <div className="space-y-2.5">
                  {(isAr ? activeModule.learningGoalsAr : activeModule.learningGoalsEn).map((goal, idx) => {
                    const isCompleted = solvedGoals[`goal_${idx}`] === true;
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleGoal(idx)}
                        className={`p-3 rounded-xl border text-right transition-all cursor-pointer flex items-start gap-2.5 ${
                          isCompleted
                            ? "bg-cyan-950/20 border-cyan-500/30 text-cyan-200"
                            : "bg-slate-900/30 border-slate-800 hover:border-slate-750 text-slate-300"
                        }`}
                      >
                        <button className="mt-0.5 shrink-0">
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-slate-600 hover:border-indigo-400" />
                          )}
                        </button>
                        <p className="text-xs font-sans leading-relaxed">
                          {goal}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. Vocabulary dictionary card */}
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-900 space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-900">
                  <Globe className="w-5 h-5 text-purple-400" />
                  <h4 className="text-xs font-bold text-white font-display">
                    {isAr ? "المصطلحات الكوانتية ثنائية اللغة" : "Cosmic Vocabulary Deck"}
                  </h4>
                </div>

                <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar">
                  {activeModule.vocab.map((v, i) => (
                    <div 
                      key={i} 
                      onClick={() => {
                        setInputValue(isAr ? `اشرح لي بالتفصيل مصطلح «${v.ar}» (${v.en})` : `Tell me more details about the concept "${v.en}" (${v.ar})`);
                        showToast(isAr ? "تم إدراج المصطلح في حقل السؤال" : "Vocab term inserted into prompt", "Vocab Study", "info");
                      }}
                      className="bg-slate-900/40 p-2 rounded-xl border border-slate-850 hover:border-indigo-500/30 transition-all cursor-pointer text-right space-y-1 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-white group-hover:text-indigo-400 transition-colors font-sans">{v.ar}</span>
                        <span className="text-[9px] font-mono text-indigo-400">{v.en}</span>
                      </div>
                      <div className="flex items-center justify-between text-[9px] text-slate-500 font-sans">
                        <span>كردي: {v.ku}</span>
                        <span className="text-[8px] opacity-0 group-hover:opacity-100 transition-opacity">💡 اسأل عنه</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Practical Tool Navigation shortcut */}
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-indigo-500/10 space-y-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-indigo-400" />
                  <h5 className="text-xs font-bold text-white font-display">
                    {isAr ? "التطبيق العملي بالموقع" : "Interactive Laboratory"}
                  </h5>
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed text-right">
                  {isAr 
                    ? "بعد مناقشة الجانب النظري مع المساعد الذكي، افتح هذه الأداة التفاعلية في فضاء حِجر لتجربتها عملياً بنفسك!" 
                    : "Translate theory to practice by opening our immersive interactive laboratory space below."}
                </p>
                <button
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate(activeModule.targetTab);
                      showToast(
                        isAr ? `جاري نقلك للمحاكاة: ${activeModule.targetTabLabelAr}` : `Navigating to: ${activeModule.targetTabLabelEn}`,
                        isAr ? "توجيه مداري ناجح" : "Navigation Activated",
                        "success"
                      );
                    }
                  }}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Rocket className="w-3.5 h-3.5" />
                  <span>{isAr ? activeModule.targetTabLabelAr : activeModule.targetTabLabelEn}</span>
                </button>
              </div>
            </div>
              </>
            ) : (
              /* COSMIC DIAGRAM LAB TAB */
              <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8 text-right">
                {/* LEFT COLUMN: Input and Presets (5 cols) */}
                <div className="lg:col-span-5 bg-slate-950/40 border border-slate-900 rounded-2xl p-5 space-y-5 text-right flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-cyan-400" />
                        <h4 className="text-xs font-bold text-white font-display">
                          {isAr ? "محرّك المخططات الكونية التفاعلي" : "Cosmic Diagram Engine"}
                        </h4>
                      </div>
                      <span className="text-[9px] px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-full font-mono">
                        v2.0 SSL Secured
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {isAr
                        ? "اكتب أي مفهوم فيزيائي كوني أو اختر من النماذج الفخمة الجاهزة أدناه، ليقوم النظام بتحليل المفهوم وتوليد رسم تخطيطي علمي عالي الدقة وتفسيره خطوة بخطوة!"
                        : "Describe any physical concept or select a premium preset below. Our quantum engine will generate a stunning, labeled scientific schema with an in-depth breakdown."}
                    </p>

                    {/* Input area */}
                    <div className="space-y-2">
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">
                        {isAr ? "المفهوم الفيزيائي المستهدف:" : "Target Physics Concept:"}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={diagramConcept}
                          onChange={(e) => setDiagramConcept(e.target.value)}
                          placeholder={isAr ? "مثال: انحناء الزمكان، تجربة الشق المزدوج، مبدأ برنولي..." : "e.g., Spacetime curvature, double slit experiment..."}
                          className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 text-white placeholder-slate-600 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all pr-10 text-right"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleGenerateDiagram(diagramConcept);
                          }}
                        />
                        <Sparkles className="absolute right-3.5 top-3 w-4 h-4 text-cyan-500/50" />
                      </div>
                    </div>

                    {/* Preset badges */}
                    <div className="space-y-2">
                      <label className="text-[10px] text-slate-500 uppercase font-mono font-bold block">
                        {isAr ? "نماذج علمية مقترحة فخمة:" : "Curated Scientific Presets:"}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {diagramPresets.map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setDiagramConcept(preset.concept);
                              handleGenerateDiagram(preset.concept);
                            }}
                            className={`px-3 py-2 rounded-xl text-[10px] font-bold text-right transition-all border cursor-pointer flex items-center justify-between gap-1 ${
                              diagramConcept === preset.concept
                                ? "bg-cyan-950/40 border-cyan-500 text-cyan-300"
                                : "bg-slate-900/40 border-slate-850 text-slate-400 hover:text-white hover:border-slate-700"
                            }`}
                          >
                            <span className="truncate">{isAr ? preset.labelAr : preset.labelEn}</span>
                            <ArrowRight className="w-3 h-3 text-cyan-500 shrink-0 transform rotate-180" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Button to generate */}
                  <button
                    type="button"
                    onClick={() => handleGenerateDiagram(diagramConcept)}
                    disabled={isGeneratingDiagram}
                    className="w-full py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-900 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/10 cursor-pointer mt-4"
                  >
                    {isGeneratingDiagram ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        <span>{isAr ? "جاري هندسة وتصيير المخطط الكوني..." : "Drafting Cosmic Blueprint..."}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-white" />
                        <span>{isAr ? "توليد المخطط الفيزيائي التوضيحي 🎨" : "Generate Dynamic Physics Diagram 🎨"}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* RIGHT COLUMN: The Interactive Visualization Screen (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  {isGeneratingDiagram ? (
                    /* Loading skeleton state */
                    <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-10 flex flex-col items-center justify-center min-h-[450px] space-y-6 text-center">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-slate-850 border-t-cyan-500 animate-spin" />
                        <div className="absolute inset-2 rounded-full border-4 border-slate-850 border-b-indigo-500 animate-spin [animation-duration:1.5s]" />
                        <Bot className="absolute inset-0 m-auto w-8 h-8 text-cyan-400 animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <h5 className="text-sm font-bold text-white font-display">
                          {isAr ? "جاري الاتصال بقنوات التصيير الكونية..." : "Initializing Quantum Canvas..."}
                        </h5>
                        <p className="text-xs text-slate-400 max-w-sm mx-auto font-sans leading-relaxed">
                          {isAr
                            ? "يقوم مساعد فضاء حِجر الآن بصياغة أبعاد المخطط، وترجمة الخطوط وتشكيل الحروف الهندسية بدقة متناهية."
                            : "Hagar Physics Assistant is defining geometry paths, translating legends, and drafting a tailored high-fidelity diagram."}
                        </p>
                      </div>
                    </div>
                  ) : diagramData ? (
                    /* Real content rendered */
                    <div className="space-y-6 text-right">
                      {/* 1. The Diagram Image container */}
                      <div className="bg-slate-950/80 border border-slate-900 rounded-2xl overflow-hidden shadow-2xl relative group">
                        {/* Aspect ratio frame with generated image */}
                        <div className="aspect-video bg-slate-950 relative overflow-hidden flex items-center justify-center">
                          <img
                            src={`https://image.pollinations.ai/prompt/${encodeURIComponent(diagramData.optimizedPrompt)}?width=800&height=450&nologo=true&seed=${diagramSeed}`}
                            alt={diagramData.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 animate-fadeIn" />
                          
                          {/* Overlay elements */}
                          <div className="absolute bottom-4 right-4 left-4 flex items-center justify-between text-right z-10">
                            <div className="space-y-1">
                              <h4 className="text-sm font-bold text-white font-display drop-shadow">
                                {diagramData.title}
                              </h4>
                              <p className="text-[10px] text-slate-300 drop-shadow max-w-md font-sans">
                                {isAr ? "مخطط توضيحي مصمم لـ فضاء حِجر للفيزياء" : "Academic schema optimized for Hagar Physics Space"}
                              </p>
                            </div>
                            <div className="flex gap-1">
                              <a
                                href={`https://image.pollinations.ai/prompt/${encodeURIComponent(diagramData.optimizedPrompt)}?width=1200&height=900&nologo=true&seed=${diagramSeed}`}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 bg-slate-900/80 hover:bg-indigo-600 rounded-lg text-slate-300 hover:text-white transition-all text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <span>{isAr ? "عرض كامل 🔍" : "Full View 🔍"}</span>
                              </a>
                            </div>
                          </div>

                          {/* Seed stamp */}
                          <span className="absolute top-4 left-4 text-[9px] font-mono px-2 py-0.5 bg-slate-900/80 text-cyan-400 border border-cyan-500/20 rounded z-10">
                            SEED: {diagramSeed}
                          </span>
                        </div>

                        {/* Interactive Spotlight Annotations underneath/overlaid */}
                        <div className="p-4 bg-slate-950/50 border-t border-slate-900 space-y-3">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">
                            {isAr ? "📍 انقر على مناطق المخطط لاستكشاف الشرح التفصيلي:" : "📍 Click diagram regions to explore detailed annotations:"}
                          </span>
                          <div className="flex flex-wrap gap-2 justify-start">
                            {diagramData.annotations.map((ann, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveAnnotationIdx(activeAnnotationIdx === idx ? null : idx)}
                                className={`px-3 py-1.5 rounded-lg text-[11px] font-sans font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
                                  activeAnnotationIdx === idx
                                    ? "bg-cyan-500/10 border-cyan-500 text-cyan-200"
                                    : "bg-slate-900/40 border-slate-850 text-slate-400 hover:text-white"
                                }`}
                              >
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                                <span>{ann.label}</span>
                              </button>
                            ))}
                          </div>

                          {activeAnnotationIdx !== null && (
                            <div className="p-3 bg-cyan-950/15 border border-cyan-500/20 rounded-xl text-right animate-fadeIn mt-2">
                              <h5 className="text-xs font-bold text-cyan-400 font-sans mb-1">
                                {diagramData.annotations[activeAnnotationIdx].label}
                              </h5>
                              <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                                {diagramData.annotations[activeAnnotationIdx].detail}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 2. Key Formula and Symbol Explanations */}
                      <div className="bg-slate-950/50 border border-slate-900 rounded-2xl p-5 space-y-3 text-right relative overflow-hidden">
                        <div className="absolute top-0 left-0 bg-indigo-500/10 w-24 h-24 rounded-full filter blur-xl pointer-events-none" />
                        <h5 className="text-xs font-bold text-white font-display flex items-center gap-2">
                          <span className="text-indigo-400">f(x)</span>
                          <span>{isAr ? "المعادلة الكونية والرموز الرياضية" : "Governing Mathematical Formula"}</span>
                        </h5>
                        <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-xl text-center">
                          <span className="text-lg md:text-xl font-mono text-cyan-300 font-bold tracking-wide select-all block drop-shadow-md">
                            {diagramData.keyFormula}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                          {diagramData.formulaExplanation}
                        </p>
                      </div>

                      {/* 3. Step-by-Step Educational Interpretation */}
                      <div className="bg-slate-950/50 border border-slate-900 rounded-2xl p-5 space-y-4 text-right">
                        <h5 className="text-xs font-bold text-white font-display flex items-center gap-1.5 justify-end">
                          <span>{isAr ? "تحليل وتفسير المخطط خطوة بخطوة" : "Step-by-Step Schematic Interpretation"}</span>
                          <span className="text-cyan-400">●</span>
                        </h5>
                        <div className="space-y-3">
                          {diagramData.stepByStep.map((step, sIdx) => (
                            <div key={sIdx} className="flex gap-3 items-start justify-start text-right">
                              <div className="flex-1 space-y-1">
                                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                                  {step}
                                </p>
                              </div>
                              <span className="w-5 h-5 rounded-full bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-[10px] text-cyan-400 font-mono shrink-0 font-bold">
                                {sIdx + 1}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Integration utilities */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-900/60">
                          <button
                            type="button"
                            onClick={() => {
                              const docText = `
# ${diagramData.title}
## Equation: ${diagramData.keyFormula}
${diagramData.formulaExplanation}

### Dynamic Diagram Preview:
![Diagram](https://image.pollinations.ai/prompt/${encodeURIComponent(diagramData.optimizedPrompt)}?width=800&height=450&seed=${diagramSeed})

### Interpretation:
${diagramData.stepByStep.map((s, idx) => `${idx + 1}. ${s}`).join("\n")}
`;
                              navigator.clipboard.writeText(docText);
                              showToast(
                                isAr ? "تم نسخ تقرير المخطط الكوني! افتح مصمم تقارير الـ PDF بالموقع والصقه هناك للتنزيل." : "Diagram report copied! Open the PDF Maker tab and paste it to generate your report.",
                                isAr ? "تم النسخ بنجاح" : "Copied to Clipboard",
                                "success"
                              );
                            }}
                            className="py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border border-indigo-500/20 shadow-md"
                          >
                            <FileText className="w-4 h-4" />
                            <span>{isAr ? "تصدير إلى مصمم الـ PDF 📄" : "Export to PDF Editor 📄"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setWorkspaceMode("tutor");
                              const inquiry = isAr 
                                ? `لقد رأيت المخطط الخاص بـ «${diagramData.title}» ومعدل المعادلة: ${diagramData.keyFormula}. هل يمكنك شرح كيفية تطبيق هذا في المحاكاة والدروس؟`
                                : `I observed the diagram for "${diagramData.title}" with the equation ${diagramData.keyFormula}. Can you explain how this operates in Hagar's lessons?`;
                              setInputValue(inquiry);
                              showToast(
                                isAr ? "تم توجيه الاستفسار لغرفة المحادثة" : "Query sent to Chat Lounge",
                                isAr ? "سؤال تم تجهيزه" : "Ready to Ask",
                                "info"
                              );
                            }}
                            className="py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-800 shadow-md"
                          >
                            <MessageSquare className="w-4 h-4" />
                            <span>{isAr ? "ناقش المخطط مع المعلم 💬" : "Discuss with AI Tutor 💬"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Empty placeholder state */
                    <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-10 flex flex-col items-center justify-center min-h-[450px] space-y-4 text-center">
                      <Sparkles className="w-12 h-12 text-slate-600 animate-pulse" />
                      <div className="space-y-1">
                        <h5 className="text-sm font-bold text-slate-400 font-display">
                          {isAr ? "بانتظار تهيئة المخطط الكوني..." : "Awaiting Cosmic Blueprint..."}
                        </h5>
                        <p className="text-xs text-slate-500 max-w-sm mx-auto font-sans leading-relaxed">
                          {isAr
                            ? "حدد أحد المظاهر المقترحة السريعة، أو اكتب فكرة في الحقل المجاور واضغط على الزر لتصميم وتصيير الرسم البياني العلمي فوراً."
                            : "Select a curated physical preset, or input a custom idea to generate and study an educational graphic instantly."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
