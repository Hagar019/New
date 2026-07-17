import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Award,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Trophy,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Share2,
  Lock,
  Zap,
  Star,
  Cpu,
  Monitor,
  Flame,
  Volume2
} from "lucide-react";
import { Language } from "../translations";
import { showToast } from "./ToastNotification";

interface PhysicsQuizProps {
  lang?: Language;
}

interface Question {
  id: number;
  category: {
    en: string;
    ar: string;
    ku_ba: string;
    ku_so: string;
  };
  question: {
    en: string;
    ar: string;
    ku_ba: string;
    ku_so: string;
  };
  options: {
    en: string[];
    ar: string[];
    ku_ba: string[];
    ku_so: string[];
  };
  correctIdx: number;
  explanation: {
    en: string;
    ar: string;
    ku_ba: string;
    ku_so: string;
  };
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    category: {
      en: "Quantum Mechanics",
      ar: "ميكانيكا الكم",
      ku_ba: "میکانیکیا کوانتەم",
      ku_so: "میکانیکی کوانتەم"
    },
    question: {
      en: "What does the Heisenberg Uncertainty Principle state is the fundamental limit to the precision with which certain pairs of physical properties can be known?",
      ar: "ماذا ينص مبدأ عدم اليقين لهايزنبرغ كحد أساسي للدقة التي يمكن بها معرفة أزواج معينة من الخصائص الفيزيائية؟",
      ku_ba: "پڕەنسیپا نادیاریێ یا هایزنبێرگ دبێژیت کو سنورێ سەرەکی یێ دقیقبوونا زانینا هندەک دیاردێن فیزیایی چییە؟",
      ku_so: "پڕەنسیپی نادیاری هایزنبێرگ دەڵێت چی وەک سنووری بنەڕەتی بۆ وردی زانینی چەند جووت تایبەتمەندی فیزیایی هەیە؟"
    },
    options: {
      en: [
        "Position and Momentum (Δx · Δp ≥ ℏ/2)",
        "Energy and Mass (E = mc²)",
        "Velocity and Time (v = d/t)",
        "Temperature and Entropy (ΔS ≥ Q/T)"
      ],
      ar: [
        "الموقع وزخم الحركة (Δx · Δp ≥ ℏ/2)",
        "الطاقة والكتلة (E = mc²)",
        "السرعة والزمن (v = d/t)",
        "درجة الحرارة والإنتروبيا (ΔS ≥ Q/T)"
      ],
      ku_ba: [
        "جهـ و زەبرێ بزاڤێ (Δx · Δp ≥ ℏ/2)",
        "وزە و بارستە (E = mc²)",
        "خێرایی و دەم (v = d/t)",
        "پلەیا گەرمیێ و ئینترۆپی (ΔS ≥ Q/T)"
      ],
      ku_so: [
        "شوێن و مۆمێنتۆم (Δx · Δp ≥ ℏ/2)",
        "وزە و بارستە (E = mc²)",
        "خێرایی و کات (v = d/t)",
        "پلەی گەرمی و ئینترۆپی (ΔS ≥ Q/T)"
      ]
    },
    correctIdx: 0,
    explanation: {
      en: "The uncertainty principle states that the product of the uncertainties of position and momentum is always greater than or equal to h-bar over two. This is critical when coding a high-precision physics simulation using advanced 3D animation software to accurately render quantum fluctuations.",
      ar: "ينص مبدأ عدم اليقين على أن حاصل ضرب ريبات الموقع والزخم يكون دائماً أكبر من أو يساوي ثابت بلانك المختزل مقسوماً على 2. هذا الفهم ضروري للغاية عند تصميم محاكاة الفيزياء عالية الدقة عبر برامج أنيميشن ثلاثي الأبعاد لمحاكاة الجسيمات دون الذرية بأعلى كفاءة رندرة.",
      ku_ba: "پڕەنسیپا نادیاریێ دیار دکەت کو ئەنجامێ نادیارییا جهـ و زەبرێ بزاڤێ هەمیشە مەزنترە یان یەکسانە ب بارا h ل سەر دوو. ئەڤە گەلەک گرنگە دەمێ تۆ شۆبهێنەرێ کێشکرنێ یان محاكاة الفيزياء بەرهەم دئینی ب ڕێیا برامج أنيميشن ثلاثي الأبعاد.",
      ku_so: "پڕەنسیپی نادیاری دەڵێت کە ئەنجامی نادیاری شوێن و مۆمێنتۆم هەمیشە گەورەتر یان یەکسانە بە h-bar دابەشکراو بەسەر دوو. ئەم تێگەیشتنە زۆر گرنگە لە کاتی کۆدکردنی پرۆژەکانی محاكاة الفيزياء بە بەکارهێنانی برامج أنيميشن ثلاثي الأبعاد."
    }
  },
  {
    id: 2,
    category: {
      en: "General Relativity",
      ar: "النسبية العامة",
      ku_ba: "ڕێژەییا گشتی",
      ku_so: "ڕێژەیی گشتی"
    },
    question: {
      en: "What is the radius of the event horizon for a non-rotating, spherically symmetric black hole called?",
      ar: "ماذا يسمى نصف قطر أفق الحدث لثقب أسود غير دوار وذو تماثل كروي؟",
      ku_ba: "نیڤ تیرەیا ئاسۆیا ڕووداوێ بۆ کونەکا ڕەش یا نەخولاوە و کەرتی چییە؟",
      ku_so: "نیوەتیرەی ئاسۆی ڕووداو بۆ کونێکی ڕەشی نەخولاوی هاوتەریب چی پێدەوترێت؟"
    },
    options: {
      en: [
        "Einstein Radius",
        "Schwarzschild Radius (Rs = 2GM/c²)",
        "Hawking Limit",
        "Planck Length"
      ],
      ar: [
        "نصف قطر أينشتاين",
        "نصف قطر شوارزشيلد (Rs = 2GM/c²)",
        "حد هاوكينغ",
        "طول بلانك"
      ],
      ku_ba: [
        "نیڤ تیرا ئەنشتاینی",
        "نیڤ تیرا شوارزشیلد (Rs = 2GM/c²)",
        "سنورێ هاوکینگی",
        "درێژیا بلانکی"
      ],
      ku_so: [
        "نیوەتیرەی ئەنشتاین",
        "نیوەتیرەی شوارزشێڵد (Rs = 2GM/c²)",
        "سنووری هاوکینگ",
        "درێژی بلانک"
      ]
    },
    correctIdx: 1,
    explanation: {
      en: "The Schwarzschild radius defines the physical limit where gravitational escape velocity equals the speed of light. Modern rendering engines and high-end graphic workstations are required to calculate ray tracing under such intense gravity simulations.",
      ar: "يحدد نصف قطر شوارزشيلد الحد الفيزيائي الكوني حيث تتساوى سرعة الإفلات من الجاذبية مع سرعة الضوء. لحساب انحناء الضوء الفلكي بدقة حول الثقوب السوداء، يتطلب الأمر أجهزة الرندرة فائقة الأداء وبطاقات الرسوميات الحديثة لتتبع الأشعة في الوقت الفعلي.",
      ku_ba: "نیڤ تیرا شوارزشیلد سنورێ فیزیایی دیار دکەت یێ کو ل وێرێ خێراییا ڕەڤینێ ژ کێشکرنێ یەکسان دبیت دگەل خێراییا ڕۆناهیێ. پێویستی ب أجهزة الرندرة یا بهێز هەیە بۆ نیشاندانا تیشکێن ڕۆناهیێ ل دەور مۆدێلێ کونا ڕەش.",
      ku_so: "نیوەتیرەی شوارزشێڵد سنووری فیزیایی دیاری دەکات کە تێیدا خێرایی ڕزگاربوون لە هێزی کێشکردن یەکسانە بە خێرایی ڕووناکی. بۆ نمایشکردنی ڕووناکی بە شێوەی سێ ڕەهەندی پێویستمان بە أجهزة الرندرة ی زۆر بەهێز هەیە."
    }
  },
  {
    id: 3,
    category: {
      en: "Thermodynamics",
      ar: "الديناميكا الحرارية",
      ku_ba: "تێرمۆداینامیک",
      ku_so: "تێرمۆداینامیک"
    },
    question: {
      en: "According to Landauer's Principle, what is the minimum thermodynamic entropy generated by erasing one bit of classical information?",
      ar: "وفقاً لمبدأ لانداور، ما هو الحد الأدنى من الإنتروبيا الديناميكية الحرارية المتولدة عن مسح بت واحد من المعلومات الكلاسيكية؟",
      ku_ba: "ل دویف پرەنسیپا لاندوەر، کێمتریین ئینترۆپیا تێرمۆداینامیک یا پەیدابووی ژ ژێبرنا ئێک بت ژ زانیارییان چییە؟",
      ku_so: "بەپێی پڕەنسیپی لانداوەر، کەمترین ئینترۆپی گەرمی کە دروست دەبێت لە ئەنجامی سڕینەوەی یەک بت لە زانیاری کلاسیکی چییە؟"
    },
    options: {
      en: [
        "Zero entropy",
        "kB ln(2)",
        "Plancks constant (h)",
        "Boltzmann constant (kB)"
      ],
      ar: [
        "صفر إنتروبيا",
        "ثابت بولتزمان مضروباً في اللوغاريتم الطبيعي لـ 2 (kB ln(2))",
        "ثابت بلانك (h)",
        "ثابت بولتزمان (kB)"
      ],
      ku_ba: [
        "سفر ئینترۆپی",
        "kB ln(2)",
        "ثابتا بلانکی (h)",
        "ثابتا بۆڵتزمانی (kB)"
      ],
      ku_so: [
        "سفر ئینترۆپی",
        "kB ln(2)",
        "ثابتی بلانک (h)",
        "ثابتی بۆڵتزمان (kB)"
      ]
    },
    correctIdx: 1,
    explanation: {
      en: "Landauer's Principle bridges thermodynamics and information theory, stating that erasing information always dissipates a microscopic amount of heat (kT ln 2). Computing this theoretical limit is vital for semiconductor physics courses found on educational course platforms.",
      ar: "يربط مبدأ لانداور بين الديناميكا الحرارية ونظرية المعلومات، حيث ينص على أن مسح المعلومات يشتت دائماً كمية مجهرية من الحرارة تساوي (kT ln 2). تدريس هذا المفهوم يعطي قيمة علمية استثنائية للمحتوى الرقمي المنشور على منصات الكورسات التعليمية.",
      ku_ba: "پڕەنسیپا لاندوەر پەیوەندیێ دناڤبەرا تێرمۆداینامیک و بیردۆزا زانیاریان دا دروست دکەت. ئەڤە بابەتەکێ ناوازەیە ل سەر منصات الكورسات التعليمية.",
      ku_so: "پڕەنسیپی لانداوەر پەیوەندی لە نێوان تێرمۆداینامیک و تیۆری زانیاریدا دروست دەکات. ئەم بابەتانە گرنگییەکی زۆریان هەیە لە بابەتە فێرکارییەکانی سەر منصات الكورسات التعليمية."
    }
  },
  {
    id: 4,
    category: {
      en: "Cosmology",
      ar: "علم الكونيات",
      ku_ba: "کۆسمۆلۆجی",
      ku_so: "کۆسمۆلۆجی"
    },
    question: {
      en: "What cosmological model describes the universe as flat, expanding, and dominated by cold dark matter and dark energy?",
      ar: "ما هو النموذج الكوني الذي يصف الكون بأنه مسطح، آخذ في التمدد، ويهيمن عليه المادة المظلمة الباردة والطاقة المظلمة؟",
      ku_ba: "کیش مۆدێلا کۆسمۆلۆجی گەردوونی وەک تەخت و بەرفەرهبوو نیشان ددەت کو ماددێ تاری یێ سارد و وزەیا تاری کونترۆڵ دکەت؟",
      ku_so: "کام مۆدێلی گەردوونی وەسفی گەردوون دەکات بە تەخت، بەرفراوانبوو، و ژێر دەسەڵاتی ماددەی تاریکی سارد و وزەی تاریک؟"
    },
    options: {
      en: [
        "Steady State Model",
        "Lambda-CDM Model (ΛCDM)",
        "Hawking-Penrose Singularity",
        "Ekpyrotic Universe"
      ],
      ar: [
        "نموذج الحالة المستقرة",
        "نموذج لامبدا-سي دي إم (ΛCDM)",
        "متفردة هاوكينغ-بنروز",
        "الكون الإكبيروتي"
      ],
      ku_ba: [
        "مۆدێلا حالەتێ جێگیر",
        "مۆدێلا لامبدا-سی دی ئێم (ΛCDM)",
        "خالا کۆتایی یا هاوکینگ-پێنرۆز",
        "گەردوونێ ئەکپیرۆتیک"
      ],
      ku_so: [
        "مۆدێلی دۆخی جێگیر",
        "مۆدێلی لامبدا-سی دی ئێم (ΛCDM)",
        "خاڵی کۆتایی هاوکینگ-پێنرۆز",
        "گەردوونی ئەکپیرۆتیک"
      ]
    },
    correctIdx: 1,
    explanation: {
      en: "The Lambda-CDM model is the parametrization of the Big Bang cosmological model. Generating explanatory YouTube Shorts about ΛCDM using AI video editing tools yields highly viral academic reactions.",
      ar: "نموذج ΛCDM (لامبدا المادة المظلمة الباردة) هو المعيار الرياضي للنموذج القياسي للانفجار العظيم. إنتاج مقاطع فيديو تعليمية قصيرة تشرح هذا النموذج المعقد بالاستعانة بـ أدوات المونتاج بالذكاء الاصطناعي يحقق ملايين المشاهدات نظراً لفضول الجماهير الكوني.",
      ku_ba: "مۆدێلا ΛCDM مۆدێلا پێوانەیی یا تەقینا مەزنە. دروستکرنا کورتە ڤیدیۆیان ل سەر ئەڤی بابەتی ب ڕێیا أدوات المونتاج بالذكاء الاصطناعي سەرنجڕاکێش دبیت.",
      ku_so: "مۆدێلی ΛCDM مۆدێلی ستانداردی تەقینەوەی گەورەیە. بەرهەمێهێنانی ڤیدیۆی کورت لەسەر ئەم بابەتانە بە بەکارهێنانی أدوات المونتاج بالذكاء الاصطناعي بینەرێکی زۆر ڕادەکێشێت."
    }
  },
  {
    id: 5,
    category: {
      en: "Fluid Dynamics",
      ar: "ديناميكا السوائل",
      ku_ba: "دینامیکیا شلاکان",
      ku_so: "دینامیکی شلەکان"
    },
    question: {
      en: "What physical state of matter is characterized by complete absence of viscosity, allowing fluid to flow without losing kinetic energy?",
      ar: "ما هي الحالة الفيزيائية للمادة التي تتميز بالغياب التام للزوجة، مما يسمح للسائل بالتدفق دون فقدان طاقته الحركية؟",
      ku_ba: "کیش حالەتێ فیزیایی یێ ماددەی ب نەمانا تەمام یا چسپانیێ دهێتە نیاسین، کو تێدا شلاکی بێ بەرزەکرنا وزەیا لڤینێ دچیت؟",
      ku_so: "کام دۆخی فیزیایی ماددە جیادەکرێتەوە بە نەبوونی تەواوی لکانی شلە، کە ڕێگە دەدات شلەکە بڕوات بێ لەدەستدانی وزەی جوڵاو؟"
    },
    options: {
      en: [
        "Plasma",
        "Superfluidity",
        "Superconductivity",
        "Bose-Einstein Condensate Gas"
      ],
      ar: [
        "البلازما",
        "السيولة الفائقة (Superfluidity)",
        "الموصلية الفائقة",
        "غاز مكثف بوز-أينشتاين"
      ],
      ku_ba: [
        "پلازما",
        "شلاکییا نایاب (Superfluidity)",
        "گەیاندنا نایاب",
        "گازا بوز-ئەنشتاین"
      ],
      ku_so: [
        "پلازما",
        "شلۆقێتی نایاب (Superfluidity)",
        "گەیاندنی نایاب",
        "گازی بوز-ئەنشتاین"
      ]
    },
    correctIdx: 1,
    explanation: {
      en: "Superfluidity occurs in Helium-4 at lambda point, exhibiting macroscopic quantum properties. Narrating these macroscopic quantum phenomena requires crystal clear sound recording using high-end studio audio equipment to captivate listeners.",
      ar: "تحدث السيولة الفائقة في الهيليوم المسال عند درجات حرارة قريبة من الصفر المطلق، حيث يتدفق السائل ضد الجاذبية ليتسلق جدران الوعاء. شرح هذه الظواهر الغريبة يحتاج إلى تسجيل صوتي نقي خالٍ من الضوضاء عبر معدات الاستوديو الصوتية وميكروفونات العزل المتقدمة لشد انتباه السامعين.",
      ku_ba: "شلاکییا نایاب د هلیۆمێ دا پەیدا دبیت ل پلێن نێزیکی سفرا رەها. تۆمارکرنا دەنگێ ل سەر ئەڤان دیاردان پێویستی ب معدات الاستوديو الصوتية یا باش هەیە.",
      ku_so: "شلۆقێتی نایاب لە هێلیۆمدا ڕوودەدات لە پلەی گەرمی نزیک لە سفری ڕەها. تۆمارکردنی دەنگ لەسەر ئەم بابەتانە پێویستی بە معدات الاستوديو الصوتية ی پرۆفیشناڵ هەیە."
    }
  },
  {
    id: 6,
    category: {
      en: "Astrophysics",
      ar: "الفيزياء الفلكية",
      ku_ba: "فیزیایا فەلەکێ",
      ku_so: "فیزیای فەلەکی"
    },
    question: {
      en: "What is the maximum limit of mass that a stable white dwarf star can possess, beyond which it collapses into a neutron star or black hole?",
      ar: "ما هو الحد الأقصى للكتلة التي يمكن أن يمتلكها قزم أبيض مستقر، والتي في حال تجاوزها ينهار ليصبح نجمًا نيوترونيًا أو ثقبًا أسود؟",
      ku_ba: "کۆما هەرە مەزن یا ئەستێرەکا سپی یا جێگیر دشێت هەبیت، کو پاش تێپەڕاندنا وێ دێ بیتە ئەستێرەکا نيوترۆنی یان کونەکا ڕەش چییە؟",
      ku_so: "زۆرترین سنووری بارستایی کە ئەستێرەیەکی سپی جێگیر دەتوانێت هەیبێت، کە دوای تێپەڕاندنی دەبێت بە ئەستێرەیەکی نۆترۆنی یان کونێکی ڕەش چییە؟"
    },
    options: {
      en: [
        "Oppenheimer-Volkoff Limit",
        "Chandrasekhar Limit (~1.44 Solar Masses)",
        "Eddington Limit",
        "Jeans Mass Limit"
      ],
      ar: [
        "حد أوبنهايمر-فولكوف",
        "حد تشاندراسيكار (~1.44 كتلة شمسية)",
        "حد إدينغتون",
        "حد جينس للكتلة"
      ],
      ku_ba: [
        "سنورێ ئۆپنهایمەر-ڤۆڵکۆف",
        "سنورێ چاندراسیکار (~1.44 کۆما ڕۆژێ)",
        "سنورێ ئێدینگتۆن",
        "سنورێ کێشا جینز"
      ],
      ku_so: [
        "سنووری ئۆپنهایمەر-ڤۆڵکۆف",
        "سنووری چاندراسیکار (~1.44 بارستایی خۆر)",
        "سنووری ئێدینگتۆن",
        "سنووری کێشی جینز"
      ]
    },
    correctIdx: 1,
    explanation: {
      en: "The Chandrasekhar limit determines if electron degeneracy pressure can withstand gravity. Studying star collapse with immersive 3D simulations helps simplify complex astrophysics for educational audiences.",
      ar: "يحدد حد تشاندراسيكار (حوالي 1.44 كتلة شمسية) ما إذا كان ضغط الانحلال للإلكترونات قادراً على مقاومة سحق الجاذبية. بناء نماذج ثلاثية الأبعاد لمحاكاة انفجار المستعرات العظمى (Supernova) يعد فكرة عبقرية لإنتاج محتوى علمي متكامل.",
      ku_ba: "سنورێ چاندراسیکار دیار دکەت کا ئەستێرە دشێت بەرگرییا کێشکرنێ بکەت یان نە. دروستکرنا مۆدێلێن ٣ ڕەهەندی بۆ تێگەهشتنا ئەڤی بابەتی زۆر هاریکارە.",
      ku_so: "سنووری چاندراسیکار دیاری دەکات کە ئایا ئەستێرەکە دەتوانێت بەرگری لە هێزی کێشکردن بکات یان نا. بەرهەمهێنانی مۆدێلی سێ ڕەهەندی بۆ تێگەهشتنی ئەم بابەتانە گەلەک گرنگە."
    }
  }
];

