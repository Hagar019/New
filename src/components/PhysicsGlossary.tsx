import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Search,
  X,
  Mic,
  MicOff,
  Sparkles,
  Bookmark,
  Share2,
  Compass,
  Check,
  Award,
  HelpCircle
} from "lucide-react";
import { Language, translations } from "../translations";
import { showToast } from "./ToastNotification";

interface PhysicsGlossaryProps {
  lang?: Language;
  onNavigate?: (tabId: string) => void;
}

interface GlossaryItem {
  id: string;
  category: "mechanics" | "cosmology" | "quantum";
  symbol: string;
  title: Record<Language, string>;
  titleEn: string;
  definition: Record<Language, string>;
  calculatorType?: string;
}

const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    id: "kinematics",
    category: "mechanics",
    symbol: "v = Δx / Δt",
    titleEn: "Kinematics",
    title: {
      en: "Kinematics",
      ar: "علم الحركة (الكينماتيكا)",
      ku_ba: "کێنماتیک (زانستێ لڤینێ)",
      ku_so: "کینماتیک (زانستی جووڵە)"
    },
    definition: {
      en: "The branch of mechanics concerned with the motion of objects without reference to the forces which cause the motion.",
      ar: "فرع من الميكانيكا الكلاسيكية يهتم بوصف حركة الأجسام وسرعتها وتسارعها دون النظر إلى القوى المسببة لهذه الحركة.",
      ku_ba: "پشکەکە ژ ميكانيکێ کو بەحسێ لڤینا تشتان دکەت بێ کو تەماشەی هێزێن ل پشت وێ لڤینێ بکەت.",
      ku_so: "بەشێکە لە میکانیک کە باس لە جووڵەی تەنەکان و خێرایی و تاودانیان دەکات بێ ڕەچاوکردنی ئەو هێزانەی کە دەبنە هۆی جووڵەکە."
    },
    calculatorType: "calculator"
  },
  {
    id: "velocity",
    category: "mechanics",
    symbol: "v = d / t",
    titleEn: "Velocity",
    title: {
      en: "Velocity",
      ar: "السرعة المتجهة",
      ku_ba: "خێرایی یا ئاراستەکری",
      ku_so: "خێرایی ئاراستەکراو"
    },
    definition: {
      en: "The rate of change of position of an object in a specific direction.",
      ar: "معدل تغير موضع الجسم بالنسبة للزمن في اتجاه محدد (كمية فيزيائية متجهة لها مقدار واتجاه).",
      ku_ba: "ڕێژەیا گوهۆڕینا جهێ تشتەکی د ئاراستەیەکی دیارکری دا دگەل کاتی دا.",
      ku_so: "تێکڕای گۆڕانی شوێنی تەنێکە لە ئاراستەیەکی دیاریکراودا لەگەڵ کاتدا."
    },
    calculatorType: "calculator"
  },
  {
    id: "acceleration",
    category: "mechanics",
    symbol: "a = Δv / Δt",
    titleEn: "Acceleration",
    title: {
      en: "Acceleration",
      ar: "التسارع (العجلة)",
      ku_ba: "لەزاتی (تاودان)",
      ku_so: "تاودان (خێراکردن)"
    },
    definition: {
      en: "The rate at which an object changes its velocity over time.",
      ar: "معدل تغير السرعة المتجهة للجسم بالنسبة للزمن. يحدث التسارع عندما تتغير سرعة الجسم أو اتجاهه.",
      ku_ba: "ڕێژەیا گوهۆڕینا خێراییا تشتەکی دگەل دەمی دا. کاتێ خێرایی یان ئاراستە بگۆڕێت ڕوودەدەت.",
      ku_so: "تێکڕای گۆڕانی خێرایی تەنێکە لەگەڵ کاتدا. کاتێک خێرایی یان ئاراستەی تەنەکە بگۆڕێت ڕوودەدات."
    },
    calculatorType: "calculator"
  },
  {
    id: "gravity",
    category: "mechanics",
    symbol: "F = G(m1*m2)/r²",
    titleEn: "Gravity",
    title: {
      en: "Gravity",
      ar: "الجاذبية الكونية",
      ku_ba: "کێشکرنا گەردوونی",
      ku_so: "هێزی کێشکردن"
    },
    definition: {
      en: "The natural force that attracts any two masses together, keeping planets in orbit and objects on Earth.",
      ar: "القوة الطبيعية الجاذبة التي تنشأ بين أي كتلتين في الكون، وهي المسؤولة عن إبقاء الكواكب في مداراتها وسقوط الأجسام نحو الأرض.",
      ku_ba: "هێزا سروشتی یا ڕاکێشانا هەر دوو بارستەیان بۆ دەف یەک، کو ئەستێرە و هەسارەیان د خولگەیێن وان دا دپارێزیت.",
      ku_so: "ئەو هێزە سروشتییەیە کە هەر دوو بارستەیەک ڕادەکێشێتە لای یەکتر، و هەسارەکان لە خولگەکەیاندا دەهێڵێتەوە."
    },
    calculatorType: "gravity-simulator"
  },
  {
    id: "kinetic-energy",
    category: "mechanics",
    symbol: "KE = ½mv²",
    titleEn: "Kinetic Energy",
    title: {
      en: "Kinetic Energy",
      ar: "الطاقة الحركية",
      ku_ba: "وزەیا لڤینێ",
      ku_so: "وزەی جووڵە"
    },
    definition: {
      en: "The energy possessed by an object due to its motion, directly proportional to its mass and the square of its speed.",
      ar: "الطاقة التي يكتسبها الجسم بسبب حركته، وهي تتناسب طردياً مع كتلته ومع مربع سرعته.",
      ku_ba: "ئەو وزەیا تشتەک هەی بەهۆیا لڤینا خۆ، و ب شێوەیەکێ ڕاستەوخۆ دگەل بارستە و دووجایێ خێراییێ دا بگۆڕە.",
      ku_so: "ئەو وزەیەیە کە تەنێک هەیەتی بەهۆی جووڵەکەیەوە، بە شێوەیەکی ڕاستەوخۆ هاوڕێژەیە لەگەڵ بارستایی و دووجای خێراییەکەی."
    },
    calculatorType: "calculator"
  },
  {
    id: "potential-energy",
    category: "mechanics",
    symbol: "PE = mgh",
    titleEn: "Potential Energy",
    title: {
      en: "Potential Energy",
      ar: "طاقة الوضع (الكامنة)",
      ku_ba: "وزەیا پاشکەفتی (جهی)",
      ku_so: "وزەی شاراوە (کۆکراوە)"
    },
    definition: {
      en: "Stored energy in an object because of its position relative to other objects, stresses within itself, or gravitational fields.",
      ar: "الطاقة المخزنة في الجسم بسبب موضعه بالنسبة لأجسام أخرى (مثل ارتفاعه عن سطح الأرض في حقل الجاذبية).",
      ku_ba: "وزەیا پاشکەفتکری د تشتەکی دا بەهۆیا جهێ وی یێ بلند یان بارودۆخێ وی د مەیدانا کێشکرنێ دا.",
      ku_so: "ئەو وزەیەیە کە لە تەنێکدا پاشکەوت کراوە بەهۆی شوێنەکەیەوە لە مەیدانی کێشکردندا (وەک بەرزییەکەی لە زەوی)."
    },
    calculatorType: "calculator"
  },
  {
    id: "special-relativity",
    category: "cosmology",
    symbol: "E = mc²",
    titleEn: "Special Relativity",
    title: {
      en: "Special Relativity",
      ar: "النسبية الخاصة",
      ku_ba: "ڕێژەییا تایبەت",
      ku_so: "ڕێژەیی تایبەت"
    },
    definition: {
      en: "Albert Einstein's 1905 theory stating that space and time are linked, the speed of light is absolute, and mass can convert to energy.",
      ar: "نظرية ألبرت أينشتاين لعام 1905 التي تنص على ترابط الزمان والمكان (الزمكان) وثبات سرعة الضوء، وإمكانية تحول الكتلة إلى طاقة.",
      ku_ba: "تیۆرا ئەلبێرت ئەنشتاین یا سالا 1905 کو دیار دکەت فەزا و دەم پێکڤە گرێداینە و خێراییا ڕوناهییێ یا نەگۆڕە.",
      ku_so: "تیۆرییەکەی ئەلبێرت ئەنشتاینە لە ساڵی 1905 کە دەڵێت کات و بۆشایی پێکەوە بەستراون، خێرایی ڕووناکی ڕەهایە، و بارستایی دەگۆڕێت بۆ وزە."
    },
    calculatorType: "calculator"
  },
  {
    id: "time-dilation",
    category: "cosmology",
    symbol: "t' = t / √(1 - v²/c²)",
    titleEn: "Time Dilation",
    title: {
      en: "Time Dilation",
      ar: "تمدد الزمن",
      ku_ba: "درێژبوونا دەمی",
      ku_so: "تمدد کات (درێژبوونەوەی کات)"
    },
    definition: {
      en: "A relativistic phenomenon where time passes slower for an observer in high-speed motion or in a stronger gravitational field.",
      ar: "ظاهرة نسبية يمر فيها الوقت بشكل أبطأ للمراقبين الذين يتحركون بسرعة قريبة من سرعة الضوء أو المتواجدين في حقول جاذبية فائقة القوة.",
      ku_ba: "دیاردەیەکا ڕێژەیی کو تێدا دەم هێدیتر دەرباز دبیت بۆ ئەو کەسێن ب خێراییا بلەز دچن یان د بن کاریگەرییا کێشکرنەکا بهێز دا بن.",
      ku_so: "دیاردەیەکی ڕێژەیییە کە تێیدا کات هێواشتر تێپەڕ دەبێت بۆ چاودێرێک کە بە خێرایییەکی زۆر دەجووڵێت یان لە مەیدانێکی بەهێزی کێشکردندایە."
    },
    calculatorType: "calculator"
  },
  {
    id: "black-hole",
    category: "cosmology",
    symbol: "Rs = 2GM / c²",
    titleEn: "Black Hole",
    title: {
      en: "Black Hole",
      ar: "الثقب الأسود",
      ku_ba: "کونا ڕەش",
      ku_so: "کونی ڕەش"
    },
    definition: {
      en: "A region of spacetime where gravity is so strong that nothing, not even light, has enough velocity to escape its boundary.",
      ar: "منطقة في الزمكان تتميز بجاذبية هائلة وقوية جداً لدرجة أنه لا يمكن لأي شيء، حتى الضوء والإشعاع الكهرومغناطيسي، الإفلات منها.",
      ku_ba: "دەڤەرەک ل بۆشاییێ کو هێزا کێشکرنا وێ هێندە یا بهێزە چ تشت، تەنانەت ڕوناهی ژی، نەشێت ژێ دەرباز ببیت.",
      ku_so: "ناوچەیەکە لە کات-بۆشاییدا کە کێشکردنی هێندە بەهێزە کە هیچ شتێک، تەنانەت ڕووناکییش، ناتوانێت لێی دەرباز بێت."
    },
    calculatorType: "gravity-simulator"
  },
  {
    id: "dark-matter",
    category: "cosmology",
    symbol: "Ω_DM ≈ 27%",
    titleEn: "Dark Matter",
    title: {
      en: "Dark Matter",
      ar: "المادة المظلمة",
      ku_ba: "ماددێ تاریک",
      ku_so: "ماددەی تاریک"
    },
    definition: {
      en: "An invisible form of matter that does not emit or interact with light, but holds galaxies together via gravity.",
      ar: "شكل غير مرئي ومجهول من المادة لا يبعث الضوء ولا يتفاعل معه، ويستدل على وجوده من خلال تأثيرات الجاذبية الكبيرة على المجرات.",
      ku_ba: "ماددەیەکی نەدیار کو چ جۆرە ڕوناهییەکێ بەلاڤ ناکەت، بەلێ ب ڕێیا کێشکرنێ گەلەک ژ ئەستێرە و گەلەستێران پێکڤە گرێدەت.",
      ku_so: "جۆرێکی نەبینراوی ماددەیە کە ڕووناکی دەرنادات و کارلێکی لەگەڵ ناکات، بەڵام گەلەئەستێرەکان پێکەوە دەبەستێتەوە لەڕێی کێشکردنەوە."
    },
    calculatorType: "gravity-simulator"
  },
  {
    id: "quantum-entanglement",
    category: "quantum",
    symbol: "|ψ⟩ = (|00⟩+|11⟩)/√2",
    titleEn: "Quantum Entanglement",
    title: {
      en: "Quantum Entanglement",
      ar: "التشابك الكمي",
      ku_ba: "تێکچوونا کوانتەم",
      ku_so: "تێوەگلانی کوانتەمی"
    },
    definition: {
      en: "A phenomenon where quantum particles interact and remain linked, so the state of one instantly defines the other, regardless of distance.",
      ar: "ظاهرة فيزيائية كوانتية تتصل فيها الجسيمات ببعضها بحيث تحدد حالة جسيم حالة الجسيم الآخر فورياً، مهما بلغت المسافة بينهما.",
      ku_ba: "دیاردەکا فیزیایی یا کوانتەمێ کو تێدا تەنۆلکە پێکڤە گرێدای دمینن، ب شێوەیەک کو حالەتێ ئێک ژ وان حالەتێ یێ دی دیار دکەت دەستبەجێ.",
      ku_so: "دیاردەیەکی فیزیایی کوانتەمە کە تێیدا تەنۆلکەکان پێکەوە دەبەسترێنەوە، بە شێوازێک کە دۆخی یەکێکیان دەستبەجێ دۆخی ئەوی تر دیار دەکات بێ گوێدانە مەودا."
    },
    calculatorType: "calculator"
  },
  {
    id: "entropy",
    category: "quantum",
    symbol: "S = kB ln Ω",
    titleEn: "Entropy",
    title: {
      en: "Entropy",
      ar: "الإنتروبيا (مقياس العشوائية)",
      ku_ba: "ئەنترۆپی",
      ku_so: "ئەنترۆپی (ڕادەی بێسەروبەری)"
    },
    definition: {
      en: "A measure of the disorder or randomness in a physical system. The second law of thermodynamics states it always increases in isolated systems.",
      ar: "مقياس لدرجة الفوضى أو العشوائية في النظام الفيزيائي. ينص القانون الثاني للديناميكا الحرارية على أنها تزداد باستمرار في الأنظمة المعزولة.",
      ku_ba: "پێوەرەکە بۆ دیارکرنا ئاستێ نەڕێکخستن یان عەشیوایەتێ د سیستەمەکی دا، کو هەمیشە بەرەف زێدەبوونێ دچیت.",
      ku_so: "پێوەرێکە بۆ پێوانی ڕادەی بێسەروبەری یان هەڕەمەکیی سیستەمێکی فیزیایی. یاسای دووەمی داینامیکی گەرمی دەڵێت لە سیستەمە داخراوەکاندا هەمیشە ڕوو لە زیادبوونە."
    },
    calculatorType: "calculator"
  },
  {
    id: "wavelength",
    category: "quantum",
    symbol: "λ = v / f",
    titleEn: "Wavelength",
    title: {
      en: "Wavelength",
      ar: "الطول الموجي",
      ku_ba: "درێژاهییا شەپۆلێ",
      ku_so: "درێژی شەپۆل"
    },
    definition: {
      en: "The spatial distance between two successive identical points of a wave, such as two neighboring crests or troughs.",
      ar: "المسافة الفيزيائية بين نقطتين متتاليتين متماثلتين في الطور على الموجة، مثل المسافة بين قمتين متتاليتين.",
      ku_ba: "مەودایا د ناڤبەرا دوو خالێن وەک یەک یێن ل دووڤ یەک یێن شەپۆلەکێ دا.",
      ku_so: "مەودای فیزیکی نێوان دوو خاڵی هاوشێوەی یەک لە دوای یەکی شەپۆلێکە (وەک مەودای نێوان دوو لووتکە یان دوو دۆڵ)."
    },
    calculatorType: "calculator"
  },
  {
    id: "frequency",
    category: "quantum",
    symbol: "f = 1 / T",
    titleEn: "Frequency",
    title: {
      en: "Frequency",
      ar: "التردد الموجي",
      ku_ba: "لەرین (فریکوێنسی)",
      ku_so: "لەرەلەر (فریکوێنسی)"
    },
    definition: {
      en: "The number of repeating wave cycles per second, measured in Hertz (Hz). Higher frequency corresponds to higher energetic particles.",
      ar: "عدد الدورات أو الاهتزازات للموجة في الثانية الواحدة، ويقاس بوحدة الهرتز. الترددات الأعلى تمتلك طاقات أكبر.",
      ku_ba: "ژمارەیا خولەکێن شەپۆلێ د ئێک چرکە دا، کو ب هێرتز (Hz) دهێتە پێوان. لەرینا بەرزتر وزەکا زێدەتر ددەت.",
      ku_so: "ژمارەی خول یان لەرەلەرەکانی شەپۆلێکە لە یەک چرکەدا، کە بە هێرتز دەپێورێت. لەرەلەری بەرزتر وزەی زیاتر لەخۆدەگرێت."
    },
    calculatorType: "calculator"
  }
];

