import React, { useState } from "react";
import { BookOpen, Search, Copy, Check, Filter, Compass, Globe, HelpCircle, Trophy, Sparkles, CheckCircle2, XCircle, DollarSign, ArrowRight, RotateCcw } from "lucide-react";
import { Language, translations } from "../translations";
import { logWalletTransaction } from "../types";

interface DailyFactArchiveProps {
  lang?: Language;
}

interface PhysicsFact {
  id: string;
  category: "Spacetime" | "Quantum" | "Stars" | "Cosmology";
  title: string;
  titleAr: string;
  fact: string;
  factAr: string;
  source: string;
}

const factsDatabase: PhysicsFact[] = [
  {
    id: "f1",
    category: "Spacetime",
    title: "Gravitational Time Dilation",
    titleAr: "تمدد الزمن الثقالي",
    fact: "Time runs slower closer to massive gravity fields. The atomic clock on GPS satellites runs slightly faster than clocks on the Earth's surface.",
    factAr: "يمر الوقت بشكل أبطأ بالقرب من حقول الجاذبية الهائلة. الساعة الذرية على الأقمار الصناعية لنظام تحديد المواقع العالمي (GPS) تعمل بشكل أسرع قليلاً من الساعات على سطح الأرض.",
    source: "Einstein's General Relativity"
  },
  {
    id: "f2",
    category: "Quantum",
    title: "Quantum Tunneling Spookiness",
    titleAr: "نفق الكم العجيب",
    fact: "Subatomic particles can pass through solid barriers that they shouldn't be able to physically cross. The sun relies on quantum tunneling to fuse hydrogen atoms.",
    factAr: "يمكن للجسيمات دون الذرية المرور عبر حواجز صلبة لا ينبغي لها عبورها مادياً. تعتمد الشمس على نفق الكم لدمج ذرات الهيدروجين وإنتاج الطاقة كقوة ضاغطة.",
    source: "Quantum Mechanics Foundations"
  },
  {
    id: "f3",
    category: "Stars",
    title: "Neutron Star Density",
    titleAr: "كثافة النجوم النيوترونية",
    fact: "A single teaspoon of material from a neutron star would weigh about 6 billion tons on Earth. This is because all its electrons and protons are collapsed into neutrons.",
    factAr: "ملعقة صغيرة واحدة من مادة النجم النيوتروني تزن حوالي 6 مليارات طن على كوكب الأرض. هذا لأن جميع إلكتروناتها وبروتوناتها منهارة ومدمجة بالكامل إلى نيوترونات مضغوطة.",
    source: "Astrophysical Stellar Models"
  },
  {
    id: "f4",
    category: "Cosmology",
    title: "Cosmic Microwave Background",
    titleAr: "إشعاع الخلفية الكونية الميكروي",
    fact: "If you tune an old analogue television to an empty channel, about 1% of the static fuzz you see is actually the remnant radiation left over from the Big Bang.",
    factAr: "إذا قمت بضبط تلفزيون تماثلي قديم على قناة فارغة، فإن حوالي 1% من الضوضاء الساكنة التي تراها هي في الواقع الإشعاع المتبقي من الانفجار العظيم.",
    source: "Big Bang Echo Records"
  },
  {
    id: "f5",
    category: "Spacetime",
    title: "The Scale of Black Holes",
    titleAr: "مقاييس الثقوب السوداء",
    fact: "If Earth were compressed into a black hole to satisfy its Schwarzschild radius, it would fit perfectly inside a marble about the size of a single cherry.",
    factAr: "إذا تم ضغط كوكب الأرض بالكامل ليصبح ثقباً أسوداً يستوفي نصف قطر شوارزشيلد، فإنه سيتناسب تماماً مع حبة كرز صغيرة.",
    source: "Schwarzschild Gravity Metrics"
  }
];

