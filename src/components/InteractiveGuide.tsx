import React, { useState, useEffect } from "react";
import { HelpCircle, X, ChevronLeft, ChevronRight, Sparkles, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Language } from "../translations";

interface TourStep {
  title: string;
  description: string;
}

interface InteractiveGuideProps {
  activeTab: string;
  lang: Language;
}

// Comprehensive Tour steps for all 24 tabs, localized in Arabic, English, Kurdish Badini, and Kurdish Sorani.
// Optimized for physical/scientific terminology and SEO keywords (أنيميشن ثلاثي الأبعاد, رندرة, ميكروفونات العزل, إلخ)
const TOUR_STEPS_DATA: Record<string, Record<string, TourStep[]>> = {
  ar: {
    dashboard: [
      {
        title: "لوحة المتابعة الشاملة 📊",
        description: "مرحباً بك في فضاء حِجر للفيزياء! هنا يمكنك تتبع إحصائيات صناعة المحتوى الفيزيائي وأداء قنواتك ومعدل سعر النقرة (CPC) لإعلانات AdSense التخيلية."
      },
      {
        title: "أداء المشاهدات والنمو 📈",
        description: "تحليل منحنيات التفاعل والمشتركين بدقة لضمان تحسين محركات البحث وسرعة الأرشفة لجميع مقالاتك العلمية المنشورة."
      },
      {
        title: "شركاء الفضاء والتوثيق 🤝",
        description: "إضافة وإدارة الداعمين والمؤسسات العلمية وتوليد كود QR فلكي فريد لتسهيل تبادل المعرفة الفيزيائية بين صناع المحتوى والطلبة."
      }
    ],
    calculator: [
      {
        title: "حاسبة الفيزياء والكون 🧮",
        description: "أداة ذكية لحل معادلات الحركة، النسبية العامة والخاصة، وقوانين ميكانيكا الكم المعقدة بكل سهولة وسرعة."
      },
      {
        title: "الرسوم البيانية التفاعلية (D3) 📊",
        description: "تصور فوري لمسارات الجسيمات ومخططات الطاقة، وهي مثالية لدعم دقة سيناريوهات الأنيميشن ثلاثي الأبعاد وتسهيل المونتاج."
      },
      {
        title: "سجل الحسابات والرجوع 🔍",
        description: "تتبع وحفظ تاريخ المعادلات المحلولة لتستعيدها مباشرة أثناء تخطيط الفيديوهات التعليمية لقنواتك."
      }
    ],
    "gravity-simulator": [
      {
        title: "محاكي الجاذبية الكوانتي 🌌",
        description: "لوحة بصرية تحاكي انحناء الزمكان وجاذبية الكتل الفلكية والنجوم النيوترونية في الفضاء العميق."
      },
      {
        title: "تخليق الأجسام الفلكية 🪐",
        description: "إطلاق كواكب وجسيمات جديدة بكتل مخصصة لمشاهدة المدارات الحركية مباشرة وتحليل قوى الدفع والمناورة الفيزيائية."
      },
      {
        title: "تمدد الزمن ونيوتن ⏳",
        description: "المقارنة بين الجاذبية الكلاسيكية والنسبية، ومعاينة نسب تمدد الزمن بدقة مذهلة للمساعدة في رندرة المشاهد التعليمية."
      }
    ],
    "physics-game": [
      {
        title: "لعبة المدارات الكونية 🛸",
        description: "تحدٍ فيزيائي تفاعلي لاختبار مدى قدرتك على موازنة الجاذبية وتوجيه الأقمار الصناعية حول الثقوب السوداء الحرجة."
      },
      {
        title: "لوحة التحكم والدفع 🕹️",
        description: "اضبط زاوية الإطلاق وقوة المحركات النفاثة لتهرب من آفاق الحدث وجاذبية النجوم المتفجرة."
      }
    ],
    creator: [
      {
        title: "استوديو الإنشاء والتفاعل ✍️",
        description: "منصة ذكية متكاملة لصياغة مقالات وسيناريوهات فيزيائية متوافقة مع معايير السيو (SEO) لرفع الأرشفة وسعر نقرة AdSense."
      },
      {
        title: "مساعد الذكاء الاصطناعي (AI Prompt) 🤖",
        description: "توليد أفكار مبهرة وعناوين مشوقة لصناعة محتوى علمي بشري 100% يتفوق على الأساليب الروبوتية المعتادة."
      },
      {
        title: "مخزن الأفكار والسيناريوهات 💡",
        description: "حفظ المسودات والخطط النصية لتجهيز الفيديوهات القادمة لقنوات يوتيوب الكبرى كالدحيح وKurzgesagt."
      }
    ],
    montage: [
      {
        title: "محرر الفيديو الكوانتي 🎬",
        description: "لوحة متطورة للتحكم في سرعة الإطارات وتعديل قياسات الفيديو الفيزيائي لتناسب المنصات الرقمية."
      },
      {
        title: "أجهزة الرندرة وكروت الشاشة 🖥️",
        description: "دليلك التقني لاختيار أفضل كروت الشاشة والمعالجات المجهزة لرندرة الأنيميشن ثلاثي الأبعاد والغرافيكس العلمي المعقد."
      },
      {
        title: "ميكروفونات العزل والتعليق 🎙️",
        description: "نصائح لاختيار أدوات الاستوديو الصوتية وتصفية الصوت لضمان إنتاج صوت بشري نقي وجذاب للمشاهد."
      }
    ],
    "image-enhancer": [
      {
        title: "مطور الصور الفلكية (8K) 🎨",
        description: "استعن بالذكاء الاصطناعي لرفع جودة لقطات الفضاء وتوليد خلفيات فلكية بدقة متناهية تجذب عيون زوار موقعك."
      },
      {
        title: "فلاتر العدسات الكونية 🌠",
        description: "تطبيق تأثيرات الشفق القطبي، انكسار الضوء، والعدسات الجاذبية الكونية لإنتاج صور ومقالات سيو متميزة."
      }
    ],
    "youtube-downloader": [
      {
        title: "محمّل يوتيوب السريع 📥",
        description: "أداة سريعة لسحب وتحميل الفيديوهات والملفات الصوتية التعليمية من يوتيوب بجودة فائقة لاستخدامها في المونتاج."
      },
      {
        title: "صيغ MP3 و MP4 عالية الدقة 🎵",
        description: "اختر الجودة المناسبة للتحميل، مع استخراج الصوت بدقة 320kbps أو الفيديو بجودات متعددة مثل 720p و 1080p."
      },
      {
        title: "الخوادم التلقائية والبديلة 🔗",
        description: "يضم نظاماً ذكياً يتنقل تلقائياً بين خوادم Cobalt المتعددة و yt-download لتجنب أخطاء 403 Forbidden وضمان ثبات التحميل."
      }
    ],
    "pdf-maker": [
      {
        title: "صانع ومحرر الـ PDF الكوني 📄",
        description: "حول أبحاثك وصورك ورسوماتك الفيزيائية إلى مستندات PDF احترافية ومحمية بضغطة زر واحدة لمشاركتها مع الطلاب."
      }
    ],
    monetize: [
      {
        title: "لوحة الأرباح والـ CPC 💵",
        description: "نموذج محاكاة يعرض قنوات الأرباح، نسبة النقر للظهور CTR، ومعدل سعر النقرة لجذب إعلانات Google AdSense عالية السعر."
      }
    ],
    "saved-ideas": [
      {
        title: "أرشيف السيناريوهات والأفكار 📂",
        description: "إدارة وتصفح كافة المسودات والأفكار الفيزيائية التي قمت بصياغتها سابقاً وتحديثها استعداداً للبدء في المونتاج."
      }
    ],
    profile: [
      {
        title: "الملف التعريفي الكوني 🌟",
        description: "استعراض مستويات تقدمك الأكاديمي، إحصائياتك الشخصية، والميداليات والشارات التي حققتها تقديراً لجهودك."
      }
    ],
    ambience: [
      {
        title: "محاكي الأجواء والتركيز الكوني 🎧",
        description: "خلفيات صوتية مهدئة ومطورة علمياً لمساعدتك على التركيز أثناء حل المعادلات، كتابة السيناريوهات، أو رندرة الفيديوهات."
      }
    ],
    "high-cpc-academy": [
      {
        title: "أكاديمية صناعة المحتوى العلمي 🎓",
        description: "دروس تفصيلية حصرية ومقالات سيو توضح أسرار جذب إعلانات عالية السعر والارتقاء بالقناة لمستويات احترافية بشرية 100%."
      }
    ],
    "learning-paths": [
      {
        title: "مسارات التعلم الفيزيائي 🛣️",
        description: "رحلات تعليمية متدرجة تغطي الفيزياء الكلاسيكية، ميكانيكا الكم، والنسبية العامة مع اختبارات ذكية لتأكيد الفهم."
      }
    ],
    "space-news": [
      {
        title: "نشرة الأخبار الفلكية 🚀",
        description: "رصد فوري وحي لأحدث الاكتشافات وصور الفضاء، لتستلهم منها موضوعات التريند والـ Shorts السريعة لمتابعينك."
      }
    ],
    "fact-archive": [
      {
        title: "أرشيف الحقائق الفيزيائية 💡",
        description: "مستودع متجدد يضم معلومات وحقائق قصيرة وموثقة جاهزة للنسخ الفوري لإنتاج فيديوهات تيك توك ويوتيوب شورتس علمية."
      }
    ],
    "physics-glossary": [
      {
        title: "قاموس المصطلحات الكوني 📖",
        description: "معجم فيزيائي متعدد اللغات للبحث وترجمة المصطلحات المعقدة بكل بساطة، لتسهيل الصياغة العلمية للسيناريوهات."
      }
    ],
    "calculator-history": [
      {
        title: "سجل العمليات التاريخي 🕒",
        description: "مرجع رياضي متكامل يوثق حسابات الجاذبية، الميكانيكا، والسرعات التي قمت بها سابقاً لضمان عدم ضياع الجهود."
      }
    ],
    about: [
      {
        title: "رؤية فضاء حِجر للفيزياء 🌌",
        description: "تعرف على أهداف ورؤية المنصة في الارتقاء بصناعة المحتوى العلمي والفيزيائي الفاخر وتسهيل أدوات التفاعل الرقمي."
      }
    ],
    feedback: [
      {
        title: "صندوق الاقتراحات الهندسية 📬",
        description: "أرسل ملاحظاتك القيمة لفريق التطوير لمساعدتنا في تحديث محركات الحوسبة وتطوير محاكاة الجاذبية والزمكان بصفة مستمرة."
      }
    ],
    security: [
      {
        title: "التحكم الأمني ومصفوفة الصلاحيات 🛡️",
        description: "مخصص للإدارة؛ مصفوفة كوانتية لتنظيم رتب الأعضاء وتوزيع تراخيص استخدام الأدوات الفيزيائية الحساسة على المنصة."
      }
    ],
    vault: [
      {
        title: "الغرفة المشفرة المحصنة (Secure Vault) 🔐",
        description: "احفظ سيناريوهات قنواتك، أكواد البرمجة، والملفات البحثية السرية بسلام تام وتشفير متطور لا يستطيع أحد فكه."
      }
    ],
    "gmail-integration": [
      {
        title: "بوابة البريد الكوني (Gmail) 📧",
        description: "اربط حسابك لإرسال المقالات والأبحاث مباشرة للمراجعين، وللتواصل السريع مع الجهات الإعلانية والداعمين للموقع."
      }
    ]
  },
  en: {
    dashboard: [
      {
        title: "Comprehensive Dashboard 📊",
        description: "Welcome to Physics Space! Track media statistics, estimated AdSense earnings, and the CPC rate for science content optimization."
      },
      {
        title: "Performance & Growth 📈",
        description: "Analyze subscriber and view curves to guarantee high search engine optimization and speed up content indexing."
      }
    ],
    calculator: [
      {
        title: "Cosmic Calculator 🧮",
        description: "Solve complex motion equations, general relativity metrics, and quantum mechanics instantly."
      },
      {
        title: "Graphical Plots (D3) 📊",
        description: "Visualize celestial paths and energy grids. Perfect for configuring accurate 3D animation scripts."
      }
    ],
    "gravity-simulator": [
      {
        title: "Quantum Gravity Simulator 🌌",
        description: "An immersive viewport displaying spacetime curvature under deep space gravitational constants."
      },
      {
        title: "Generate Star Systems 🪐",
        description: "Launch customizable celestial bodies and planets to observe gravitational orbits and time-dilation fields."
      }
    ],
    "physics-game": [
      {
        title: "Cosmic Orbit Game 🛸",
        description: "A Newtonian physical puzzle testing your spacecraft navigation skills against intense gravitational pulls."
      }
    ],
    creator: [
      {
        title: "Creator Suite ✍️",
        description: "Draft high CPC physical articles and viral video scripts utilizing AI-assisted outlines."
      }
    ],
    montage: [
      {
        title: "Relativistic Video Laboratory 🎬",
        description: "Configure framerate layouts, rendering devices, GPU optimization, and studio-grade noise-isolation microphones."
      }
    ],
    "image-enhancer": [
      {
        title: "AI Celestial Image Lab 🎨",
        description: "Generate and enhance space pictures to 8K resolution using advanced AI-powered generation models."
      }
    ],
    "youtube-downloader": [
      {
        title: "Dynamic Stream Downloader 📥",
        description: "Fetch YouTube videos and audios at blazing fast speeds with format support for MP3/MP4."
      }
    ],
    "pdf-maker": [
      {
        title: "Cosmic PDF Forge 📄",
        description: "Assemble physical graphs and text into highly structured, academic PDF research documents."
      }
    ],
    monetize: [
      {
        title: "AdSense Monetization Engine 💵",
        description: "Simulate and study CTR parameters and bid strategies to capture high CPC Google AdSense campaigns."
      }
    ],
    "saved-ideas": [
      {
        title: "Script Repository 📂",
        description: "Browse, edit, and export saved physical scripts and AI-generated concepts."
      }
    ],
    profile: [
      {
        title: "Academic Profile 🌟",
        description: "Inspect your active rank particles, badges, and physics simulation achievements."
      }
    ],
    ambience: [
      {
        title: "Cosmic Soundwaves 🎧",
        description: "Enhance focus with deep-space white noise, atmosphere rains, and low-frequency pulsar synths."
      }
    ],
    "high-cpc-academy": [
      {
        title: "High CPC Creator Academy 🎓",
        description: "Access premium structural SEO guides, hardware configs, and microphone filters."
      }
    ],
    "learning-paths": [
      {
        title: "Physics Learning Paths 🛣️",
        description: "Master classical kinematics, special relativity, and quantum spookiness with smart interactive quizzes."
      }
    ],
    "space-news": [
      {
        title: "Space News Wire 🚀",
        description: "Gather real-time astronomical discoveries and James Webb captures to draft quick viral shorts."
      }
    ],
    "fact-archive": [
      {
        title: "Daily Fact Archive 💡",
        description: "A rich archive of verified cosmic secrets ready to copy-paste for rapid vertical video creation."
      }
    ],
    "physics-glossary": [
      {
        title: "Physics Glossary 📖",
        description: "Look up and translate complex physical terminology in 4 different native languages."
      }
    ],
    "calculator-history": [
      {
        title: "Solver Logs 🕒",
        description: "Review past mathematical results to maintain pristine physical consistency in your writings."
      }
    ],
    about: [
      {
        title: "Hajar Physics Space 🌌",
        description: "Discover our mission in merging high-end physical computing with interactive digital media."
      }
    ],
    feedback: [
      {
        title: "Engineering Feedback 📬",
        description: "Report computation anomalies directly to developers to keep our physics simulation core optimized."
      }
    ],
    security: [
      {
        title: "Quantum Permission Lattice 🛡️",
        description: "For Administrators: Manage galactic ranks and authorize specific digital suite permissions."
      }
    ],
    vault: [
      {
        title: "Cryptographic Vault 🔐",
        description: "Store high-value research secrets and exclusive scripts under absolute local browser encryption."
      }
    ],
    "gmail-integration": [
      {
        title: "Gmail Integrator 📧",
        description: "Send physical papers and connect with global sponsors directly using authenticated secure mailing."
      }
    ]
  },
  ku_ba: {
    dashboard: [
      {
        title: "لۆحا چاڤدێريا گشتي 📊",
        description: "بخێرهاتی بۆ فەزایا حِجر یا فیزیا مۆنیتۆرکرنا ئامارێن دروستکرنا بابەتێن فیزیا و داهاتێ AdSense یێ خەیالی."
      }
    ],
    calculator: [
      {
        title: "حسێبکەرا فیزیا و گەردوونی 🧮",
        description: "ئامرازەکێ زیرەک بۆ چارەسەرکرنا هەڤکێشێن بزاڤێ، رێژەیی و میکانیکا کوانتۆم."
      }
    ]
  },
  ku_so: {
    dashboard: [
      {
        title: "تەختەی چاودێری گشتی 📊",
        description: "بەخێربێیت بۆ فەزای حِجر بۆ فیزیا! چاودێریکردنی ئامارەکانی دروستکردنی ناوەڕۆکی فیزیا و داهاتی AdSense."
      }
    ],
    calculator: [
      {
        title: "حسێبکەری فیزیا و گەردوون 🧮",
        description: "ئامرازێکی زیرەک بۆ چارەسەرکردنی هاوکێشەکانی جووڵە، ڕێژەیی و میکانیکی کوانتۆم."
      }
    ]
  }
};