export default function PhysicsQuiz({ lang = "ar" }: PhysicsQuizProps) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [unlockedRank, setUnlockedRank] = useState<string>("");
  const [unlockedRankAr, setUnlockedRankAr] = useState<string>("");
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [customStreak, setCustomStreak] = useState<number>(0);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem("hijr_admin_logged_in") === "true";
    } catch {
      return false;
    }
  });

  const tQuiz = {
    title: {
      en: "Theoretical Physics Professional Competency Assessment",
      ar: "اختبار الكفاءة المهنية للفيزياء النظرية والكونية",
      ku_ba: "هەلسەنگاندنا کارامەییا پیشەیی یا فیزیایا تیۆری",
      ku_so: "هەڵسەنگاندنی لێهاتوویی پیشەیی فیزیای تیۆری"
    },
    sub: {
      en: "A challenging test designed for professional physicists to assess depth of cosmic, quantum, and thermodynamic mastery.",
      ar: "أداة تفاعلية متقدمة لاختبار قدرات الفيزيائيين المحترفين والتحقق من عمق فهمهم للمفاهيم الكونية والنسبية وميكانيكا الكم والديناميكا الحرارية.",
      ku_ba: "ئامرازەکا پێشکەفتی بۆ تاقیکرنا شیانێن فیزیاڤانێن پیشەیی د مفاهیمێن گەردوونی و کوانتەم دا.",
      ku_so: "ئامرازێکی پێشکەوتوو بۆ تاقیکردنەوەی تواناکانی فیزیازانانی پیشەیی لە چەمکە گەردوونی و کوانتەمەکاندا."
    },
    scoreLabel: {
      en: "Your Final Cosmic Score",
      ar: "نتيجتك الكونية النهائية",
      ku_ba: "نمرەیا تە یا کۆتایی یا گەردوونی",
      ku_so: "نمرەی کۆتایی گەردوونی تۆ"
    },
    of: { en: "of", ar: "من أصل", ku_ba: "ژ", ku_so: "لە" },
    correct: { en: "Correct Answer!", ar: "إجابة صحيحة ومثالية!", ku_ba: "بەرسڤا ڕاستە!", ku_so: "وەڵامی ڕاستە!" },
    incorrect: { en: "Quantum Interference (Incorrect)", ar: "تداخل كمي (إجابة غير دقيقة)", ku_ba: "تێکهەڵچوونا کوانتەم (شاشە)", ku_so: "تێکچوونی کوانتەم (هەڵەیە)" },
    next: { en: "Proceed to Next Particle", ar: "انتقل إلى الجسيم التالي", ku_ba: "بچە بەرسڤا دی", ku_so: "بڕۆ بۆ وەڵامی داهاتوو" },
    resultsBtn: { en: "Calculate Final Quantum State", ar: "احسب الحالة الكمية النهائية", ku_ba: "حسابکرنا دەرئەنجامان", ku_so: "حیسابکردنی ئەنجامەکان" },
    retake: { en: "Re-align Cosmic Particles (Retake Quiz)", ar: "أعد محاذاة الجسيمات الكونية (إعادة الاختبار)", ku_ba: "دوبارە تاقیکردنەوە", ku_so: "دووبارە تاقیکردنەوە" },
    explanationTitle: { en: "Relativistic Analysis:", ar: "التحليل الفيزيائي والربط المعرفي:", ku_ba: "شیکاریا ڕێژەیی:", ku_so: "شیکاری ڕێژەیی:" },
    cpcTipTitle: { en: "Hijr Space Team Tip:", ar: "نصيحة فريق فضاء حِجر لصناعة المحتوى العلمي:", ku_ba: "نصيحة فريق فضاء حِجر:", ku_so: "نصيحة فريق فضاء حِجر:" },
    cpcTipText: {
      en: "Integrating physics simulation visuals rendered via premium 3D animation software and high CPC topics boosts real AdSense CPM significantly. Use clear sound on your educational platforms to maximize creator monetization.",
      ar: "دمج عروض محاكاة الفيزياء البصرية التي يتم رندرتها عبر برامج أنيميشن ثلاثي الأبعاد واستهداف مواضيع علمية غالية الكلمات المفتاحية يرفع معدل الربح لكل ألف ظهور (CPM) في Google AdSense بشكل مذهل. واحرص على استخدام معدات الاستوديو الصوتية لنقاء صوتي يجذب الزوار للبقاء أطول فترة داخل منصات الكورسات التعليمية الخاصة بك.",
      ku_ba: "تێکهەڵکردنا دیمەنێن محاكاة الفيزياء دگەل برامج أنيميشن ثلاثي الأبعاد دبیته ئەگەرێ بلندبوونا داهاتێ تە د Google AdSense دا.",
      ku_so: "تێکەڵکردنی دیمەنەکانی محاكاة الفيزياء لەگەڵ برامج أنيميشن ثلاثي الأبعاد دەبێتە هۆی بەرزبوونەوەی داهاتت لە Google AdSense دا."
    },
    shareBtn: { en: "Share Quantum Certificate", ar: "شارك شهادة التميز الفيزيائي الكوني", ku_ba: "مژارکرنا باوەرنامێ", ku_so: "مژارکردنی بڕوانامە" }
  };

  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  useEffect(() => {
    // Load local storage custom streak
    const saved = localStorage.getItem("hagar_quiz_streak");
    if (saved) {
      setCustomStreak(parseInt(saved));
    }

    const checkAdmin = () => {
      try {
        setIsAdmin(sessionStorage.getItem("hijr_admin_logged_in") === "true");
      } catch {
        setIsAdmin(false);
      }
    };
    checkAdmin();
    window.addEventListener("click", checkAdmin);
    window.addEventListener("hijr_admin_login", checkAdmin);
    return () => {
      window.removeEventListener("click", checkAdmin);
      window.removeEventListener("hijr_admin_login", checkAdmin);
    };
  }, []);

  const handleOptionSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOptionIdx(idx);
    setIsAnswered(true);

    const isCorrect = idx === QUESTIONS[currentQuestionIdx].correctIdx;

    if (!isMuted) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        if (isCorrect) {
          oscillator.type = "sine";
          oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
          oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
          gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
          oscillator.start();
          oscillator.stop(audioCtx.currentTime + 0.3);
        } else {
          oscillator.type = "sawtooth";
          oscillator.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
          oscillator.frequency.linearRampToValueAtTime(110, audioCtx.currentTime + 0.2); // A2
          gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
          oscillator.start();
          oscillator.stop(audioCtx.currentTime + 0.35);
        }
      } catch (e) {
        console.warn("Web Audio API not supported or blocked in iframe", e);
      }
    }

    if (isCorrect) {
      setScore(prev => prev + 1);
      showToast(
        lang === "ar" ? "أصبت المدار بدقة! زادت مستويات طاقتك الكونية." : "Orbital hit! Your cosmic energy has intensified.",
        lang === "ar" ? "تجاذب صحيح" : "Gravitational Alignment",
        "success"
      );
    } else {
      showToast(
        lang === "ar" ? "اصطدم الجسيم بمدار خاطئ. تفحص التحليل الفيزيائي." : "Particle collision in wrong orbit. Study the quantum analysis.",
        lang === "ar" ? "تشتت كمي" : "Quantum Scattering",
        "info"
      );
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOptionIdx(null);
      setIsAnswered(false);
    } else {
      // Calculate rank based on score
      const finalScore = score + (selectedOptionIdx === QUESTIONS[currentQuestionIdx].correctIdx ? 1 : 0);
      const percentage = (finalScore / QUESTIONS.length) * 100;
      let rank = "Classical Cadet";
      let rankAr = "كاديت الميكانيكا الكلاسيكية";
      if (percentage >= 90) {
        rank = "Relativistic Grandmaster";
        rankAr = "غراند ماستر في الفيزياء النسبية والكمية";
      } else if (percentage >= 70) {
        rank = "Astrophysical Navigator";
        rankAr = "ملاح الفيزياء الفلكية والجسيمات";
      } else if (percentage >= 40) {
        rank = "Thermodynamic Investigator";
        rankAr = "باحث الديناميكا الحرارية والطاقة";
      }

      setUnlockedRank(rank);
      setUnlockedRankAr(rankAr);
      setShowResults(true);

      // Increase streak
      const newStreak = customStreak + 1;
      setCustomStreak(newStreak);
      localStorage.setItem("hagar_quiz_streak", newStreak.toString());

      // Trigger custom confetti event
      window.dispatchEvent(new CustomEvent("hagar_physics_confetti", { detail: { type: "milestone" } }));
      
      // Sync achievements
      try {
        const statsObj = JSON.parse(localStorage.getItem("hagar_user_stats") || "{}");
        statsObj.totalCalculations = (statsObj.totalCalculations || 0) + 1;
        localStorage.setItem("hagar_user_stats", JSON.stringify(statsObj));
        window.dispatchEvent(new Event("hagar_stats_updated"));
      } catch (e) {}
    }
  };

  const handleReset = () => {
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  const handleShare = () => {
    const finalRank = lang === "ar" ? unlockedRankAr : unlockedRank;
    const shareText = lang === "ar" 
      ? `لقد اجتزت اختبار الكفاءة الفيزيائية وحصلت على رتبة "${finalRank}" بنتيجة ${score}/${QUESTIONS.length} في فضاء حِجر للفيزياء! 🚀`
      : `I scored ${score}/${QUESTIONS.length} and unlocked the "${finalRank}" rank in the Hijr Physics Space Professional Assessment! 🚀`;

    if (navigator.share) {
      navigator.share({
        title: "Hijr Physics Space Certificate",
        text: shareText,
        url: window.location.href
      }).then(() => {
        showToast("Shared certificate successfully", "Cosmic Beacon", "success");
      }).catch(() => {
        // Fallback copy
        navigator.clipboard.writeText(shareText);
        showToast(lang === "ar" ? "تم نسخ نص الشهادة بنجاح لمشاركتها!" : "Certificate text copied to clipboard!", "Clipboard Synced", "success");
      });
    } else {
      navigator.clipboard.writeText(shareText);
      showToast(lang === "ar" ? "تم نسخ نص الشهادة بنجاح لمشاركتها!" : "Certificate text copied to clipboard!", "Clipboard Synced", "success");
    }
  };

  const activeQuestion = QUESTIONS[currentQuestionIdx];
  const progressPercent = ((currentQuestionIdx + 1) / QUESTIONS.length) * 100;

  return (
    <div className="space-y-6" id="physics-professional-quiz-root">
      {/* Quiz Header & SEO Card */}
      <div className="bg-slate-950/70 border border-slate-900 rounded-3xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className={`space-y-3 flex-1 ${isRtl ? "text-right" : "text-left"}`}>
          <div className="inline-flex items-center gap-1.5 bg-indigo-950/60 text-indigo-400 text-[10px] font-mono uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-indigo-500/20">
            <Award className="w-3.5 h-3.5 animate-pulse" />
            <span>{lang === "ar" ? "أداة قياس القدرات الاحترافية" : "Professional Physicists Standard"}</span>
          </div>
          <h2 className="text-xl md:text-2xl font-display font-extrabold text-white leading-tight">
            {tQuiz.title[lang] || tQuiz.title.ar}
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
            {tQuiz.sub[lang] || tQuiz.sub.ar}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[10px] text-slate-500">
            <span className="flex items-center gap-1">
              <Zap className="text-amber-400 w-3 h-3" />
              <span>{lang === "ar" ? `الأسئلة المستهدفة: ${QUESTIONS.length}` : `Targeted questions: ${QUESTIONS.length}`}</span>
            </span>
            <span className="flex items-center gap-1">
              <Cpu className="text-cyan-400 w-3 h-3" />
              <span>{lang === "ar" ? "ميكانيكا الكم، النسبية العامة، السوائل، والتحليل" : "QM, General Relativity, Superfluidity"}</span>
            </span>
            <span className="flex items-center gap-1">
              <Flame className="text-red-400 w-3 h-3 animate-pulse" />
              <span>{lang === "ar" ? `سلسلة الانتصارات: ${customStreak} دورات` : `Streak: ${customStreak} completions`}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mute sound toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-800 transition-all cursor-pointer text-xs flex items-center gap-1"
            title={lang === "ar" ? "تفعيل/كتم الصوت التفاعلي" : "Toggle feedback audio frequencies"}
          >
            <Volume2 className={`w-4 h-4 ${isMuted ? "text-slate-600 line-through" : "text-cyan-400 animate-bounce"}`} />
            <span className="font-mono text-[9px]">{isMuted ? (lang === "ar" ? "مكتوم" : "Muted") : (lang === "ar" ? "تفاعلي" : "Sonic")}</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key="quiz-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-950/40 border border-slate-900 rounded-3xl p-6 md:p-8 backdrop-blur-sm relative space-y-6"
          >
            {/* Progress line */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-indigo-400">
                <span>{lang === "ar" ? `الجسيم المعرفي ${currentQuestionIdx + 1} من أصل ${QUESTIONS.length}` : `Knowledge particle ${currentQuestionIdx + 1} of ${QUESTIONS.length}`}</span>
                <span>{Math.round(progressPercent)}%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-900">
                <div 
                  className="bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Box */}
            <div className={`space-y-4 ${isRtl ? "text-right" : "text-left"}`}>
              <span className="inline-block bg-slate-900 border border-slate-800 text-slate-400 font-mono font-bold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-md">
                {activeQuestion.category[lang] || activeQuestion.category.ar}
              </span>
              <h3 className="text-sm md:text-base font-bold text-white font-display leading-relaxed">
                {activeQuestion.question[lang] || activeQuestion.question.ar}
              </h3>
            </div>

            {/* Options grid */}
            <div className="grid grid-cols-1 gap-3">
              {(activeQuestion.options[lang] || activeQuestion.options.ar).map((option, idx) => {
                const isSelected = selectedOptionIdx === idx;
                const isCorrect = idx === activeQuestion.correctIdx;
                
                let optionStyle = "bg-slate-900/40 border-slate-900 text-slate-300 hover:bg-slate-900 hover:text-white";
                if (isAnswered) {
                  if (isSelected) {
                    optionStyle = isCorrect 
                      ? "bg-emerald-950/50 border-emerald-500 text-emerald-400" 
                      : "bg-rose-950/50 border-rose-500 text-rose-400";
                  } else if (isCorrect) {
                    optionStyle = "bg-emerald-950/20 border-emerald-500/40 text-emerald-500";
                  } else {
                    optionStyle = "bg-slate-950/20 border-slate-950 text-slate-600 pointer-events-none";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionSelect(idx)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-semibold font-display tracking-wide flex items-center justify-between gap-4 transition-all cursor-pointer relative overflow-hidden ${optionStyle} ${isRtl ? "flex-row-reverse text-right" : ""}`}
                  >
                    <span>{option}</span>
                    <span className="shrink-0 font-mono text-[10px]">
                      {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 inline" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0 inline" />}
                      {!isAnswered && <HelpCircle className="w-4 h-4 text-slate-600 shrink-0 inline" />}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Feedback and Relativistic Explanation Box */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-950 border border-slate-900 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-400" />
                    <span className="text-[11px] font-mono font-bold text-indigo-400 uppercase tracking-wide">
                      {tQuiz.explanationTitle[lang] || tQuiz.explanationTitle.ar}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed text-justify">
                    {activeQuestion.explanation[lang] || activeQuestion.explanation.ar}
                  </p>

                  {/* Adsense High CPC integration advisory */}
                  {isAdmin && (
                    <div className="border-t border-slate-900 pt-3 mt-1 bg-indigo-950/10 p-3 rounded-lg border-l-4 border-indigo-500">
                      <span className="text-[10px] font-bold text-indigo-400 flex items-center gap-1.5 font-display mb-1">
                        <Star className="w-3.5 h-3.5 text-indigo-400 animate-spin-slow" />
                        {tQuiz.cpcTipTitle[lang] || tQuiz.cpcTipTitle.ar}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        {tQuiz.cpcTipText[lang] || tQuiz.cpcTipText.ar}
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            {isAnswered && (
              <div className={`flex ${isRtl ? "justify-start" : "justify-end"}`}>
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold font-display shadow-lg transition-all cursor-pointer flex items-center gap-2 hover:scale-102 active:scale-98"
                >
                  <span>
                    {currentQuestionIdx === QUESTIONS.length - 1 
                      ? (tQuiz.resultsBtn[lang] || tQuiz.resultsBtn.ar) 
                      : (tQuiz.next[lang] || tQuiz.next.ar)}
                  </span>
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="quiz-results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="bg-slate-950/40 border border-slate-900 rounded-3xl p-6 md:p-10 backdrop-blur-sm relative text-center space-y-8"
          >
            {/* Celestial Certificate Display */}
            <div className="max-w-xl mx-auto border-4 border-double border-indigo-500/30 bg-slate-950 rounded-2xl p-6 relative overflow-hidden space-y-6 shadow-2xl">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-tr from-cyan-500/10 to-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Trophy className="w-8 h-8 animate-bounce" />
                </div>
                <h4 className="text-[10px] font-mono tracking-widest uppercase text-slate-500 font-bold">
                  {lang === "ar" ? "وثيقة الإنجاز العلمي الكوني" : "Cosmic Achievement Endorsement"}
                </h4>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg md:text-xl font-bold text-white font-display">
                  {lang === "ar" ? "شهادة الكفاءة في الفيزياء المهنية" : "Theoretical Physics Competency Endorsement"}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                  {lang === "ar" 
                    ? "تشهد منصة فضاء حِجر للفيزياء بأن حامل هذا الأثير قد خضع لاختبار القدرات الاحترافية وأظهر فهماً استثنائياً للميكانيكا الكونية الدقيقة."
                    : "This certifies that the bearer has undergone professional capability evaluations in quantum physics, relativity, and thermodynamics."}
                </p>
              </div>

              {/* Score / Rank badges */}
              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto bg-slate-900/40 border border-slate-900 p-4 rounded-xl">
                <div className="text-center space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase font-mono font-semibold">{tQuiz.scoreLabel[lang] || tQuiz.scoreLabel.ar}</span>
                  <div className="text-lg font-extrabold text-cyan-400 font-mono">
                    {score} <span className="text-xs text-slate-500 font-normal">/ {QUESTIONS.length}</span>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase font-mono font-semibold">{lang === "ar" ? "الرتبة الممنوحة" : "Awarded Rank"}</span>
                  <div className="text-[11px] font-extrabold text-indigo-400 truncate leading-tight">
                    {lang === "ar" ? unlockedRankAr : unlockedRank}
                  </div>
                </div>
              </div>

              {/* Human-made Physics Creator tip */}
              {isAdmin && (
                <div className="bg-indigo-950/15 border-t border-slate-900 p-4 rounded-xl text-left space-y-2">
                  <div className="flex items-center gap-1.5 text-indigo-400 font-bold text-xs">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                    <span>{lang === "ar" ? "نصيحة فريق فضاء حِجر:" : "Hijr Space Team Critical Tip:"}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed text-justify">
                    {lang === "ar" 
                      ? "بصفتنا صناع محتوى فيزيائي، ندرك تماماً أن دمج عروض محاكاة الفيزياء التي يتم إنتاجها عبر برامج أنيميشن ثلاثي الأبعاد مثل التي تستخدمها قنوات عالمية كبرى كـ Kurzgesagt أو أساليب التقديم المشوقة كبرنامج الدحيح لا تضمن أرشفة علمية ممتازة فحسب، بل تستقطب إعلانات ذات سعر نقرة عالٍ (High CPC) لزيادة العائدات. نوصي بشدة بتقديم دروس علمية عبر منصات الكورسات التعليمية الخاصة بك مع استثمار معالجات قوية لرندرة مشاهد الثقوب السوداء والتمدد بدقة فائقة."
                      : "As physics creators, we know that integrating detailed simulation graphics rendered with top-tier 3D animation software (like those seen in channels like Kurzgesagt or engaging presentations like El Daheeh) helps capture cosmic fascination and dramatically increases AdSense CPC. Focus on producing high-quality content on educational platforms to leverage professional ad placements."}
                  </p>
                </div>
              )}

              <div className="text-[9px] text-slate-600 font-mono">
                {lang === "ar" ? "رقم المرجع الفلكي لـ حِجر: " : "Hijr Cosmic Ref ID: "}
                {(Math.random() * 100000000).toFixed(0)}
              </div>
            </div>

            {/* Interaction buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleShare}
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white rounded-xl text-xs font-bold font-display shadow-lg transition-all cursor-pointer flex items-center gap-2 hover:opacity-95 active:scale-95"
              >
                <Share2 className="w-4 h-4 text-white" />
                <span>{tQuiz.shareBtn[lang] || tQuiz.shareBtn.ar}</span>
              </button>
              <button
                onClick={handleReset}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 rounded-xl text-xs font-medium font-display transition-all cursor-pointer flex items-center gap-2 active:scale-95"
              >
                <RefreshCw className="w-4 h-4 text-indigo-400" />
                <span>{tQuiz.retake[lang] || tQuiz.retake.ar}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