interface ChallengeQuestion {
  factId: string;
  question: string;
  questionAr: string;
  questionKuBa: string;
  questionKuSo: string;
  options: string[];
  optionsAr: string[];
  optionsKuBa: string[];
  optionsKuSo: string[];
  correctIndex: number;
  explanation: string;
  explanationAr: string;
  explanationKuBa: string;
  explanationKuSo: string;
}

const challengeQuestions: ChallengeQuestion[] = [
  {
    factId: "f1",
    question: "Which atomic clock runs slightly faster due to gravitational time dilation?",
    questionAr: "أي من الساعات الذرية تعمل بشكل أسرع قليلاً بسبب تمدد الزمن الثقالي الكوني؟",
    questionKuBa: "کیش ژ دەمژمێرێن ئەتۆمی خێراتر کاردکەت ژبەر تمدد الزمن الثقالي؟",
    questionKuSo: "کام لە کاژمێرە ئەتۆمییەکان کەمێک خێراتر کاردەکات بەهۆی تمدد الزمن الثقالي؟",
    options: ["Clocks on GPS satellites", "Clocks at Earth sea level", "Clocks in deep underground mines", "Clocks at the Earth's core"],
    optionsAr: ["الساعات الذرية على أقمار نظام GPS لتحديد المواقع", "الساعات الذرية عند مستوى سطح البحر على الأرض", "الساعات الذرية داخل المناجم العميقة تحت الأرض", "الساعات الذرية في مركز الأرض الجغرافي"],
    optionsKuBa: ["دەمژمێرێن ل سەر مانگێن دەستكرد یێن GPS", "دەمژمێرێن ل سەر ئاستێ دەریایێ ل سەر عەردی", "دەمژمێرێن ل ناڤ کانیێن كوير یێن بن عەردی", "دەمژمێرێن ل ناڤەندا عەردی"],
    optionsKuSo: ["کاژمێرەکانی سەر مانگە دەستکردەکانی GPS", "کاژمێرەکانی سەر ئاستی دەریا لەسەر زەوی", "کاژمێرەکانی ناو کانە قووڵەکانی ژێر زەوی", "کاژمێرەکانی ناوەندی زەوی"],
    correctIndex: 0,
    explanation: "Correct! Clocks further from Earth's center of mass experience weaker gravity and thus tick faster.",
    explanationAr: "صحيح! الساعات الأبعد عن مركز كتلة الأرض تواجه جاذبية أضعف وبالتالي تعمل بشكل أسرع.",
    explanationKuBa: "درستە! ئەو دەمژمێرێن دوورتر ژ ناڤەندا كێشكرنا عەردی هێزا كێشكرنێ يا لاوازتر دبینن و ب خێراتر كاردكەن.",
    explanationKuSo: "ڕاستە! ئەو کاژمێرانەی دوورترن لە ناوەندی کێشکردنی زەوی هێزی کێشکردنی لاوازتر دەبینن و خێراتر کاردەکەن."
  },
  {
    factId: "f2",
    question: "Which stellar process relies on quantum tunneling to fuse hydrogen atoms in the Sun?",
    questionAr: "ما هي العملية النجمية التي تعتمد على نفق الكم لدمج ذرات الهيدروجين وإنتاج الطاقة في الشمس؟",
    questionKuBa: "کیش پرۆسەيا فیزیاوی ل سەر خۆرێ پشت ب نفق الكم دگریت بۆ دوقوتاندنا ذراتێن هیدرۆجيني؟",
    questionKuSo: "کیش پڕۆسەی فیزیایی لەسەر خۆر پشت بە نفق الكم دەبەستێت بۆ یەکگرتنی گەردیلەکانی هیدرۆجین؟",
    options: ["Stellar Nuclear Fusion", "Chemical Combustion", "Solar Dark Matter Decay", "Gravitational Total Collapse"],
    optionsAr: ["الاندماج النووي للنجم", "الاحتراق الكيميائي للشمس", "تحلل المادة المظلمة الشمسية", "الانهيار الجاذبي الكلي"],
    optionsKuBa: ["یەكگرتنا نيوكليۆنی یا ستێران", "سوتنا كیمیایی", "ژناڤچوونا ماددێ تاری یێ خۆرێ", "داڕمانا كێشكرنێ یا گشتی"],
    optionsKuSo: ["یەکگرتنی ناوکی ئەستێرەیی", "سوتانی کیمیایی", "شیبوونەوەی ماددەی تاریکی خۆری", "داڕمانی کێشکردنی گشتی"],
    correctIndex: 0,
    explanation: "Excellent! Electrostatic repulsion would normally prevent hydrogen nuclei from fusing, but quantum tunneling lets them bypass this barrier.",
    explanationAr: "ممتاز! التنافر الكهرومغناطيسي يمنع دمج الأنوية عادةً، لكن نفق الكم يسمح لها باختراق هذا الحاجز وتسهيل الاندماج.",
    explanationKuBa: "یاسا نیشاددەت كو هێزا كارەبايی ڕێگریێ ل ئێكگرتنا نيوكليۆنی دكەت، بەلێ نفق الكم ڕێكێ ددەتێ بۆ تێپەڕاندنا ڤی بەربەستی.",
    explanationKuSo: "بێوێنەیە! هێزی کارەبایی ڕێگری لە یەکگرتنی ناوکی دەکات، بەڵام نفق الكم ڕێگەی پێدەدات بۆ تێپەڕدانی ئەم بەربەستە."
  },
  {
    factId: "f3",
    question: "A single teaspoon of neutron star material would weigh approximately how much on Earth?",
    questionAr: "كم تزن ملعقة صغيرة واحدة من مادة النجم النيوتروني فائق الكثافة على كوكب الأرض؟",
    questionKuBa: "ملعقەکا بچووک ژ ماددێ ستێرکا نيوترۆنی دێ هندی چی ل سەر عەردی كێش هەبیت؟",
    questionKuSo: "کەوچکێکی بچووک لە ماددەی ئەستێرەی نیوترۆنی چەند کێشی دەبێت لەسەر زەوی؟",
    options: ["About 6 billion tons", "About 6 million tons", "About 6,000 tons", "About 600 kilograms"],
    optionsAr: ["حوالي 6 مليارات طن", "حوالي 6 ملايين طن", "حوالي 6,000 طن", "حوالي 600 كيلوجرام"],
    optionsKuBa: ["نێزیكی 6 ملیار تەن", "نێزیكی 6 ملیون تەن", "نێزیكی 6 هەزار تەن", "نێزیكی 600 كيلۆگرام"],
    optionsKuSo: ["نزیکەی 6 ملیار تۆن", "نزیکەی 6 ملیۆن تۆن", "نزیکەی 6 هەزار تۆن", "نزیکەی 600 کیلۆگرام"],
    correctIndex: 0,
    explanation: "Absolutely! Neutron stars are extremely dense because their gravity collapses electrons and protons into tightly packed neutrons.",
    explanationAr: "بالتأكيد! النجوم النيوترونية شديدة الكثافة لأن جاذبيتها العالية تضغط الإلكترونات والبروتونات لتتحول لنيوترونات متراصة.",
    explanationKuBa: "بێگومان! ستێرکێن نيوترۆنی گەلەك چڕن چونكە كێشكرنا وان ئەليكترۆن و پرۆتۆنان بەرەو نيوترۆنێن توند دپەستێنيت.",
    explanationKuSo: "بێگومان! ئەستێرە نیوترۆنییەکان زۆر چڕن چونکە کێشکردنی زۆریان ئەلیکترۆن و پرۆتۆنەکان دەپەستێنێت بۆ نیوترۆنی توند."
  },
  {
    factId: "f4",
    question: "What percentage of static fuzz on an old analogue television is remnants of the Big Bang?",
    questionAr: "ما هي النسبة المئوية التقريبية للضوضاء الساكنة على التلفزيونات القديمة التي تعد بقايا الانفجار العظيم؟",
    questionKuBa: "چەند ژ سەدێ ژ شەپۆلێن گەلەری یێن تەلەفزیۆنێن كۆن پاشمایێن تەقینا مەزنن (Big Bang)؟",
    questionKuSo: "چەند لە سەدی شەپۆلە ڕەش و سپییەکانی تەلەفزیۆنی کۆن پاشماوەی تەقینەوەی مەزنن (Big Bang)؟",
    options: ["About 1%", "About 5%", "About 10%", "About 50%"],
    optionsAr: ["حوالي 1%", "حوالي 5%", "حوالي 10%", "حوالي 50%"],
    optionsKuBa: ["نێزیكی 1%", "نێزیكی 5%", "نێزیكی 10%", "نێزیكی 50%"],
    optionsKuSo: ["نزیکەی 1%", "نزیکەی 5%", "نزیکەی 10%", "نزیکەی 50%"],
    correctIndex: 0,
    explanation: "Correct! That background fuzz is the Cosmic Microwave Background (CMB) radiation, the oldest light in the universe.",
    explanationAr: "صحيح! تلك الضوضاء الساكنة هي بقايا إشعاع الخلفية الكونية الميكروي (CMB)، أقدم ضوء في الكون الفسيح.",
    explanationKuBa: "درستە! ئەو شەپۆلێ كۆن یێ تەلەفزیۆنی بریتییە ژ تیشكا پاشمایێ گەردوونی یێ ميكرۆوی (CMB)، كۆنترین ڕووناهی ل گەردوونی.",
    explanationKuSo: "ڕاستە! ئەو شەپۆلە بریتییە لە تیشکی پاشماوەی گەردوونی مایکڕۆوی (CMB)، کۆنترین ڕووناکی لە گەردووندا."
  },
  {
    factId: "f5",
    question: "If Earth were compressed into a black hole, what size of marble would it fit inside?",
    questionAr: "إذا تم ضغط كوكب الأرض بالكامل ليتحول إلى ثقب أسود، فما هو حجم الكزة التي سيتسع بداخلها؟",
    questionKuBa: "ئەگەر عەرد ب تەمامی بهێتە پەستاندن بۆ كونەکا ڕەش، دێ كەتە د ناڤ گۆپالەكێ ب چ مەزناهی؟",
    questionKuSo: "ئەگەر زەوی بە تەواوی بپەسترێت بۆ کونێکی ڕەش، دەکەوێتە ناو دەنکە شووشەیەک بە چ قەبارەیەک؟",
    options: ["A single cherry", "A standard apple", "A regulation basketball", "A microscopic grain of sand"],
    optionsAr: ["حبة كرز واحدة", "حبة تفاح عادية", "كرة سلة رسمية", "حبة رمل مجهرية"],
    optionsKuBa: ["گێلاسەکا تاك", "سێڤەکا ئاسایی", "تۆپەکا باسكێت بۆلێ", "تۆزەکا رملێ یا ميكرۆسكۆپی"],
    optionsKuSo: ["گێلاسێکی تاک", "سێوێکی ئاسایی", "تۆپێکی باسکە", "تۆزێکی لمی مایکرۆسکۆپی"],
    correctIndex: 0,
    explanation: "Exactly! The Schwarzschild radius of the Earth is only about 9 millimeters, about the size of a single cherry.",
    explanationAr: "بالضبط! نصف قطر شوارزشيلد للأرض هو حوالي 9 مليمترات فقط، وهو ما يطابق حجم حبة كرز واحدة!",
    explanationKuBa: "ب درستی! نیڤ قطر شوارزشيلد یێ عەردی تەنێ نێزیكی 9 مليمترایە، كۆ مەزناهيا گێلاسەکێیە.",
    explanationKuSo: "بە دروستی! نیوەتیرەی شوارزشێلدی زەوی تەنیا نزیکەی 9 ملیمەترە، کە هاوقەبارەی گێلاسێکە."
  }
];