export default function InteractiveGuide({ activeTab, lang }: InteractiveGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTourActive, setIsTourActive] = useState(false);

  // Get current active steps based on language. Fallback to Arabic, then English.
  const langSteps = TOUR_STEPS_DATA[lang] || TOUR_STEPS_DATA["ar"];
  const pageSteps = langSteps[activeTab] || TOUR_STEPS_DATA["ar"][activeTab] || TOUR_STEPS_DATA["en"][activeTab] || [
    {
      title: lang === "ar" ? "الدليل التعليمي للرتبة الكونية 🧭" : "Cosmic Page Guide 🧭",
      description: lang === "ar" 
        ? "أنت الآن في صفحة متكاملة من فضاء حِجر. استخدم القوائم لتنظيم أعمالك وابتكار سيناريوهاتك الفيزيائية الفاخرة."
        : "You are currently exploring a special node of Physics Space. Use the layout controls to organize your physical creations."
    }
  ];

  // Auto-start the tour on tab change if not completed before
  useEffect(() => {
    setCurrentStep(0);
    const isCompleted = localStorage.getItem(`tour_completed_${activeTab}`);
    if (!isCompleted) {
      setIsTourActive(true);
    } else {
      setIsTourActive(false);
    }
  }, [activeTab]);

  const handleNext = () => {
    if (currentStep < pageSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Completed
      localStorage.setItem(`tour_completed_${activeTab}`, "true");
      setIsTourActive(false);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSkip = () => {
    localStorage.setItem(`tour_completed_${activeTab}`, "true");
    setIsTourActive(false);
  };

  const handleReplay = () => {
    setCurrentStep(0);
    setIsTourActive(true);
  };

  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  const currentStepData = pageSteps[currentStep] || pageSteps[0];

  // Strings based on language
  const textSkip = lang === "ar" ? "تخطي الدليل ⏭️" : lang === "ku_ba" ? "دەربازکرن ⏭️" : lang === "ku_so" ? "تێپەڕاندن ⏭️" : "Skip Tour ⏭️";
  const textNext = currentStep === pageSteps.length - 1 
    ? (lang === "ar" ? "إنهاء 🎉" : lang === "ku_ba" ? "دۆماهیک 🎉" : lang === "ku_so" ? "کۆتایی 🎉" : "Finish 🎉")
    : (lang === "ar" ? "التالي ➡️" : lang === "ku_ba" ? "یێ پاشتر ➡️" : lang === "ku_so" ? "دواتر ➡️" : "Next ➡️");
  const textPrev = lang === "ar" ? "⬅️ السابق" : lang === "ku_ba" ? "⬅️ يێ بەریا نوکە" : lang === "ku_so" ? "⬅️ پێشووتر" : "⬅️ Prev";
  const textReplay = lang === "ar" ? "إعادة الدليل التعليمي 🔄" : lang === "ku_ba" ? "دوبارەکرنا رێبەرێ هۆشمەند 🔄" : lang === "ku_so" ? "دووبارەکردنەوەی ڕێبەرەکە 🔄" : "Replay Tour 🔄";
  const textProgress = lang === "ar" ? `الخطوة ${currentStep + 1} من ${pageSteps.length}` : `Step ${currentStep + 1} of ${pageSteps.length}`;

  return (
    <>
      {/* Floating Replay / Info trigger always accessible when the tour is closed */}
      {!isTourActive && (
        <div 
          className="fixed bottom-4 left-4 z-40"
          style={{ direction: isRtl ? "rtl" : "ltr" }}
        >
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReplay}
            title={textReplay}
            className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white text-xs font-semibold rounded-full shadow-lg border border-indigo-400/30 cursor-pointer backdrop-blur-md transition-all duration-300"
          >
            <RotateCcw className="w-3.5 h-3.5 animate-spin-slow" />
            <span className="hidden sm:inline">{textReplay}</span>
          </motion.button>
        </div>
      )}

      {/* Interactive Tour Overlay */}
      <AnimatePresence>
        {isTourActive && (
          <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-slate-900 border border-indigo-500/30 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden relative"
              style={{ direction: isRtl ? "rtl" : "ltr" }}
            >
              {/* Header Decorative Orbital Ring */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600" />
              
              <div className="p-6">
                {/* Header Row */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-display">
                        {lang === "ar" ? "مساعد فضاء حِجر الهولوغرامي 🌌" : "Hajar Cosmic Assistant 🌌"}
                      </h4>
                      <p className="text-[10px] text-slate-400 tracking-wide font-mono uppercase">
                        {textProgress}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={handleSkip}
                    className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Main Step Content */}
                <div className="bg-slate-950/40 rounded-xl p-4 border border-indigo-500/10 min-h-[100px] mb-5">
                  <h5 className="text-base font-bold text-indigo-300 font-display mb-1.5">
                    {currentStepData.title}
                  </h5>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentStepData.description}
                  </p>
                </div>

                {/* Progress dot indicators */}
                <div className="flex gap-1.5 items-center justify-center mb-5">
                  {pageSteps.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentStep ? "w-6 bg-cyan-400" : "w-1.5 bg-slate-700"}`}
                    />
                  ))}
                </div>

                {/* Action Buttons Row */}
                <div className="flex items-center justify-between gap-3">
                  {/* Skip Button */}
                  <button
                    onClick={handleSkip}
                    className="text-xs font-semibold text-slate-400 hover:text-rose-400 p-2 hover:bg-slate-800/50 rounded-lg cursor-pointer transition-all duration-200"
                  >
                    {textSkip}
                  </button>

                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    {currentStep > 0 && (
                      <button
                        onClick={handlePrev}
                        className="flex items-center gap-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-lg border border-slate-700 cursor-pointer transition-all duration-200"
                      >
                        {textPrev}
                      </button>
                    )}

                    {/* Next/Finish Button */}
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white text-xs font-bold rounded-lg shadow-lg shadow-indigo-500/20 cursor-pointer transition-all duration-200"
                    >
                      <span>{textNext}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
