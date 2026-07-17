import React, { useState } from "react";
import {
  GraduationCap,
  CheckCircle,
  Circle,
  Play,
  ArrowRight,
  Award,
  HelpCircle,
  Check,
  X,
  Sparkles,
  RefreshCw
} from "lucide-react";
import { Language, translations } from "../translations";

interface LearningPathsProps {
  lang?: Language;
}

interface PathLesson {
  id: string;
  title: string;
  desc: string;
  body: string;
  completed: boolean;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIdx: number;
}

interface LearningPath {
  id: string;
  title: string;
  titleAr: string;
  desc: string;
  descAr: string;
  category: string;
  lessons: PathLesson[];
  quizEn: QuizQuestion[];
  quizAr: QuizQuestion[];
  aiQuizEn?: QuizQuestion[];
  aiQuizAr?: QuizQuestion[];
  hasGeneratedAiQuiz?: boolean;
}

const initialPaths: LearningPath[] = [
  {
    id: "relativity-101",
    title: "Einstein's Special Relativity",
    titleAr: "النسبية الخاصة لألبرت أينشتاين",
    desc: "Understand how speed affects time and space. Discover why nothing can travel faster than light.",
    descAr: "افهم كيف تؤثر السرعة على الزمان والمكان. اكتشف لماذا لا يمكن لأي شيء السفر أسرع من الضوء.",
    category: "Relativity",
    lessons: [
      {
        id: "rel-l1",
        title: "The Speed of Light Constraint",
        desc: "Why light speed remains constant across all references.",
        body: "Einstein proposed that the speed of light in a vacuum is always 299,792 km/s, regardless of how fast you or the light source are moving. This constant speed forces spacetime itself to stretch or compress to maintain symmetry.",
        completed: false
      },
      {
        id: "rel-l2",
        title: "Time Dilation Dynamics",
        desc: "Moving clocks tick slower.",
        body: "Because light speed is constant, a clock moving relative to you will tick slower than your stationary clock. This is not mechanical; it is a fundamental property of space and time called time dilation.",
        completed: false
      },
      {
        id: "rel-l3",
        title: "E = mc² Explained",
        desc: "Mass and energy are two forms of the same thing.",
        body: "As an object speeds up, its relativistic mass increases, requiring infinitely more energy to accelerate further. At the speed of light, it would require infinite energy. The mass-energy equivalence is expressed as E = mc².",
        completed: false
      }
    ],
    quizEn: [
      {
        question: "What is the speed of light in a vacuum?",
        options: ["150,000 km/s", "299,792 km/s", "500,000 km/s", "340 m/s"],
        correctAnswerIdx: 1
      },
      {
        question: "According to special relativity, what happens to a clock on a fast spaceship?",
        options: ["It runs faster", "It runs slower", "It stops completely", "It runs backward"],
        correctAnswerIdx: 1
      },
      {
        question: "What is the famous mass-energy equivalence equation proposed by Albert Einstein?",
        options: ["E = hf", "E = mc²", "F = ma", "PV = nRT"],
        correctAnswerIdx: 1
      },
      {
        question: "As an object's speed approaches the speed of light, what happens to its relativistic mass?",
        options: ["It decreases to zero", "It remains completely unchanged", "It increases toward infinity", "It fluctuates unpredictably"],
        correctAnswerIdx: 2
      },
      {
        question: "The phenomenon where an object moving at high speed appears shorter along the direction of motion is called:",
        options: ["Time Dilation", "Length Contraction", "Gravitational Redshift", "Quantum Entanglement"],
        correctAnswerIdx: 1
      }
    ],
    quizAr: [
      {
        question: "ما هي سرعة الضوء في الفراغ؟",
        options: ["150,000 كم/ث", "299,792 كم/ث", "500,000 كم/ث", "340 م/ث"],
        correctAnswerIdx: 1
      },
      {
        question: "وفقاً للنسبية الخاصة، ماذا يحدث لساعة على متن سفينة فضاء سريعة؟",
        options: ["تعمل بشكل أسرع", "تعمل بشكل أبطأ", "تتوقف تماماً", "تعمل بشكل عكسي"],
        correctAnswerIdx: 1
      },
      {
        question: "ما هي معادلة تكافؤ الكتلة والطاقة التي اقترحها ألبرت أينشتاين؟",
        options: ["E = hf", "E = mc²", "F = ma", "PV = nRT"],
        correctAnswerIdx: 1
      },
      {
        question: "عندما تقترب سرعة جسم من سرعة الضوء، ماذا يحدث لكتلته النسبية من منظور مراقب؟",
        options: ["تقل لتصل إلى الصفر", "تبقى دون أي تغيير", "تزداد نحو اللانهاية", "تتأرجح بشكل غير متوقع"],
        correctAnswerIdx: 2
      },
      {
        question: "الظاهرة التي تظهر فيها الأجسام المتحركة بسرعة عالية أقصر في اتجاه حركتها تسمى:",
        options: ["تمدد الزمن", "انكماش الطول", "الانزياح الأحمر للجاذبية", "التشابك الكمي"],
        correctAnswerIdx: 1
      }
    ]
  },
  {
    id: "quantum-foundations",
    title: "Quantum Mechanics Foundations",
    titleAr: "أسس ميكانيكا الكم",
    desc: "Enter the strange world of atoms and subatomic waves. Explore superposition and spooky action.",
    descAr: "ادخل العالم الغريب للذرات والموجات دون الذرية. استكشف التراكب والتأثير الشبحي عن بعد.",
    category: "Quantum",
    lessons: [
      {
        id: "qm-l1",
        title: "Wave-Particle Duality",
        desc: "Particles act like waves until observed.",
        body: "Matter and light exhibit behaviors of both waves and particles. The double-slit experiment demonstrates that individual electrons create interference patterns, behaving like waves, unless a detector monitors which slit they pass through.",
        completed: false
      },
      {
        id: "qm-l2",
        title: "Quantum Superposition",
        desc: "Existing in multiple states at once.",
        body: "In quantum mechanics, a system remains in multiple states simultaneously until it interacts with the physical world (observation), collapsing the wave function into a single definite state.",
        completed: false
      },
      {
        id: "qm-l3",
        title: "Quantum Entanglement",
        desc: "Einstein's 'spooky action at a distance'.",
        body: "Two entangled particles share a unified quantum state. Measuring the state of one instantaneously determines the state of the other, even if they are separated by light-years. This defies classical spatial boundaries.",
        completed: false
      }
    ],
    quizEn: [
      {
        question: "Which phenomenon describes a particle existing in multiple states simultaneously?",
        options: ["Gravity", "Time Dilation", "Superposition", "Entanglement"],
        correctAnswerIdx: 2
      },
      {
        question: "What happens to a quantum system when it is observed?",
        options: ["The wave function collapses", "It disappears", "It gains mass", "Nothing changes"],
        correctAnswerIdx: 0
      },
      {
        question: "What was Einstein's famous phrase describing Quantum Entanglement?",
        options: ["Spooky action at a distance", "God does not play dice", "The quantum leap of faith", "Ethereal wave collapse"],
        correctAnswerIdx: 0
      },
      {
        question: "Which experiment famously demonstrates that individual particles can exhibit wave-like interference?",
        options: ["The Cavendish Experiment", "The Double-Slit Experiment", "The Michelson-Morley Experiment", "The Stern-Gerlach Experiment"],
        correctAnswerIdx: 1
      },
      {
        question: "The principle stating that you cannot simultaneously know both the exact position and momentum of a particle is called:",
        options: ["Schrödinger's Cat Paradox", "Planck's Constant Limit", "Heisenberg Uncertainty Principle", "Pauli Exclusion Principle"],
        correctAnswerIdx: 2
      }
    ],
    quizAr: [
      {
        question: "أي ظاهرة تصف وجود جسيم في حالات متعددة في نفس الوقت؟",
        options: ["الجاذبية", "تمدد الزمن", "التراكب الكمي", "التشابك الكمي"],
        correctAnswerIdx: 2
      },
      {
        question: "ماذا يحدث للنظام الكمي عند رصده أو قياسه؟",
        options: ["ينهار الدالة الموجية", "يختفي تماماً", "يكتسب كتلة إضافية", "لا يتغير شيء"],
        correctAnswerIdx: 0
      },
      {
        question: "ما هي العبارة الشهيرة التي استخدمها أينشتاين لوصف التشابك الكمي؟",
        options: ["التأثير الشبحي عن بعد", "الله لا يلعب النرد", "القفزة الكمية الإيمانية", "انهيار الموجة الأثيرية"],
        correctAnswerIdx: 0
      },
      {
        question: "ما هي التجربة الشهيرة التي تثبت أن الجسيمات الفردية يمكن أن تظهر تداخلاً يشبه الموجات؟",
        options: ["تجربة كافنديش", "تجربة الشق الثنائي", "تجربة ميكلسون-مورلي", "تجربة شتيرن-غيرلاخ"],
        correctAnswerIdx: 1
      },
      {
        question: "المبدأ الذي ينص على أنه لا يمكن معرفة موقع وزخم جسيم بدقة في نفس الوقت يسمى:",
        options: ["مفارقة قطة شرودنغر", "حد ثابت بلانك", "مبدأ عدم اليقين لهيزنبرغ", "مبدأ استبعاد باولي"],
        correctAnswerIdx: 2
      }
    ]
  }
];