const challengeTexts = {
  en: {
    title: "🧠 Daily Physics Challenge Mode",
    subtitle: "Test your cosmic knowledge based on learned facts to earn bonus simulated ad revenue!",
    questionLabel: "Challenge Question",
    rewardLabel: "Bonus Reward",
    correctMsg: "Correct! You earned +$15.00 simulated ad revenue!",
    wrongMsg: "Incorrect! Study the facts below and try again.",
    nextBtn: "Next Challenge",
    completedTitle: "Cosmic Challenges Completed!",
    completedDesc: "Outstanding! You answered all challenges. You can reset and play again anytime to sharpen your physics mastery.",
    resetBtn: "Restart Challenge",
    scoreLabel: "Score",
    earnBonus: "Earn $15.00",
  },
  ar: {
    title: "🧠 تحدي الفيزياء الكونية اليومي",
    subtitle: "اختبر معرفتك الفلكية بناءً على الحقائق السابقة لكسب أرباح إعلانية محاكاة إضافية!",
    questionLabel: "سؤال التحدي",
    rewardLabel: "مكافأة إضافية",
    correctMsg: "إجابة صحيحة! لقد كسبت +$15.00 من الأرباح الإعلانية المحاكاة!",
    wrongMsg: "إجابة خاطئة! ادرس الحقائق العلمية أدناه وحاول مجدداً.",
    nextBtn: "التحدي التالي",
    completedTitle: "اكتمل التحدي الكوني!",
    completedDesc: "ممتاز! لقد أجبت على جميع التحديات بنجاح. يمكنك إعادة التحدي مجدداً في أي وقت لتعزيز مهاراتك الفيزيائية.",
    resetBtn: "إعادة بدء التحدي",
    scoreLabel: "النتيجة",
    earnBonus: "اكسب $15.00",
  },
  ku_ba: {
    title: "🧠 تەحدیا فیزیا گەردوونی یا ڕۆژانە",
    subtitle: "زانیاریێن خۆ یێن فیزیاوی تاقي بكە ل سەر بنەمایێ ڕاستیێن خواندی دا كو قازانجێن ڕیکلامان یێن دەستکرد بدەستڤە بینی!",
    questionLabel: "پسیار",
    rewardLabel: "مكافأة",
    correctMsg: "بەرسڤا دروست! تە +$15.00 ژ داهاتێ ڕیکلامێن دەستکرد بدەستڤە ئینا!",
    wrongMsg: "بەرسڤا شاش! ڕاستیێن فیزیاوی یێن ل خوارێ بخوێنە و جارەکا دی تاقی بكە.",
    nextBtn: "تەحدیا بهێت",
    completedTitle: "تەحدی ب دوماهیك هات!",
    completedDesc: "تە بەرسڤا هەمی تەحدیان دا! تو دشێی هەر دەمێ بڤێی تەحدیێ ژ نوو دەستپێبكەی دا كو مهارەتێن خۆ یێن فیزیاوی بهێز بكەی.",
    resetBtn: "دەستپێکرنا تەحدیێ ژ نوو",
    scoreLabel: "نمرە",
    earnBonus: "$15.00 قازانج بكە",
  },
  ku_so: {
    title: "🧠 تەحەدای فیزیای گەردوونی ڕۆژانە",
    subtitle: "زانیارییە فیزیاییەکانی خۆت تاقی بکەرەوە لەسەر بنەمای ڕاستییە خوێندراوەکان بۆ بەدەستهێنانی داهاتی ڕیکلامی دەستکرد!",
    questionLabel: "پرسیار",
    rewardLabel: "خەڵات",
    correctMsg: "وەڵامی ڕاست! تۆ +$15.00 لە داهاتی ڕیکلامی دەستکردت بەدەستهێنا!",
    wrongMsg: "وەڵامی هەڵە! ڕاستییە فیزیاییەکانی خوارەوە بخوێنەرەوە و دووبارە تاقی بکەرەوە.",
    nextBtn: "تەحەدای داهاتوو",
    completedTitle: "تەحەدایەکە کۆتایی هات!",
    completedDesc: "تۆ وەڵامی هەموو تەحەدایەکانت دایەوە! دەتوانیت هەر کاتێک بێت تەحەدایەکە لە سەرەتاوە دەستپێبکەيتەوە بۆ بەهێزکردنی شارەزاییە فیزیاییەکانت.",
    resetBtn: "دەستپێکردنەوەی تەحەدایەکە",
    scoreLabel: "نمرە",
    earnBonus: "$15.00 بەدەست بهێنە",
  }
};