export default function PhysicsGlossary({ lang = "en", onNavigate }: PhysicsGlossaryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "mechanics" | "cosmology" | "quantum">("all");
  const [isListening, setIsListening] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("hagar_glossary_favorites");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const recognitionRef = useRef<any>(null);
  const t = translations[lang];
  const isAr = lang === "ar";
  const isKurdish = lang === "ku_ba" || lang === "ku_so";
  const isRtl = isAr || isKurdish;

  // Initialize Web Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      // Select best language locale
      if (lang === "ar") {
        rec.lang = "ar-SA";
      } else if (lang === "ku_ba" || lang === "ku_so") {
        rec.lang = "ku-Arab"; // Fallback to Kurdish script recognition if supported, otherwise en
      } else {
        rec.lang = "en-US";
      }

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
              : isKurdish
              ? `دەنگ ناسرایەوە: "${cleanTranscript}"`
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
          // Speak clearly alert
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
        if (lang === "ar") {
          recognitionRef.current.lang = "ar-SA";
        } else if (lang === "ku_ba" || lang === "ku_so") {
          recognitionRef.current.lang = "ku-Arab";
        } else {
          recognitionRef.current.lang = "en-US";
        }
        recognitionRef.current.start();
      } catch (err) {
        console.error("Failed to start voice recognition:", err);
      }
    }
  };

  const toggleFavorite = (id: string) => {
    let nextFavorites: string[];
    if (favorites.includes(id)) {
      nextFavorites = favorites.filter((favId) => favId !== id);
      showToast(
        isAr 
          ? "تمت إزالة المصطلح من المفضلة." 
          : "Term removed from favorites.",
        isAr ? "المفضلة" : "Favorites",
        "info"
      );
    } else {
      nextFavorites = [...favorites, id];
      showToast(
        isAr 
          ? "تمت إضافة المصطلح إلى المفضلة بنجاح!" 
          : "Successfully bookmarked term to favorites!",
        isAr ? "المفضلة" : "Favorites",
        "success"
      );
    }
    setFavorites(nextFavorites);
    try {
      localStorage.setItem("hagar_glossary_favorites", JSON.stringify(nextFavorites));
    } catch (e) {
      console.error(e);
    }
  };

  const handleShare = (item: GlossaryItem) => {
    const titleText = item.title[lang] || item.titleEn;
    const defText = item.definition[lang];
    const shareText = `📝 **${titleText}** (${item.titleEn})\n\n🔬 *${isAr ? "التعريف العلمي" : "Scientific Definition"}:*\n${defText}\n\n🧬 ${isAr ? "المعادلة:" : "Equation:"} ${item.symbol}\n\n🛰️ Powered by Hagar Physics Space`;

    navigator.clipboard.writeText(shareText)
      .then(() => {
        showToast(
          isAr 
            ? "تم نسخ شرح المصطلح إلى الحافظة بنجاح!" 
            : "Successfully copied term definition and equation to clipboard!",
          isAr ? "مشاركة المصطلح" : "Copy Shared Info",
          "success"
        );
      })
      .catch((err) => {
        console.error("Could not copy:", err);
      });
  };

  // Filter glossary items based on category & search query
  const filteredItems = GLOSSARY_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const titleLocal = (item.title[lang] || "").toLowerCase();
    const titleEn = item.titleEn.toLowerCase();
    const definitionLocal = (item.definition[lang] || "").toLowerCase();
    const symbol = item.symbol.toLowerCase();

    return (
      matchesCategory &&
      (titleLocal.includes(query) ||
        titleEn.includes(query) ||
        definitionLocal.includes(query) ||
        symbol.includes(query))
    );
  });

  const categories = [
    { key: "all" as const, en: "All Terms", ar: "كل المصطلحات", ku: "هەمی بابەت" },
    { key: "mechanics" as const, en: "Mechanics & Motion", ar: "الميكانيكا والحركة", ku: "میکانیک و لڤین" },
    { key: "cosmology" as const, en: "Astrophysics & Relativity", ar: "الفيزياء الفلكية والنسبية", ku: "گەردوون و ڕێژەیی" },
    { key: "quantum" as const, en: "Waves & Quantum Physics", ar: "الموجات وفيزياء الكم", ku: "شەپۆل و کوانتەم" }
  ];

  return (
    <div className="space-y-6" id="physics-glossary" style={{ direction: isRtl ? "rtl" : "ltr" }}>
      {/* Glossary Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800/80 pb-6 text-left">
        <div className="space-y-1">
          <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-400" />
            <span>{t.tabGlossary}</span>
          </h2>
          <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
            {isAr
              ? "تصفح معجمنا العلمي المتكامل للمصطلحات والفيزياء الفلكية. افهم المعادلات الرياضية، واحفظ أهم المفاهيم لتستعين بها في الحسابات وصناعة الفيديوهات."
              : isKurdish
              ? "تەماشای فەرهەنگی زانستیی فیزیا بکە. لە هاوکێشەکان تێبگە و گرنگترین چەمکەکان پاشکەوت بکە بۆ یارمەتیدانت لە حیسابات و دروستکردنی کورتە ڤیدیۆ."
              : "Explore our rich galactic dictionary of physics and astrophysical phenomena. Grasp the deep mathematics, bookmark key laws, and carry them directly into active simulators."}
          </p>
        </div>

        {/* Saved Favorites Count Badge */}
        {favorites.length > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-950/40 border border-indigo-500/20 text-indigo-300 rounded-xl text-xs font-mono font-bold animate-pulse">
            <Award className="w-4 h-4 text-yellow-400" />
            <span>
              {isAr
                ? `المفضلة: ${favorites.length}`
                : isKurdish
                ? `دلخوازەکان: ${favorites.length}`
                : `Bookmarks: ${favorites.length}`}
            </span>
          </div>
        )}
      </div>

      {/* Filter and Search Bar Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Search Input Box */}
        <div className="lg:col-span-5 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isAr
                ? "ابحث عن مصطلح، معادلة، أو شرح..."
                : isKurdish
                ? "بگەڕێ بۆ زاراوە، هاوکێشە، یان ڕوونکردنەوە..."
                : "Search key term, formula symbol, or keyword..."
            }
            className={`w-full bg-slate-950/60 text-xs text-white placeholder-slate-500 py-3 rounded-xl border border-slate-800/80 focus:border-indigo-500 focus:outline-none transition-all ${
              isRtl ? "pl-14 pr-9 text-right" : "pl-9 pr-14 text-left"
            }`}
          />
          <Search className={`absolute w-4 h-4 text-slate-500 top-3.5 ${isRtl ? "right-3" : "left-3"}`} />

          {/* Web Speech API Mic button */}
          <button
            type="button"
            onClick={toggleVoiceSearch}
            className={`absolute top-2.5 p-1.5 rounded-lg transition-all cursor-pointer ${
              isListening
                ? "bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse"
                : "text-slate-400 hover:text-white hover:bg-slate-900"
            } ${
              isRtl
                ? searchQuery ? "left-9" : "left-3"
                : searchQuery ? "right-9" : "right-3"
            }`}
            title={
              isListening
                ? isAr ? "جاري الاستماع... اضغط للإيقاف" : "Listening... Click to stop"
                : isAr ? "البحث الصوتي" : "Voice Search"
            }
          >
            {isListening ? (
              <MicOff className="w-4 h-4 text-red-400" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className={`absolute top-3.5 text-slate-500 hover:text-slate-200 transition-colors cursor-pointer ${
                isRtl ? "left-3.5" : "right-3.5"
              }`}
              title={isAr ? "مسح البحث" : "Clear search"}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {isListening && (
            <div className="absolute -bottom-5 left-1 right-1 text-center pointer-events-none z-10">
              <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded text-[8px] font-mono font-bold tracking-wider uppercase animate-pulse">
                {isAr ? "● جاري الاستماع..." : "● Listening..."}
              </span>
            </div>
          )}
        </div>

        {/* Category Pill Filters */}
        <div className="lg:col-span-7 flex flex-wrap gap-2 items-center">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3 py-2 text-xs rounded-xl border font-semibold transition-all cursor-pointer ${
                activeCategory === cat.key
                  ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-400"
                  : "bg-slate-950/40 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800"
              }`}
            >
              {lang === "ar" ? cat.ar : isKurdish ? cat.ku : cat.en}
            </button>
          ))}
        </div>
      </div>

      {/* Main Glossary Cards Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
          {filteredItems.map((item) => {
            const isFav = favorites.includes(item.id);
            const categoryObj = categories.find((c) => c.key === item.category);
            const displayCategory = lang === "ar" ? categoryObj?.ar : isKurdish ? categoryObj?.ku : categoryObj?.en;

            return (
              <div
                key={item.id}
                className="cosmic-panel rounded-2xl border border-slate-900 hover:border-slate-800 p-5 space-y-4 flex flex-col justify-between transition-all group hover:-translate-y-0.5"
              >
                {/* Upper row: bookmark, share, badge */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-400 uppercase bg-cyan-950/30 border border-cyan-500/15 px-2 py-0.5 rounded-full">
                      {displayCategory}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {/* Share term definition */}
                      <button
                        onClick={() => handleShare(item)}
                        className="p-1.5 text-slate-500 hover:text-slate-200 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                        title={isAr ? "مشاركة المصطلح" : "Copy to Share"}
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Bookmark toggle */}
                      <button
                        onClick={() => toggleFavorite(item.id)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          isFav
                            ? "text-yellow-400 hover:bg-yellow-500/10"
                            : "text-slate-500 hover:text-slate-200 hover:bg-slate-900"
                        }`}
                        title={isAr ? "حفظ في المفضلة" : "Add to Bookmarks"}
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current" style={{ fillOpacity: isFav ? 1 : 0 }} />
                      </button>
                    </div>
                  </div>

                  {/* Term Title & English Parallel */}
                  <div className="space-y-0.5 text-left">
                    <h3 className="text-sm font-display font-extrabold text-white group-hover:text-indigo-400 transition-colors">
                      {item.title[lang] || item.titleEn}
                    </h3>
                    {lang !== "en" && (
                      <p className="text-[10px] text-slate-500 font-mono tracking-wide">
                        {item.titleEn}
                      </p>
                    )}
                  </div>
                </div>

                {/* Definition */}
                <p className="text-xs text-slate-400 leading-relaxed text-left grow font-sans">
                  {item.definition[lang]}
                </p>

                {/* Equation box */}
                <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-900 flex items-center justify-between font-mono">
                  <div className="space-y-0.5 text-left">
                    <span className="text-[9px] uppercase tracking-wider text-slate-600 font-bold block">
                      {isAr ? "المعادلة / القانون" : "Formula / Symbol"}
                    </span>
                    <span className="text-xs font-bold text-slate-300">
                      {item.symbol}
                    </span>
                  </div>
                  <Sparkles className="w-4 h-4 text-indigo-500/50" />
                </div>

                {/* Action linking shortcut */}
                {onNavigate && item.calculatorType && (
                  <button
                    onClick={() => onNavigate(item.calculatorType!)}
                    className="w-full py-2 bg-indigo-950/40 hover:bg-indigo-900/40 text-indigo-300 hover:text-white rounded-xl border border-indigo-500/20 text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>
                      {item.calculatorType === "gravity-simulator"
                        ? isAr
                          ? "محاكاة الجاذبية الكونية"
                          : isKurdish
                          ? "تاقیکردنەوەی کێشکردن"
                          : "Simulate Gravity"
                        : isAr
                        ? "حل ومحاكاة في الحاسبة"
                        : isKurdish
                        ? "چارەسەرکرن لە ژمێرەردا"
                        : "Solve via Space Calculator"}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="cosmic-panel p-10 text-center rounded-2xl border border-slate-900 space-y-4 max-w-md mx-auto">
          <HelpCircle className="w-12 h-12 text-slate-600 mx-auto animate-pulse" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-300">
              {isAr ? "لا توجد نتائج مطابقة" : isKurdish ? "هیچ ئەنجامێک نەدۆزرایەوە" : "No Matching Results"}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isAr
                ? "يرجى تعديل مصطلح البحث الخاص بك أو تصفية تصنيف آخر للمصطلحات."
                : isKurdish
                ? "تکایە دەستکاری وشەی گەڕانەکەت بکە یان پۆلێنێکی تر هەڵبژێرە."
                : "Please adjust your search keyword or refine your category filters."}
            </p>
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              {isAr ? "إعادة تعيين البحث" : "Reset Search"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