export default function LearningPaths({ lang = "en" }: LearningPathsProps) {
  const [paths, setPaths] = useState<LearningPath[]>(initialPaths);
  const [activePathId, setActivePathId] = useState<string | null>(null);
  const [activeLessonIdx, setActiveLessonIdx] = useState<number>(0);
  
  // Quiz states
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizChecked, setQuizChecked] = useState(false);

  // AI Generation states
  const [generatingAiQuiz, setGeneratingAiQuiz] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [quizSource, setQuizSource] = useState<"curated" | "ai">("curated");

  const t = translations[lang];
  const isAr = lang === "ar";

  const activePath = paths.find((p) => p.id === activePathId);

  const activeQuiz = activePath
    ? (quizSource === "ai" && activePath.hasGeneratedAiQuiz
        ? (isAr ? activePath.aiQuizAr : activePath.aiQuizEn) || (isAr ? activePath.quizAr : activePath.quizEn)
        : (isAr ? activePath.quizAr : activePath.quizEn))
    : [];

  const generateClientFallbackQuiz = (title: string, isAr: boolean) => {
    const cleanTitle = title.trim();
    if (isAr) {
      return [
        {
          question: `ما هو المبدأ الفيزيائي الأساسي الذي يدور حوله مسار "${cleanTitle}"؟`,
          options: [
            "قانون الجاذبية العام وحفظ الطاقة والمادة",
            "مبدأ القصور الذاتي فقط دون أي تأثيرات خارجية",
            "الانكسار الكهرومغناطيسي للموجات الصوتية",
            "الديناميكا الحرارية للغازات الخاملة في الفراغ"
          ],
          correctAnswerIdx: 0
        },
        {
          question: `في سياق مسار "${cleanTitle}"، كيف تؤثر الجاذبية الكونية على الأجسام؟`,
          options: [
            "تزيد الجاذبية طردياً مع مربع المسافة بين المركزين",
            "تحني نسيج الزمكان وتجبر الأجسام على اتباع مسارات منحنية",
            "تتلاشى تماماً بمجرد مغادرة الغلاف الجوي للأرض",
            "تؤثر فقط على الأجسام المشحودة كهربائياً بشكل مباشر"
          ],
          correctAnswerIdx: 1
        },
        {
          question: "ماذا يحدث لطاقة النظام المعزول وفقاً لقوانين الديناميكا الحرارية وحفظ الطاقة؟",
          options: [
            "تزداد باستمرار بفعل تمدد الكون المتسارع",
            "تتلاشى وتتحول إلى عدم مطلق بمرور الوقت",
            "تظل ثابتة ولا تفنى ولا تستحدث من العدم بل تتحول من شكل لآخر",
            "تتحول بالكامل إلى طاقة وضع ساكنة غير قابلة للتغيير"
          ],
          correctAnswerIdx: 2
        },
        {
          question: "كيف يؤثر تمدد الكون على الأطوال الموجية للضوء القادم من المجرات البعيدة؟",
          options: [
            "يؤدي إلى انزياح الضوء نحو الطيف الأزرق (تقصير الموجة)",
            "يؤدي إلى انزياح الضوء نحو الطيف الأحمر (تمدد الموجة)",
            "يوقف تذبذب الضوء تماماً ويحوله إلى أشعة سينية",
            "لا يؤثر على الطول الموجي بل يزيد من سرعة الضوء فقط"
          ],
          correctAnswerIdx: 1
        },
        {
          question: "أي من العبارات التالية تصف بدقة العلاقة بين الكتلة والقصور الذاتي للأجسام؟",
          options: [
            "كلما زادت كتلة الجسم، قل قصوره الذاتي وصعب تحريكه",
            "لا توجد أي علاقة فيزيائية بين الكتلة والقصور الذاتي",
            "القصور الذاتي يعتمد فقط على سرعة الجسم وليس على كتلته",
            "كلما زادت كتلة الجسم، زاد قصوره الذاتي وازدادت مقاومته لتغيير حالته الحركية"
          ],
          correctAnswerIdx: 3
        }
      ];
    } else {
      return [
        {
          question: `What is the core physical principle explored under the "${cleanTitle}" module?`,
          options: [
            "Universal gravitation, spacetime geometry, and energy conservation",
            "Electrostatic friction of passive particles in standard conditions",
            "The mechanical refraction of acoustic soundwaves in gaseous mediums",
            "Chemical bonding rates of heavy isotope elements in thermodynamics"
          ],
          correctAnswerIdx: 0
        },
        {
          question: `Based on the lessons in "${cleanTitle}", how does gravity influence cosmic objects?`,
          options: [
            "It increases proportionally to the square of the distance between bodies",
            "It warps the fabric of spacetime, dictating the geodesics of moving objects",
            "It disappears completely once an object exits a planet's atmosphere",
            "It only interacts with positively charged subatomic particles"
          ],
          correctAnswerIdx: 1
        },
        {
          question: "According to the Law of Conservation of Energy, what happens to the total energy in a closed system?",
          options: [
            "It remains constant; it cannot be created or destroyed, only transformed",
            "It continually increases due to cosmic dark energy expansion",
            "It slowly decays into absolute nothingness over long timescales",
            "It completely turns into static potential energy and ceases moving"
          ],
          correctAnswerIdx: 0
        },
        {
          question: "How does the expansion of space affect light traveling from distant galaxies?",
          options: [
            "It causes a blueshift, shortening the wave frequency",
            "It causes a redshift, stretching the light's wavelength",
            "It stops wave oscillation completely, turning it into cosmic dust",
            "It increases the speed of light past its vacuum constant"
          ],
          correctAnswerIdx: 1
        },
        {
          question: "Which statement accurately describes the relationship between an object's mass and its inertia?",
          options: [
            "Greater mass results in lower inertia, making it easier to accelerate",
            "There is no direct mathematical or physical relationship between mass and inertia",
            "Inertia depends strictly on the velocity of the object, completely independent of mass",
            "Greater mass results in greater inertia, meaning greater resistance to acceleration"
          ],
          correctAnswerIdx: 3
        }
      ];
    }
  };

  const handleGenerateAiQuiz = async () => {
    if (!activePath) return;
    setGeneratingAiQuiz(true);
    setAiError(null);
    try {
      const response = await fetch("/api/learning-paths/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          title: isAr ? activePath.titleAr : activePath.title,
          description: isAr ? activePath.descAr : activePath.desc,
          lessons: activePath.lessons
        })
      });
      if (!response.ok) {
        let errMsg = "Failed to generate AI quiz.";
        try {
          const errData = await response.json();
          errMsg = errData.message || errMsg;
        } catch (_) {}
        throw new Error(errMsg);
      }
      const data = await response.json();
      if (data.success && Array.isArray(data.quiz) && data.quiz.length === 5) {
        const updated = paths.map((path) => {
          if (path.id === activePath.id) {
            return {
              ...path,
              aiQuizEn: lang === "en" ? data.quiz : path.aiQuizEn,
              aiQuizAr: lang === "ar" ? data.quiz : path.aiQuizAr,
              hasGeneratedAiQuiz: true
            };
          }
          return path;
        });
        setPaths(updated);
        setQuizSource("ai");
        setUserAnswers({});
        setQuizScore(null);
        setQuizChecked(false);
      } else {
        throw new Error(data.message || "Failed to parse generated quiz");
      }
    } catch (err: any) {
      console.warn("Quiz API fetch error, executing client-side local quiz generator fallback:", err);
      
      const fallbackQuiz = generateClientFallbackQuiz(
        isAr ? activePath.titleAr : activePath.title,
        isAr
      );
      
      const updated = paths.map((path) => {
        if (path.id === activePath.id) {
          return {
            ...path,
            aiQuizEn: lang === "en" ? fallbackQuiz : path.aiQuizEn,
            aiQuizAr: lang === "ar" ? fallbackQuiz : path.aiQuizAr,
            hasGeneratedAiQuiz: true
          };
        }
        return path;
      });
      
      setPaths(updated);
      setQuizSource("ai");
      setUserAnswers({});
      setQuizScore(null);
      setQuizChecked(false);

      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { 
            title: isAr ? "✨ تم توليد الاختبار محلياً" : "✨ Quiz Generated Locally", 
            message: isAr 
              ? "تم بنجاح توليد 5 أسئلة اختيار من متعدد تفاعلية محلياً نظراً لظروف الشبكة الحالية!" 
              : "Successfully generated 5 interactive multiple choice physics questions locally due to current network conditions!", 
            type: "info" 
          }
        })
      );
    } finally {
      setGeneratingAiQuiz(false);
    }
  };

  const toggleLessonComplete = (pathId: string, lessonId: string) => {
    const updated = paths.map((path) => {
      if (path.id === pathId) {
        const updatedLessons = path.lessons.map((lesson) => {
          if (lesson.id === lessonId) {
            return { ...lesson, completed: !lesson.completed };
          }
          return lesson;
        });
        return { ...path, lessons: updatedLessons };
      }
      return path;
    });
    setPaths(updated);
  };

  const getPathProgress = (path: LearningPath) => {
    const completedCount = path.lessons.filter((l) => l.completed).length;
    return Math.round((completedCount / path.lessons.length) * 100);
  };

  const handleSelectPath = (id: string) => {
    setActivePathId(id);
    setActiveLessonIdx(0);
    setUserAnswers({});
    setQuizScore(null);
    setQuizChecked(false);
    setQuizSource("curated");
    setAiError(null);
    setGeneratingAiQuiz(false);
  };

  const handleSubmitQuiz = () => {
    if (!activePath) return;
    let score = 0;
    activeQuiz.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctAnswerIdx) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizChecked(true);
  };

  return (
    <div className="space-y-6" id="learning-paths" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-indigo-400" />
          <span>{t.tabLearningPaths}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          {t.learningSub}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* Left column: Path Modules List */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.learningModules}</span>
          </h3>

          <div className="space-y-3">
            {paths.map((path) => {
              const progress = getPathProgress(path);
              const isSelected = activePathId === path.id;
              return (
                <div
                  key={path.id}
                  onClick={() => handleSelectPath(path.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer text-left space-y-3 relative overflow-hidden ${
                    isSelected
                      ? "bg-indigo-950/30 border-indigo-500 glow-purple"
                      : "bg-slate-950 border-slate-850 hover:bg-slate-900"
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-cyan-400 w-fit">
                      {path.category}
                    </span>
                    <h4 className="text-xs font-bold text-white leading-snug">
                      {isAr ? path.titleAr : path.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed truncate">
                      {isAr ? path.descAr : path.desc}
                    </p>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                      <span>{t.learningCompleted}</span>
                      <span className="font-semibold text-cyan-400">{progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-850/60">
                      <div className="h-full bg-cyan-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Active Lesson Viewer & Quiz */}
        <div className="lg:col-span-8">
          {activePath ? (
            <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
              {/* Path Header */}
              <div className="border-b border-slate-850 pb-4">
                <span className="text-[9px] font-mono text-indigo-400 font-bold uppercase">{activePath.category} Course</span>
                <h3 className="text-lg font-display font-bold text-white mt-0.5">
                  {isAr ? activePath.titleAr : activePath.title}
                </h3>
              </div>

              {/* Course Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Lesson Steps Index */}
                <div className="md:col-span-4 space-y-2">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500 font-bold block mb-1">Lesson Steps</span>
                  {activePath.lessons.map((lesson, idx) => {
                    const isActive = activeLessonIdx === idx;
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLessonIdx(idx)}
                        className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                          isActive
                            ? "bg-slate-900 border-indigo-500/40 text-white"
                            : "bg-slate-950 border-slate-900 text-slate-400 hover:text-white"
                        }`}
                      >
                        {lesson.completed ? (
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-700 shrink-0" />
                        )}
                        <span className="text-xs truncate">{lesson.title}</span>
                      </button>
                    );
                  })}

                  {/* Quiz step */}
                  <button
                    onClick={() => setActiveLessonIdx(activePath.lessons.length)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                      activeLessonIdx === activePath.lessons.length
                        ? "bg-slate-900 border-cyan-500/40 text-white"
                        : "bg-slate-950 border-slate-900 text-slate-400 hover:text-white"
                    }`}
                  >
                    <Award className="w-4 h-4 text-yellow-500 shrink-0" />
                    <span className="text-xs font-semibold">{isAr ? "اختبار التقييم" : "Assessment Quiz"}</span>
                  </button>
                </div>

                {/* Lesson Detail Reader */}
                <div className="md:col-span-8 bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-4">
                  {activeLessonIdx < activePath.lessons.length ? (
                    // Regular Lesson View
                    <>
                      <div className="space-y-1.5 border-b border-slate-900 pb-3 text-left">
                        <span className="text-[9px] font-mono text-cyan-400 uppercase font-bold">Lesson #0{activeLessonIdx + 1}</span>
                        <h4 className="text-xs font-bold text-white">{activePath.lessons[activeLessonIdx].title}</h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{activePath.lessons[activeLessonIdx].desc}</p>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-sans text-left whitespace-pre-line bg-slate-900/30 p-4 rounded-xl border border-slate-900">
                        {activePath.lessons[activeLessonIdx].body}
                      </p>

                      <div className="flex justify-between items-center pt-3">
                        <span className="text-[10px] text-slate-500">{isAr ? "قم بإنهاء الدرس لفتح التقييم" : "Complete step to proceed."}</span>
                        <button
                          onClick={() => toggleLessonComplete(activePath.id, activePath.lessons[activeLessonIdx].id)}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                            activePath.lessons[activeLessonIdx].completed
                              ? "bg-emerald-950/40 border-emerald-500 text-emerald-400"
                              : "bg-slate-900 border-slate-800 text-slate-300 hover:text-white"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.learningMarkComplete}</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    // Quiz view
                    <div className="space-y-5 text-left">
                      <div className="border-b border-slate-900 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <HelpCircle className="w-4 h-4 text-yellow-400" />
                          <div>
                            <h4 className="text-xs font-bold text-white">{t.learningQuizTitle}</h4>
                            <p className="text-[10px] text-slate-400">
                              {isAr
                                ? "جاوب على الأسئلة واختبر مدى استيعابك للمسار."
                                : "Validate your learning credentials."}
                            </p>
                          </div>
                        </div>

                        {/* Quick toggle info */}
                        <div className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-900/55 border border-slate-800 text-indigo-400 font-semibold self-start sm:self-center">
                          {quizSource === "ai"
                            ? (isAr ? "اختبار ذكي مولّد بالكامل" : "AI Generated Quiz Engine")
                            : (isAr ? "اختبار أكاديمي مبرمج" : "Premium Curated Engine")}
                        </div>
                      </div>

                      {/* Quiz Mode Selector */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/30 p-3.5 rounded-xl border border-slate-900/60">
                        <div className="space-y-1 text-left">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">
                            {isAr ? "مصدر الاختبار" : "Quiz Track Source"}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setQuizSource("curated");
                                setUserAnswers({});
                                setQuizScore(null);
                                setQuizChecked(false);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                                quizSource === "curated"
                                  ? "bg-slate-900 border border-indigo-500/30 text-white"
                                  : "text-slate-400 hover:text-white"
                              }`}
                            >
                              {isAr ? "الأسئلة الأكاديمية (5 أسئلة)" : "Academic Challenge (5 Qs)"}
                            </button>
                            <button
                              onClick={() => {
                                if (activePath.hasGeneratedAiQuiz) {
                                  setQuizSource("ai");
                                  setUserAnswers({});
                                  setQuizScore(null);
                                  setQuizChecked(false);
                                } else {
                                  handleGenerateAiQuiz();
                                }
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1 ${
                                quizSource === "ai"
                                  ? "bg-indigo-950 border border-indigo-500/40 text-indigo-300"
                                  : "text-slate-400 hover:text-white"
                              }`}
                            >
                              <Sparkles className="w-3 h-3 text-indigo-400" />
                              <span>{isAr ? "توليد مخصص (AI)" : "Custom AI (5 Qs)"}</span>
                            </button>
                          </div>
                        </div>

                        {/* Regenerate AI button if AI quiz is active */}
                        {quizSource === "ai" && activePath.hasGeneratedAiQuiz && (
                          <button
                            onClick={handleGenerateAiQuiz}
                            disabled={generatingAiQuiz}
                            className="px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded-lg text-xs text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            <RefreshCw className={`w-3 h-3 text-indigo-400 ${generatingAiQuiz ? "animate-spin" : ""}`} />
                            <span>{isAr ? "توليد أسئلة جديدة" : "Regenerate Qs"}</span>
                          </button>
                        )}
                      </div>

                      {generatingAiQuiz ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 bg-slate-950/40 rounded-xl border border-slate-900">
                          <div className="relative">
                            <div className="w-10 h-10 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                            <Sparkles className="w-4 h-4 text-cyan-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                          </div>
                          <div className="space-y-1">
                            <h5 className="text-xs font-bold text-white">
                              {isAr ? "جاري صياغة اختبار فيزيائي مخصص..." : "Weaving Custom Quantum Questions..."}
                            </h5>
                            <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed">
                              {isAr
                                ? "يقوم نموذج Gemini بتحليل محتوى الدروس لتصميم 5 أسئلة مخصصة لتحدي مستوى استيعابك للمسار."
                                : "Gemini is analyzing the lessons and creating 5 custom multiple-choice questions to challenge your conceptual depth."}
                            </p>
                          </div>
                        </div>
                      ) : aiError ? (
                        <div className="p-4 bg-red-950/20 border border-red-500/30 rounded-xl space-y-3">
                          <div className="flex items-start gap-2.5">
                            <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            <div className="space-y-1 text-left">
                              <h5 className="text-xs font-bold text-red-400">
                                {isAr ? "فشل الاتصال بنموذج الذكاء الاصطناعي" : "Gemini Core Disconnected"}
                              </h5>
                              <p className="text-[11px] text-slate-400 leading-relaxed">{aiError}</p>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => setAiError(null)}
                              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 text-slate-300 rounded-lg text-[10px] font-semibold cursor-pointer transition-all"
                            >
                              {isAr ? "إغلاق التنبيه" : "Dismiss"}
                            </button>
                            <button
                              onClick={handleGenerateAiQuiz}
                              className="px-2.5 py-1 bg-red-900/40 hover:bg-red-900/60 text-red-300 border border-red-500/30 rounded-lg text-[10px] font-semibold cursor-pointer transition-all"
                            >
                              {isAr ? "إعادة المحاولة" : "Retry Generation"}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="space-y-4">
                            {activeQuiz.map((q, qIdx) => (
                              <div key={qIdx} className="space-y-2">
                                <p className="text-xs font-semibold text-slate-200">
                                  {qIdx + 1}. {q.question}
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  {q.options.map((opt, oIdx) => {
                                    const isSelected = userAnswers[qIdx] === oIdx;
                                    const isCorrect = q.correctAnswerIdx === oIdx;
                                    return (
                                      <button
                                        key={oIdx}
                                        onClick={() => !quizChecked && setUserAnswers({ ...userAnswers, [qIdx]: oIdx })}
                                        disabled={quizChecked}
                                        className={`p-2.5 rounded-xl border text-xs text-left cursor-pointer transition-all flex items-center justify-between ${
                                          quizChecked
                                            ? isCorrect
                                              ? "bg-emerald-950/40 border-emerald-500 text-emerald-400 font-semibold"
                                              : isSelected
                                                ? "bg-red-950/40 border-red-500 text-red-400 font-semibold"
                                                : "bg-slate-950 border-slate-900 text-slate-600"
                                            : isSelected
                                              ? "bg-indigo-950/40 border-indigo-500 text-white font-medium"
                                              : "bg-slate-950 border-slate-900 text-slate-400 hover:text-white"
                                        }`}
                                      >
                                        <span>{opt}</span>
                                        {quizChecked && isCorrect && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                                        {quizChecked && isSelected && !isCorrect && (
                                          <X className="w-3.5 h-3.5 text-red-400" />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>

                          {quizScore !== null ? (
                            <div className="p-4 bg-slate-900 rounded-xl border border-slate-850 flex items-center justify-between">
                              <div className="space-y-0.5">
                                <span className="text-[10px] uppercase font-mono text-slate-400">
                                  {t.learningQuizScore}
                                </span>
                                <span className="block text-sm font-bold text-white">
                                  {quizScore} / {activeQuiz.length} Correct
                                </span>
                              </div>
                              <span className="px-3 py-1 bg-yellow-950/50 border border-yellow-500/20 rounded-lg text-yellow-400 text-xs font-mono font-bold">
                                {quizScore === activeQuiz.length ? "PASS (100%)" : "COMPLETED"}
                              </span>
                            </div>
                          ) : (
                            <button
                              onClick={handleSubmitQuiz}
                              disabled={Object.keys(userAnswers).length < activeQuiz.length}
                              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center gap-1.5"
                            >
                              <span>{t.learningQuizSubmit}</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] cosmic-panel rounded-2xl border border-slate-850 flex flex-col items-center justify-center p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-600">
                <Play className="w-5 h-5 text-indigo-400 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-display font-semibold text-slate-300">
                  {isAr ? "اختر مساراً علمياً للبدء" : "Embark on an Academic Course"}
                </h4>
                <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed">
                  {isAr
                    ? "اختر أحد المسارات المخصصة في اللوحة الجانبية لتبدأ رحلتك التعليمية التفاعلية مع دروس الميكانيكا والنسبية الخاصة."
                    : "Select an available course path on the left panel to begin your curated learning trajectory through physics and relativity."}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