export default function DailyFactArchive({ lang = "en" }: DailyFactArchiveProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Challenge Mode State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [challengeFinished, setChallengeFinished] = useState(false);

  const t = translations[lang];
  const isAr = lang === "ar";
  const isKuBa = lang === "ku_ba";
  const isKuSo = lang === "ku_so";

  const currentChallengeTexts = challengeTexts[lang] || challengeTexts["en"];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredFacts = factsDatabase.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const searchText = search.toLowerCase();
    const titleText = isAr ? item.titleAr.toLowerCase() : item.title.toLowerCase();
    const bodyText = isAr ? item.factAr.toLowerCase() : item.fact.toLowerCase();
    const matchesSearch = titleText.includes(searchText) || bodyText.includes(searchText);
    return matchesCategory && matchesSearch;
  });

  const categories = ["All", "Spacetime", "Quantum", "Stars", "Cosmology"];

  // Challenge Action Logic
  const currentQuestion = challengeQuestions[currentQuestionIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      // Log $15.00 Simulated Advertising Revenue to Wallet
      logWalletTransaction(
        "earn",
        15.00,
        `Challenge Mode Bonus - Question ${currentQuestionIndex + 1}`,
        `مكافأة وضع التحدي الكوني - السؤال ${currentQuestionIndex + 1}`
      );

      // Trigger custom success notification
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: {
            title: isAr ? "🎉 إجابة فلكية صحيحة!" : "🎉 Correct Cosmic Answer!",
            message: isAr
              ? "لقد أجبت بشكل صحيح وكسبت $15.00 من الأرباح الإعلانية المحاكاة!"
              : "You answered correctly and earned $15.00 in simulated ad revenue!",
            type: "success"
          }
        })
      );
    } else {
      // Trigger error notification
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: {
            title: isAr ? "❌ إجابة خاطئة" : "❌ Incorrect Answer",
            message: isAr
              ? "حاول قراءة الحقائق الفيزيائية أدناه للعثور على الإجابة الصحيحة."
              : "Read the theoretical facts below to locate the correct answers.",
            type: "error"
          }
        })
      );
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentQuestionIndex + 1 < challengeQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setChallengeFinished(true);
    }
  };

  const handleResetChallenge = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setChallengeFinished(false);
  };

  // Localized question helper
  const getQuestionText = (q: ChallengeQuestion) => {
    if (isAr) return q.questionAr;
    if (isKuBa) return q.questionKuBa;
    if (isKuSo) return q.questionKuSo;
    return q.question;
  };

  const getOptionsList = (q: ChallengeQuestion) => {
    if (isAr) return q.optionsAr;
    if (isKuBa) return q.optionsKuBa;
    if (isKuSo) return q.optionsKuSo;
    return q.options;
  };

  const getExplanationText = (q: ChallengeQuestion) => {
    if (isAr) return q.explanationAr;
    if (isKuBa) return q.explanationKuBa;
    if (isKuSo) return q.explanationKuSo;
    return q.explanation;
  };

  return (
    <div className="space-y-6" id="daily-fact-archive" style={{ direction: isAr || isKuBa || isKuSo ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-indigo-400" />
          <span>{t.tabDailyFactArchive}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          {isAr
            ? "تصفح وابحث في موسوعتنا الشاملة للحقائق الفيزيائية والفلكية المثيرة للاهتمام."
            : "Explore, search, and parse our archive of theoretical physics and astrophysics breakthroughs."}
        </p>
      </div>

      {/* 🧠 CHALLENGE MODE CARD */}
      <div className="p-6 bg-gradient-to-br from-indigo-950/40 to-slate-900/60 border border-indigo-500/20 rounded-2xl relative overflow-hidden text-left shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        {!challengeFinished ? (
          <div className="space-y-5">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-indigo-900/30">
              <div className="space-y-1">
                <h3 className="text-sm font-display font-bold text-white flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-500 animate-bounce" />
                  <span>{currentChallengeTexts.title}</span>
                </h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {currentChallengeTexts.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono font-bold bg-indigo-950 border border-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-xl">
                  {currentChallengeTexts.scoreLabel}: {score} / {challengeQuestions.length}
                </span>

                <span className="text-[10px] font-mono font-bold bg-emerald-950 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-xl flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  <span>{currentChallengeTexts.earnBonus}</span>
                </span>
              </div>
            </div>

            {/* Question Stage */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                <span className="font-bold uppercase tracking-wider">
                  {currentChallengeTexts.questionLabel} {currentQuestionIndex + 1} / {challengeQuestions.length}
                </span>
                <span className="text-slate-500 font-medium">
                  {factsDatabase.find(f => f.id === currentQuestion.factId)?.category}
                </span>
              </div>

              <h4 className="text-sm font-bold text-white leading-relaxed">
                {getQuestionText(currentQuestion)}
              </h4>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {getOptionsList(currentQuestion).map((opt, idx) => {
                  const isCorrectAnswer = idx === currentQuestion.correctIndex;
                  const isUserSelected = idx === selectedOption;

                  let buttonStyles = "bg-slate-950/80 border-slate-850 text-slate-300 hover:bg-slate-900 hover:border-indigo-500/50 hover:text-white";
                  let optionIcon = null;

                  if (isAnswered) {
                    if (isCorrectAnswer) {
                      buttonStyles = "bg-emerald-950/60 border-emerald-500 text-emerald-400 font-bold";
                      optionIcon = <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
                    } else if (isUserSelected) {
                      buttonStyles = "bg-red-950/60 border-red-500 text-red-400 font-bold";
                      optionIcon = <XCircle className="w-4 h-4 text-red-400 shrink-0" />;
                    } else {
                      buttonStyles = "bg-slate-950/40 border-slate-900/60 text-slate-500 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`p-3.5 rounded-xl border text-xs text-left cursor-pointer transition-all duration-300 flex items-center justify-between gap-3 ${buttonStyles}`}
                    >
                      <span>{opt}</span>
                      {optionIcon}
                    </button>
                  );
                })}
              </div>

              {/* Answer Feedback / Explanations */}
              {isAnswered && (
                <div className="space-y-3.5 pt-2 animate-fade-in">
                  <div className={`p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    selectedOption === currentQuestion.correctIndex
                      ? "bg-emerald-950/20 border-emerald-500/10 text-emerald-400"
                      : "bg-red-950/20 border-red-500/10 text-red-400"
                  }`}>
                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">
                        {selectedOption === currentQuestion.correctIndex
                          ? currentChallengeTexts.correctMsg
                          : currentChallengeTexts.wrongMsg}
                      </p>
                      <p className="text-[11px] text-slate-300 mt-1.5 font-sans leading-normal">
                        {getExplanationText(currentQuestion)}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={handleNextQuestion}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-md"
                    >
                      <span>{currentChallengeTexts.nextBtn}</span>
                      <ArrowRight className={`w-4 h-4 ${isAr || isKuBa || isKuSo ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="py-6 text-center space-y-4 max-w-md mx-auto">
            <Trophy className="w-12 h-12 text-yellow-500 mx-auto animate-bounce" />
            <div className="space-y-1.5">
              <h3 className="text-sm font-display font-bold text-white">{currentChallengeTexts.completedTitle}</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {currentChallengeTexts.completedDesc}
              </p>
            </div>
            <div className="p-3.5 bg-slate-950/60 rounded-xl border border-indigo-500/10 font-mono text-xs text-slate-300 flex justify-between items-center">
              <span>{currentChallengeTexts.scoreLabel}:</span>
              <span className="font-bold text-indigo-400">{score} / {challengeQuestions.length} ({Math.round(score / challengeQuestions.length * 100)}%)</span>
            </div>
            <button
              onClick={handleResetChallenge}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{currentChallengeTexts.resetBtn}</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter and Search Bar row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-2">
        {/* Search */}
        <div className="md:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? "ابحث بالكلمات المفتاحية..." : "Search facts by keywords..."}
            className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-xl py-2.5 pl-9 pr-4 focus:border-cyan-500 focus:outline-none"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="md:col-span-6 flex flex-wrap gap-1.5 justify-start md:justify-end">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl border text-[10.5px] font-mono font-semibold cursor-pointer transition-all ${
                  isSelected
                    ? "bg-indigo-950/40 border-indigo-500 text-white"
                    : "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"
                }`}
              >
                {cat === "All" ? (isAr ? "الكل" : "All Fields") : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Facts Listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {filteredFacts.length === 0 ? (
          <div className="col-span-full cosmic-panel p-12 text-center rounded-2xl border border-slate-850 flex flex-col items-center justify-center space-y-3">
            <Compass className="w-10 h-10 text-slate-600 animate-pulse" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-400">{isAr ? "لم نجد أي حقائق تطابق بحثك" : "No Match Found"}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                {isAr ? "حاول البحث عن كلمات أخرى مثل 'الوقت'، 'كم'، 'شمس'، أو تغيير الفئة المحددة." : "Try expanding your keywords parameters or clear active category pills."}
              </p>
            </div>
          </div>
        ) : (
          filteredFacts.map((item) => {
            const factText = isAr ? item.factAr : item.fact;
            return (
              <div
                key={item.id}
                className="cosmic-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-cyan-400">
                    <span className="bg-slate-950 border border-slate-850 px-2 py-0.5 rounded font-bold uppercase text-[9px]">
                      {item.category}
                    </span>
                    <button
                      onClick={() => handleCopy(item.id, `🔭 Space Fact: ${isAr ? item.titleAr : item.title}\n\n"${factText}"\n\nShared via HAGAR PHYSICS SPACE.`)}
                      className="p-1 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 rounded transition-all cursor-pointer"
                      title="Copy Fact"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <h4 className="text-xs font-bold text-white font-sans leading-snug">
                      {isAr ? item.titleAr : item.title}
                    </h4>
                    <p className="text-[11.5px] text-slate-300 leading-relaxed font-sans">
                      {factText}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-850 pt-2.5 mt-4 text-[10px] font-mono text-slate-500 text-left">
                  <span>{isAr ? "المرجع العلمي:" : "Reference:"} <strong>{item.source}</strong></span>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="p-4 bg-indigo-950/15 rounded-xl border border-indigo-500/10 flex gap-2 text-[10.5px] text-indigo-300 leading-relaxed text-left items-start">
        <Globe className="w-4 h-4 shrink-0 text-indigo-400" />
        <p>
          <strong>{isAr ? "مشاركة المعرفة:" : "Creator Amplification:"}</strong>{" "}
          {isAr
            ? "انقر على أيقونة النسخ المجاورة لأي حقيقة علمية لنسخها فورياً واستخدامها كمادة افتتاحية شيقة في فيديوهاتك أو منشوراتك القادمة."
            : "Use the copy button next to any fact to immediately replicate full-credit scientific hooks to insert into your video outlines."}
        </p>
      </div>
    </div>
  );
}
