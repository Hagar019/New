import React, { useState, useEffect, useRef } from "react";
import { Calculator, HelpCircle, CornerDownRight, RefreshCw, Zap, Sparkles, Clock } from "lucide-react";
import { CalculatorType, EquationVariable, incrementPhysicsStreak } from "../types";
import { Language, translations } from "../translations";
import { showToast } from "./ToastNotification";
import { triggerHaptic, hapticPresets } from "../lib/haptic";

interface PhysicsCalculatorProps {
  lang?: Language;
  onNavigate?: (tabId: string) => void;
}

const getTranslatedVariableName = (symbol: string, lang: Language): string => {
  if (lang === "ar") {
    switch (symbol) {
      case "v": return "السرعة (v)";
      case "d": return "المسافة (d)";
      case "t": return "الزمن (t)";
      case "u": return "السرعة الابتدائية (u)";
      case "a": return "التسارع (a)";
      case "F": return "قوة الجاذبية (F)";
      case "m1": return "كتلة الجسم الأول (m1)";
      case "m2": return "كتلة الجسم الثاني (m2)";
      case "r": return "المسافة الفاصلة (r)";
      case "ke": return "الطاقة الحركية (KE)";
      case "pe": return "طاقة الوضع (PE)";
      case "m": return "الكتلة (m)";
      case "g": return "عجلة الجاذبية (g)";
      case "h": return "الارتفاع (h)";
      case "E": return "الطاقة (E)";
      case "c": return "سرعة الضوء (c)";
      case "lambda": return "الطول الموجي (λ)";
      case "f": return "التردد (f)";
      default: return symbol;
    }
  } else {
    switch (symbol) {
      case "v": return "Velocity (v)";
      case "d": return "Distance (d)";
      case "t": return "Time (t)";
      case "u": return "Initial Velocity (u)";
      case "a": return "Acceleration (a)";
      case "F": return "Gravitational Force (F)";
      case "m1": return "Mass of Object 1 (m1)";
      case "m2": return "Mass of Object 2 (m2)";
      case "r": return "Distance apart (r)";
      case "ke": return "Kinetic Energy (KE)";
      case "pe": return "Potential Energy (PE)";
      case "m": return "Mass (m)";
      case "g": return "Gravity (g)";
      case "h": return "Height (h)";
      case "E": return "Energy (E)";
      case "c": return "Speed of Light (c)";
      case "lambda": return "Wavelength (λ)";
      case "f": return "Frequency (f)";
      default: return symbol;
    }
  }
};

const getTranslatedVariableDesc = (symbol: string, lang: Language): string => {
  if (lang === "ar") {
    switch (symbol) {
      case "v": return "السرعة المتجهة في اتجاه معين";
      case "d": return "إجمالي طول المسار المقطوع";
      case "t": return "مدة الحركة بالثواني";
      case "u": return "سرعة البدء قبل التسارع";
      case "a": return "معدل تغير السرعة بالنسبة للزمن";
      case "F": return "قوة الجذب المتبادلة بين كتلتين";
      case "m1": return "كتلة الجسم الجاذب الأول";
      case "m2": return "كتلة الجسم الجاذب الثاني";
      case "r": return "المسافة الفاصلة بين مركزي الكتلتين";
      case "ke": return "الطاقة الناتجة عن حركة الجسم";
      case "pe": return "الطاقة المخزنة الكامنة بفعل الجاذبية والارتفاع";
      case "m": return "كمية المادة الموجودة في الجسم";
      case "g": return "عجلة الجاذبية المحلية المؤثرة على الجسم";
      case "h": return "الارتفاع الرأسي عن مستوى المرجع";
      case "E": return "الطاقة المكافئة للكتلة عند السكون";
      case "c": return "سرعة الضوء الثابتة في الفراغ";
      case "lambda": return "المسافة بين قمتين متتاليتين للموجة";
      case "f": return "عدد الاهتزازات الكاملة في الثانية";
      default: return "";
    }
  } else {
    switch (symbol) {
      case "v": return "Speed in a given direction";
      case "d": return "Total path length traversed";
      case "t": return "Duration of motion";
      case "u": return "Starting velocity";
      case "a": return "Rate of change of velocity";
      case "F": return "Attractive force between two masses";
      case "m1": return "Mass of first gravitational body";
      case "m2": return "Mass of second gravitational body";
      case "r": return "Separation distance from centers of mass";
      case "ke": return "Energy due to mass in motion";
      case "pe": return "Stored gravitational energy";
      case "m": return "Quantity of matter";
      case "g": return "Acceleration due to local gravity";
      case "h": return "Height above reference plane";
      case "E": return "Rest energy equivalent";
      case "c": return "Speed of light in vacuum";
      case "lambda": return "Distance between wave crests";
      case "f": return "Oscillations per second";
      default: return "";
    }
  }
};

const getTranslatedSystemLabel = (id: string, lang: Language): string => {
  if (lang === "ar") {
    switch (id) {
      case "motion-basic": return "الحركة الأساسية";
      case "motion-accel": return "الحركة المتسارعة";
      case "gravity": return "الجاذبية النيوتونية";
      case "energy-ke": return "الطاقة الحركية";
      case "energy-pe": return "طاقة الوضع الكامنة";
      case "einstein-relativity": return "تكافؤ المادة والطاقة";
      case "wave-speed": return "ميكانيكا الأمواج";
      default: return id;
    }
  } else {
    switch (id) {
      case "motion-basic": return "Basic Motion";
      case "motion-accel": return "Accelerated Motion";
      case "gravity": return "Newtonian Gravity";
      case "energy-ke": return "Kinetic Energy";
      case "energy-pe": return "Potential Energy";
      case "einstein-relativity": return "Mass-Energy equivalence";
      case "wave-speed": return "Wave Mechanics";
      default: return id;
    }
  }
};

const causingEquationsData: Record<
  string,
  {
    equation: string;
    title: { ar: string; en: string };
    concept: { ar: string; en: string };
    causeAndEffect: { ar: string; en: string };
    factors: {
      symbol: string;
      role: { ar: string; en: string };
      desc: { ar: string; en: string };
    }[];
  }
> = {
  "motion-basic": {
    equation: "v = d / t",
    title: {
      ar: "قانون الحركة الأساسية (السرعة والمسافة والزمن)",
      en: "Basic Motion Law (Velocity, Distance & Time)"
    },
    concept: {
      ar: "تصف هذه المعادلة أبسط أشكال الحركة المنتظمة حيث يتحرك الجسم في مسار مستقيم وبمعدل ثابت.",
      en: "This equation describes the simplest form of uniform motion, where an object moves in a straight line at a constant rate."
    },
    causeAndEffect: {
      ar: "المسافة (المسبب الهندسي للتموضع) مقسومة على الزمن (المسبب البعدي للحركة) تؤدي إلى نشوء السرعة المتجهة كاستجابة حركية طبيعية. التغير المباشر في الموضع هو المسبب الأساسي لظهور السرعة.",
      en: "Distance (the geometric cause of positioning) divided by Time (the dimensional progression of motion) generates Velocity as the natural kinetic outcome. Change in position is the fundamental cause of velocity."
    },
    factors: [
      { symbol: "v", role: { ar: "النتيجة الحركية الحتمية", en: "Kinetic Outcome" }, desc: { ar: "السرعة المتجهة الناتجة عن الحركة في وحدة الزمن.", en: "The velocity resulting from the motion per time unit." } },
      { symbol: "d", role: { ar: "المسبب الهندسي للحجم", en: "Geometric Cause" }, desc: { ar: "المسافة المقطوعة أو إجمالي طول المسار.", en: "The distance traveled or total path length." } },
      { symbol: "t", role: { ar: "المسبب الزمني البعدي", en: "Temporal Cause" }, desc: { ar: "الفترة الزمنية المستغرقة لإحداث هذا التغيير.", en: "The time interval taken to cause this displacement." } }
    ]
  },
  "motion-accel": {
    equation: "v = u + a * t",
    title: {
      ar: "قوانين نيوتن للحركة المتسارعة (السرعة النهائية والتسارع)",
      en: "Newtonian Accelerated Motion (Final Velocity & Acceleration)"
    },
    concept: {
      ar: "توضح هذه المعادلة كيف تتغير سرعة جسم بمرور الزمن عند تعرضه لقوة تؤدي إلى تسارع منتظم.",
      en: "This equation demonstrates how an object's velocity changes over time when subjected to a force causing uniform acceleration."
    },
    causeAndEffect: {
      ar: "تأثير القوى الخارجية غير المتزنة هو المسبب الفيزيائي لنشوء التسارع (a). تراكم هذا التسارع عبر الزمن (t) مضافاً إلى السرعة الابتدائية (u) يسبب ارتفاع أو انخفاض السرعة النهائية (v) الحتمية.",
      en: "The application of unbalanced external forces is the physical cause of acceleration (a). The accumulation of this acceleration over time (t) added to the starting velocity (u) causes the final velocity (v) to increase or decrease."
    },
    factors: [
      { symbol: "v", role: { ar: "النتيجة الميكانيكية النهائية", en: "Final Outcome" }, desc: { ar: "السرعة النهائية للجسيم بعد انتهاء فترة تأثير القوة.", en: "The final velocity of the particle after the force interaction." } },
      { symbol: "u", role: { ar: "الحالة الابتدائية والقصور", en: "Initial State" }, desc: { ar: "السرعة الأصلية التي بدأ بها الجسيم قبل تسليط القوة.", en: "The original velocity before the external force was applied." } },
      { symbol: "a", role: { ar: "المسبب الديناميكي (التسارع)", en: "Dynamic Cause (Acceleration)" }, desc: { ar: "معدل التغير في السرعة الناتج عن القوة المسببة.", en: "The rate of velocity change caused by the net force." } },
      { symbol: "t", role: { ar: "عامل التراكم والزمن", en: "Temporal Accumulator" }, desc: { ar: "الفترة الزمنية التي استمر فيها تأثير القوة والتسارع الكوني.", en: "The duration over which acceleration was cosmically applied." } }
    ]
  },
  "gravity": {
    equation: "F = G * (m1 * m2) / r²",
    title: {
      ar: "قانون الجذب العام لنيوتن (الجاذبية الثقالية كأثر مسبب)",
      en: "Newton's Law of Universal Gravitation (Gravity as a Cause)"
    },
    concept: {
      ar: "يفسر هذا القانون كيف تتجاذب الأجسام المادية في الكون بفعل كتلها، وهو ما يفسر حركة الكواكب والمدارات الكونية وسقوط الأجسام.",
      en: "This law explains how material bodies attract each other in the universe due to their mass, explaining planetary orbits and falling objects."
    },
    causeAndEffect: {
      ar: "وجود الكتل المادية (m1, m2) هو المسبب الأساسي لنشوء تشويه في حقل الفضاء المحيط بها. المسافة الفاصلة (r) تلعب دور المانع التربيعي العكسي لشدة الحقل، مما ينتج عنه قوة جذب متبادلة (F) مسببة للمدارات والسقوط الجاذب.",
      en: "The existence of masses (m1, m2) is the fundamental cause of distortion in the surrounding spatial field. The separation distance (r) acts as an inverse-square dampener, resulting in a mutual attractive force (F) that causes orbits."
    },
    factors: [
      { symbol: "F", role: { ar: "القوة الثقالية الناتجة", en: "Resulting Force" }, desc: { ar: "قوة الجذب المتبادلة بالنيوتن التي تسبب تسارع الأجسام نحو بعضها.", en: "The mutual attractive force in Newtons causing bodies to accelerate." } },
      { symbol: "m1, m2", role: { ar: "المسبب المادي (الكتلة الباريونية)", en: "Physical Cause (Mass)" }, desc: { ar: "الكميات المادية المسببة لثني الفضاء وجذب الأجسام الأخرى.", en: "The material quantities causing space distortion and attraction." } },
      { symbol: "r", role: { ar: "عامل التوهين الهندسي والبعد", en: "Geometric Dampener" }, desc: { ar: "المسافة بين مراكز الأجسام؛ كلما زادت قلّت الجاذبية بالتربيع العكسي.", en: "The distance between centers; gravity weakens as its square increases." } },
      { symbol: "G", role: { ar: "الثابت الكوني لشدة الفضاء", en: "Universal Coupling Constant" }, desc: { ar: "ثابت كوني يحدد شدة قوة الجاذبية في نسيج الكون.", en: "A cosmic constant defining the strength of gravity in the spacetime fabric." } }
    ]
  },
  "energy-ke": {
    equation: "KE = 0.5 * m * v²",
    title: {
      ar: "قانون الطاقة الحركية (الحركة المسببة للطاقة والاصطدام)",
      en: "Kinetic Energy Formula (Motion as a Cause of Energy)"
    },
    concept: {
      ar: "تقيس هذه الصيغة كمية العمل المطلوبة لتسريع جسم من السكون إلى سرعة معينة، والطاقة التي يمتلكها بسبب هذه السرعة والزخم.",
      en: "This formula measures the work required to accelerate an object from rest to a specific velocity, and the energy it possesses due to that motion."
    },
    causeAndEffect: {
      ar: "الكتلة المادية (m) والسرعة المتجهة (v) هما المسببان الرئيسيان لتراكم الطاقة الحركية. بما أن السرعة تظهر كعامل تربيعي (v²)، فإن السرعة هي المسبب الأقوى والأشد تأثيراً في إحداث الطاقة والتأثير العنيف عند الاصطدامات الفيزيائية الكبرى.",
      en: "Material mass (m) and velocity (v) are the dual causes of kinetic energy accumulation. Because velocity acts quadratically (v²), it is the far more potent cause of energetic potential and collision force."
    },
    factors: [
      { symbol: "KE", role: { ar: "السعة الطاقية الناتجة عن الزخم", en: "Resulting Energy Capacity" }, desc: { ar: "إجمالي الطاقة الحركية المختزنة في الجسيم المتحرك بالجول.", en: "The total kinetic energy stored in the moving particle in Joules." } },
      { symbol: "m", role: { ar: "المسبب القصورى (الكتلة المادية)", en: "Inertial Cause (Mass)" }, desc: { ar: "القصور الذاتي للجسيم ومقاومته للتغيير الحركي؛ يسبب زيادة خطية في الطاقة.", en: "The particle's inertia and resistance to change; causes a linear energy scale." } },
      { symbol: "v", role: { ar: "المسبب الديناميكي الفائق (السرعة)", en: "Dynamic Cause (Velocity)" }, desc: { ar: "سرعة الجسم؛ تسبب زيادة أسية/تربيعية فائقة التأثير في الطاقة والزخم الحركي.", en: "The speed of the body; causes a powerful quadratic increase in energy." } }
    ]
  },
  "energy-pe": {
    equation: "PE = m * g * h",
    title: {
      ar: "قانون طاقة الوضع الكامنة (الجاذبية والارتفاع كمسببات طاقة السقوط)",
      en: "Potential Energy Formula (Gravity & Height as Causes)"
    },
    concept: {
      ar: "تقيس هذه الصيغة الطاقة الكامنة المخزنة في الجسم نتيجة موقعه الرأسي المرتفع داخل حقل جاذبية كوكب الأرض أو أي كرم سماوي.",
      en: "This formula measures the latent energy stored in an object due to its elevated vertical position within a specific gravitational field."
    },
    causeAndEffect: {
      ar: "بذل شغل ميكانيكي لرفع كتلة (m) ضد حقل الجاذبية (g) إلى ارتفاع (h) هو المسبب المباشر لاختزان طاقة كامنة (PE). تباعد الجسم عن مركز الكوكب هو المسبب لامتلاك طاقة وضع تتحول لسرعة هائلة فور السقوط الحر.",
      en: "Performing mechanical work to lift a mass (m) against a gravitational field (g) to a height (h) is the direct cause of storing latent energy (PE). Elevation is the cause of gravitational potential."
    },
    factors: [
      { symbol: "PE", role: { ar: "الطاقة الكامنة الحتمية", en: "Stored Potential Outcome" }, desc: { ar: "طاقة الوضع المختزنة والمستعدة للتحرر التام كطاقة حركية عند الإفلات.", en: "The stored potential energy ready to release as kinetic energy upon release." } },
      { symbol: "m", role: { ar: "المستجيب الكتلي", en: "Material Responder" }, desc: { ar: "كتلة الجسم الخاضعة لقوة الجاذبية الثقالية للوسط الكوني.", en: "The mass of the object subjected to the gravitational field." } },
      { symbol: "g", role: { ar: "مسبب حقل التسارع والجاذبية", en: "Field Cause (Local Gravity)" }, desc: { ar: "شدة مجال الجاذبية المحلي المؤثر على المادة.", en: "The strength of the local gravity field acting on matter." } },
      { symbol: "h", role: { ar: "المسبب الهندسي الرأسي (البعد المرتفع)", en: "Vertical Geometric Cause" }, desc: { ar: "الارتفاع عن السطح المرجعي؛ المسبب الخطي لتراكم طاقة الوضع.", en: "The height above reference; the linear cause of potential energy." } }
    ]
  },
  "einstein-relativity": {
    equation: "E = m * c²",
    title: {
      ar: "معادلة أينشتاين لتكافؤ الكتلة والطاقة (المسبب المطلق للمادة والطاقة الكونية)",
      en: "Einstein's Mass-Energy Equivalence (The Ultimate Cause of Material Energy)"
    },
    concept: {
      ar: "أشهر معادلة في تاريخ الفيزياء الحديثة، تثبت أن المادة والكتلة ليستا إلا طاقة مخزنة ومكثفة بشكل فائق وجبار في نسيج الوجود الساكن.",
      en: "The most famous equation in modern physics, proving that matter and mass are simply extremely dense, concentrated energy in the fabric of rest existence."
    },
    causeAndEffect: {
      ar: "الكتلة المادية الساكنة (m) هي المسبب الأول والمنبع الطاقي الفائق، بينما يلعب مربع سرعة الضوء الثابت (c²) دور المسبب التضخيمي الكوني المذهل الذي يحول كتل صغيرة جداً من المادة إلى طاقة كونية جبارة (كما في النجوم والاندماج النووي).",
      en: "Rest mass (m) is the fundamental source of potential energy, while the squared constant speed of light (c²) acts as the cosmic scaling multiplier that converts tiny amounts of mass into massive energy."
    },
    factors: [
      { symbol: "E", role: { ar: "طاقة الوجود الكلية المتحررة", en: "Total Released Energy" }, desc: { ar: "الطاقة الكلية المحتواة داخل الجسيم بالجول عند فنائه الكامل وتحوله لطاقة محضة.", en: "The total inner energy contained in the particle in Joules upon full conversion." } },
      { symbol: "m", role: { ar: "المسبب المادي الساكن", en: "Physical Material Cause" }, desc: { ar: "الكتلة الساكنة للجسيم الخاضع للتحول الكوني التام.", en: "The rest mass of the particle undergoing energy transformation." } },
      { symbol: "c²", role: { ar: "معامل التضخيم الفضائي المطلق", en: "Cosmic Magnification Factor" }, desc: { ar: "سرعة الضوء المربعة؛ المسبب الرياضي والفيزيائي للتحرر الهائل وغير المحدود للطاقة المكتنزة.", en: "Speed of light squared; the mathematical and physical scale of nuclear potential." } }
    ]
  },
  "wave-speed": {
    equation: "v = f * λ",
    title: {
      ar: "قانون سرعة الموجة وميكانيكا الاضطراب (المسببات والدورة الموجية)",
      en: "Wave Speed Law & Disturbance Mechanics (Wave Causations)"
    },
    concept: {
      ar: "تحدد هذه العلاقة كيف ينتقل الاضطراب الموجي (صوت، ضوء، موجة بحر) عبر الأوساط الفيزيائية المختلفة وسبب سرعته وهندسته.",
      en: "This relationship defines how a wave disturbance (sound, light, water wave) propagates through different physical media."
    },
    causeAndEffect: {
      ar: "الاهتزاز الميكانيكي أو الاضطراب الكهرومغناطيسي للمصدر هو المسبب الرئيسي للتردد (f)، وطبيعة الوسط الناقل ومرونته وكثافته هي المسبب لسرعة انتشار الموجة (v)، مما يسبب نشوء طول موجي محدد وثابت (λ).",
      en: "The physical or electromagnetic vibration is the cause of frequency (f), the mechanical properties of the medium cause the wave velocity (v), producing a physical geometric wavelength (λ)."
    },
    factors: [
      { symbol: "v", role: { ar: "سرعة الانتشار الناتجة في الوسط", en: "Resulting Propagation Speed" }, desc: { ar: "السرعة التي تنتقل بها الطاقة والمعلومات عبر الوسط الفيزيائي.", en: "The velocity of energy and information transfer through the physical medium." } },
      { symbol: "f", role: { ar: "المسبب التذبذبي والاهتزازي", en: "Oscillatory Cause (Frequency)" }, desc: { ar: "عدد الذبذبات والقمم المتشكلة في الثانية الواحدة بفعل المصدر المهتز.", en: "The number of cycles or vibrations per second." } },
      { symbol: "λ", role: { ar: "المظهر الهندسي للموجة (الطول)", en: "Wave Geometric Cause" }, desc: { ar: "الطول الموجي الفعلي والبعد الفضائي بين قمتين متتاليتين للموجة.", en: "The physical spatial wavelength stretching in space." } }
    ]
  }
};

interface ScenarioVariable {
  symbol: string;
  value: string;
}

interface CosmicScenario {
  id: string;
  calcType: CalculatorType;
  solvingFor: string;
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  variables: ScenarioVariable[];
}

const COSMIC_SCENARIOS: CosmicScenario[] = [
  // --- Kinematics ---
  {
    id: "scen-freefall-earth",
    calcType: "motion-accel",
    solvingFor: "v",
    title: {
      ar: "سقوط حر لجسم من السكون على الأرض 🌍",
      en: "Free Fall of an Object from Rest on Earth 🌍"
    },
    description: {
      ar: "حساب السرعة النهائية لجسم يسقط سقوطاً حراً تحت تأثير الجاذبية الأرضية من وضع السكون (u = 0) وبتسارع الجاذبية (a = 9.81 م/ث²) لمدة 4.5 ثوانٍ.",
      en: "Calculate the final velocity of a body falling freely under Earth's gravity starting from rest (u = 0) and acceleration (a = 9.81 m/s²) for 4.5 seconds."
    },
    variables: [
      { symbol: "u", value: "0" },
      { symbol: "a", value: "9.81" },
      { symbol: "t", value: "4.5" }
    ]
  },
  {
    id: "scen-car-accel",
    calcType: "motion-accel",
    solvingFor: "v",
    title: {
      ar: "مركبة تتسارع على مضمار حِجر للسرعة 🏎️",
      en: "Vehicle Accelerating on a Hagar Speed Track 🏎️"
    },
    description: {
      ar: "حساب السرعة النهائية لمركبة تبدأ بسرعة ابتدائية (u = 10 م/ث) وتتسارع بمعدل ثابت (a = 3.5 م/ث²) لفترة زمنية مدتها 6 ثوانٍ.",
      en: "Calculate the final velocity of a vehicle starting at 10 m/s and accelerating at a constant rate of 3.5 m/s² for a duration of 6 seconds."
    },
    variables: [
      { symbol: "u", value: "10" },
      { symbol: "a", value: "3.5" },
      { symbol: "t", value: "6" }
    ]
  },
  {
    id: "scen-light-sun-earth",
    calcType: "motion-basic",
    solvingFor: "t",
    title: {
      ar: "رحلة فوتون الضوء من الشمس إلى الأرض ☀️",
      en: "Light Photon Journey from Sun to Earth ☀️"
    },
    description: {
      ar: "حساب الزمن المستغرق لكي يقطع شعاع ضوئي مسافة الوحدة الفلكية البالغة 149.6 مليون كيلومتر (d = 1.496e11 م) بسرعة الضوء المطلقة (v = 299,792,458 م/ث).",
      en: "Calculate the time taken for a light beam to traverse the Astronomical Unit (1.496e11 m) at the absolute speed of light (v = 299,792,458 m/s)."
    },
    variables: [
      { symbol: "d", value: "1.496e11" },
      { symbol: "v", value: "299792458" }
    ]
  },
  {
    id: "scen-voyager-dist",
    calcType: "motion-basic",
    solvingFor: "d",
    title: {
      ar: "المسافة الكونية المقطوعة لمسبار فوياجر-1 🛸",
      en: "Cosmic Distance Covered by Voyager 1 Spacecraft 🛸"
    },
    description: {
      ar: "حساب المسافة الشاسعة التي يقطعها المسبار الفضائي وهو منطلق بسرعة ثابتة تبلغ 17,000 م/ث خلال فترة زمنية مدتها سنة أرضية كاملة (31,536,000 ثانية).",
      en: "Calculate the vast distance traversed by a spacecraft traveling at a constant speed of 17,000 m/s for a full Earth year (31,536,000 seconds)."
    },
    variables: [
      { symbol: "v", value: "17000" },
      { symbol: "t", value: "31536000" }
    ]
  },
  // --- Gravitation ---
  {
    id: "scen-gravity-human",
    calcType: "gravity",
    solvingFor: "F",
    title: {
      ar: "قوة جاذبية الأرض لإنسان بكتلة 70 كجم 🌍",
      en: "Earth's Gravitational Pull on a 70 kg Human 🌍"
    },
    description: {
      ar: "حساب قوة الجذب المتبادلة بين كوكب الأرض (m1 = 5.97 × 10²⁴ كجم) وجسم إنسان (m2 = 70 كجم) يفصلهما نصف قطر الأرض البالغ 6,370,000 متر.",
      en: "Calculate the mutual gravitational attraction force between Earth (m1 = 5.97e24 kg) and a human body (m2 = 70 kg) separated by Earth's radius (r = 6.37e6 m)."
    },
    variables: [
      { symbol: "m1", value: "5.97e24" },
      { symbol: "m2", value: "70" },
      { symbol: "r", value: "6.37e6" }
    ]
  },
  {
    id: "scen-gravity-iss",
    calcType: "gravity",
    solvingFor: "F",
    title: {
      ar: "قوة الجذب المؤثرة على محطة الفضاء الدولية 🛰️",
      en: "Gravitational Attraction on the ISS Space Station 🛰️"
    },
    description: {
      ar: "حساب الجاذبية المتبادلة بين الأرض ومحطة الفضاء بكتلتها البالغة 420,000 كجم وهي تدور على ارتفاع 400 كم (المسافة الإجمالية من مركز الأرض r = 6,770,000 متر).",
      en: "Calculate the attraction between Earth and the 420,000 kg space station orbiting at an altitude of 400 km (total distance from Earth center r = 6.77e6 m)."
    },
    variables: [
      { symbol: "m1", value: "5.97e24" },
      { symbol: "m2", value: "420000" },
      { symbol: "r", value: "6.77e6" }
    ]
  },
  {
    id: "scen-gravity-sun-earth",
    calcType: "gravity",
    solvingFor: "F",
    title: {
      ar: "قوة الجاذبية الممسكة بالأرض في مدار الشمس 🪐",
      en: "Gravitational Force Binding Earth in the Sun's Orbit 🪐"
    },
    description: {
      ar: "حساب القوة الثقالية الجبارة التي تربط كوكب الأرض (m2 = 5.97 × 10²⁴ كجم) بنجم الشمس (m1 = 1.989 × 10³⁰ كجم) عبر المسافة الفلكية المتوسطة (r = 1.496 × 10¹¹ متر).",
      en: "Calculate the colossal gravitational force binding Earth (m2 = 5.97e24 kg) to the Sun (m1 = 1.989e30 kg) across the astronomical distance (r = 1.496e11 m)."
    },
    variables: [
      { symbol: "m1", value: "1.989e30" },
      { symbol: "m2", value: "5.97e24" },
      { symbol: "r", value: "1.496e11" }
    ]
  },
  // --- Energy ---
  {
    id: "scen-ke-bullet",
    calcType: "energy-ke",
    solvingFor: "ke",
    title: {
      ar: "الطاقة الحركية العنيفة لرصاصة منطلقة 🎯",
      en: "Kinetic Energy of a High-Speed Bullet 🎯"
    },
    description: {
      ar: "حساب الطاقة الحركية المختزنة في رصاصة صغيرة تزن 9 جرام (0.009 كجم) تنطلق بسرعة فائقة تتجاوز سرعة الصوت وتبلغ 800 م/ث.",
      en: "Calculate the kinetic energy stored in a small 9g (0.009 kg) bullet traveling at a supersonic velocity of 800 m/s."
    },
    variables: [
      { symbol: "m", value: "0.009" },
      { symbol: "v", value: "800" }
    ]
  },
  {
    id: "scen-pe-everest",
    calcType: "energy-pe",
    solvingFor: "pe",
    title: {
      ar: "طاقة الوضع لصخرة على قمة جبل إيفرست 🏔️",
      en: "Potential Energy of a Boulder on Mt. Everest 🏔️"
    },
    description: {
      ar: "حساب طاقة الوضع الكامنة لصخرة تزن 50 كجم تستقر على قمة جبل إيفرست على ارتفاع 8,848 متراً خاضعة لعجلة الجاذبية (9.81 م/ث²).",
      en: "Calculate the stored potential energy of a 50 kg boulder resting on Mount Everest's summit at an altitude of 8,848 meters under standard gravity."
    },
    variables: [
      { symbol: "m", value: "50" },
      { symbol: "g", value: "9.81" },
      { symbol: "h", value: "8848" }
    ]
  },
  {
    id: "scen-ke-sports-car",
    calcType: "energy-ke",
    solvingFor: "ke",
    title: {
      ar: "الطاقة الحركية لسيارة رياضية مندفعة 🏎️",
      en: "Kinetic Energy of a Speeding Sports Car 🏎️"
    },
    description: {
      ar: "حساب الطاقة الحركية لمركبة تزن 1,500 كجم تندفع على الطريق السريع بسرعة 33.33 م/ث (ما يعادل 120 كم/ساعة).",
      en: "Calculate the kinetic energy of a 1,500 kg sports car racing on a highway at 33.33 m/s (approx. 120 km/h)."
    },
    variables: [
      { symbol: "m", value: "1500" },
      { symbol: "v", value: "33.33" }
    ]
  },
  // --- Relativity ---
  {
    id: "scen-uranium-rel",
    calcType: "einstein-relativity",
    solvingFor: "E",
    title: {
      ar: "طاقة السكون الكامنة لـ 1 جرام من اليورانيوم ⚛️",
      en: "Nuclear Mass Energy of 1g of Uranium ⚛️"
    },
    description: {
      ar: "حساب إجمالي الطاقة الساكنة الجبارة المختزنة داخل 1 جرام فقط (0.001 كجم) من مادة اليورانيوم عند تحول كتلته النووية كاملاً إلى طاقة نقية بموجب معادلة أينشتاين.",
      en: "Calculate the massive rest energy stored inside just 1 gram (0.001 kg) of Uranium upon complete mass-to-energy transformation."
    },
    variables: [
      { symbol: "m", value: "0.001" },
      { symbol: "c", value: "299792458" }
    ]
  },
  {
    id: "scen-electron-rest",
    calcType: "einstein-relativity",
    solvingFor: "E",
    title: {
      ar: "طاقة السكون للجسيم الأساسي (الإلكترون) 🧪",
      en: "Rest Mass-Energy of an Electron 🧪"
    },
    description: {
      ar: "حساب طاقة الوجود الساكن لإلكترون ذي كتلة متناهية الصغر تبلغ 9.109 × 10⁻³١ كجم عند تحولها المطلق إلى طاقة إشعاعية.",
      en: "Calculate the rest mass-energy of a stationary fundamental electron with a tiny mass of 9.109e-31 kg."
    },
    variables: [
      { symbol: "m", value: "9.109e-31" },
      { symbol: "c", value: "299792458" }
    ]
  },
  {
    id: "scen-proton-rest",
    calcType: "einstein-relativity",
    solvingFor: "E",
    title: {
      ar: "طاقة السكون لبروتون داخل النواة الذرية 🔬",
      en: "Rest Mass-Energy of a Proton 🔬"
    },
    description: {
      ar: "حساب طاقة الوجود الساكن لبروتون ثقيل بكتلة باريونية تبلغ 1.6726 × 10⁻٢٧ كجم عند فنائه التام وتحوله لطاقة فوتونات حرة.",
      en: "Calculate the rest energy of a heavy atomic proton with a mass of 1.6726e-27 kg."
    },
    variables: [
      { symbol: "m", value: "1.6726e-27" },
      { symbol: "c", value: "299792458" }
    ]
  },
  // --- Wave Speed ---
  {
    id: "scen-sound-fork",
    calcType: "wave-speed",
    solvingFor: "lambda",
    title: {
      ar: "الطول الموجي لنوتة شوكة رنانة موسيقية 🎵",
      en: "Wavelength of a Musical Tuning Fork Note 🎵"
    },
    description: {
      ar: "حساب الطول الموجي لنغمة شوكة رنانة بتردد 440 هرتز (نغمة A4 الموسيقية القياسية) وهي تنتقل عبر الهواء بسرعة الصوت المعتادة البالغة 343 م/ث.",
      en: "Calculate the spatial wavelength of a 440 Hz tuning fork (Standard pitch A4) propagating through air at 343 m/s."
    },
    variables: [
      { symbol: "v", value: "343" },
      { symbol: "f", value: "440" }
    ]
  },
  {
    id: "scen-wave-redlight",
    calcType: "wave-speed",
    solvingFor: "f",
    title: {
      ar: "تردد فوتونات موجة الضوء الأحمر المرئي 🔴",
      en: "Frequency of Visible Red Light Waves 🔴"
    },
    description: {
      ar: "حساب التردد الكهرومغناطيسي للضوء الأحمر ذي الطول الموجي البالغ 700 نانومتر (700 × 10⁻⁹ متر) عند حركته بسرعة الضوء في الفراغ.",
      en: "Calculate the electromagnetic frequency of visible red light with a wavelength of 700 nm (700e-9 m) moving at light speed."
    },
    variables: [
      { symbol: "v", value: "299792458" },
      { symbol: "lambda", value: "700e-9" }
    ]
  },
  {
    id: "scen-wave-violet",
    calcType: "wave-speed",
    solvingFor: "f",
    title: {
      ar: "تردد فوتونات الضوء البنفسجي عالي الطاقة 🟣",
      en: "Frequency of High-Energy Violet Light Waves 🟣"
    },
    description: {
      ar: "حساب التردد الكهرومغناطيسي لموجة الضوء البنفسجي ذي الطول الموجي البالغ 400 نانومتر (400 × 10⁻⁹ متر)، وهو ما يوضح ارتفاع طاقته الكوانتية.",
      en: "Calculate the frequency of high-energy visible violet light with a wavelength of 400 nm (400e-9 m) moving at light speed."
    },
    variables: [
      { symbol: "v", value: "299792458" },
      { symbol: "lambda", value: "400e-9" }
    ]
  }
];

const getDefaultVarsForType = (type: CalculatorType, lang: Language): EquationVariable[] => {
  switch (type) {
    case "motion-basic":
      return [
        { symbol: "v", name: getTranslatedVariableName("v", lang), unit: "m/s", value: "", placeholder: lang === "ar" ? "مثال: 15" : "e.g., 15", description: getTranslatedVariableDesc("v", lang) },
        { symbol: "d", name: getTranslatedVariableName("d", lang), unit: "m", value: "", placeholder: lang === "ar" ? "مثال: 300" : "e.g., 300", description: getTranslatedVariableDesc("d", lang) },
        { symbol: "t", name: getTranslatedVariableName("t", lang), unit: "s", value: "", placeholder: lang === "ar" ? "مثال: 20" : "e.g., 20", description: getTranslatedVariableDesc("t", lang) }
      ];
    case "motion-accel":
      return [
        { symbol: "v", name: getTranslatedVariableName("v", lang), unit: "m/s", value: "", placeholder: lang === "ar" ? "مثال: 50" : "e.g., 50", description: getTranslatedVariableDesc("v", lang) },
        { symbol: "u", name: getTranslatedVariableName("u", lang), unit: "m/s", value: "0", placeholder: "0", description: getTranslatedVariableDesc("u", lang) },
        { symbol: "a", name: getTranslatedVariableName("a", lang), unit: "m/s²", value: "", placeholder: lang === "ar" ? "مثال: 9.8" : "e.g., 9.8", description: getTranslatedVariableDesc("a", lang) },
        { symbol: "t", name: getTranslatedVariableName("t", lang), unit: "s", value: "", placeholder: lang === "ar" ? "مثال: 5" : "e.g., 5", description: getTranslatedVariableDesc("t", lang) }
      ];
    case "gravity":
      return [
        { symbol: "F", name: getTranslatedVariableName("F", lang), unit: "N", value: "", placeholder: lang === "ar" ? "سيتم حسابه" : "To be calculated", description: getTranslatedVariableDesc("F", lang) },
        { symbol: "m1", name: getTranslatedVariableName("m1", lang), unit: "kg", value: "5.97e24", placeholder: "5.97e24", description: getTranslatedVariableDesc("m1", lang) },
        { symbol: "m2", name: getTranslatedVariableName("m2", lang), unit: "kg", value: "70", placeholder: "70", description: getTranslatedVariableDesc("m2", lang) },
        { symbol: "r", name: getTranslatedVariableName("r", lang), unit: "m", value: "6.37e6", placeholder: "6.37e6", description: getTranslatedVariableDesc("r", lang) }
      ];
    case "energy-ke":
      return [
        { symbol: "ke", name: getTranslatedVariableName("ke", lang), unit: "J", value: "", placeholder: lang === "ar" ? "مثال: 450" : "e.g., 450", description: getTranslatedVariableDesc("ke", lang) },
        { symbol: "m", name: getTranslatedVariableName("m", lang), unit: "kg", value: "", placeholder: lang === "ar" ? "مثال: 10" : "e.g., 10", description: getTranslatedVariableDesc("m", lang) },
        { symbol: "v", name: getTranslatedVariableName("v", lang), unit: "m/s", value: "", placeholder: lang === "ar" ? "مثال: 30" : "e.g., 30", description: getTranslatedVariableDesc("v", lang) }
      ];
    case "energy-pe":
      return [
        { symbol: "pe", name: getTranslatedVariableName("pe", lang), unit: "J", value: "", placeholder: lang === "ar" ? "سيتم حسابه" : "To be calculated", description: getTranslatedVariableDesc("pe", lang) },
        { symbol: "m", name: getTranslatedVariableName("m", lang), unit: "kg", value: "", placeholder: lang === "ar" ? "مثال: 5" : "e.g., 5", description: getTranslatedVariableDesc("m", lang) },
        { symbol: "g", name: getTranslatedVariableName("g", lang), unit: "m/s²", value: "9.81", placeholder: "9.81", description: getTranslatedVariableDesc("g", lang) },
        { symbol: "h", name: getTranslatedVariableName("h", lang), unit: "m", value: "", placeholder: lang === "ar" ? "مثال: 10" : "e.g., 10", description: getTranslatedVariableDesc("h", lang) }
      ];
    case "einstein-relativity":
      return [
        { symbol: "E", name: getTranslatedVariableName("E", lang), unit: "J", value: "", placeholder: lang === "ar" ? "سيتم حسابه" : "To be calculated", description: getTranslatedVariableDesc("E", lang) },
        { symbol: "m", name: getTranslatedVariableName("m", lang), unit: "kg", value: "", placeholder: lang === "ar" ? "مثال: 0.001" : "e.g., 0.001", description: getTranslatedVariableDesc("m", lang) },
        { symbol: "c", name: getTranslatedVariableName("c", lang), unit: "m/s", value: "299792458", placeholder: "299792458", description: getTranslatedVariableDesc("c", lang) }
      ];
    case "wave-speed":
      return [
        { symbol: "v", name: getTranslatedVariableName("v", lang), unit: "m/s", value: "", placeholder: lang === "ar" ? "مثال: 343" : "e.g., 343", description: getTranslatedVariableDesc("v", lang) },
        { symbol: "f", name: getTranslatedVariableName("f", lang), unit: "Hz", value: "", placeholder: lang === "ar" ? "مثال: 440" : "e.g., 440", description: getTranslatedVariableDesc("f", lang) },
        { symbol: "lambda", name: getTranslatedVariableName("lambda", lang), unit: "m", value: "", placeholder: lang === "ar" ? "مثال: 0.78" : "e.g., 0.78", description: getTranslatedVariableDesc("lambda", lang) }
      ];
    default:
      return [];
  }
};

export default function PhysicsCalculator({ lang = "en", onNavigate }: PhysicsCalculatorProps) {
  const [selectedType, setSelectedType] = useState<CalculatorType>("motion-basic");
  const [solvingFor, setSolvingFor] = useState<string>("");
  const [variables, setVariables] = useState<EquationVariable[]>([]);
  const [result, setResult] = useState<{ value: string; unit: string; formulaUsed: string; steps: string[] } | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  
  // Tips & Tricks Hover State
  const [activeTipSymbol, setActiveTipSymbol] = useState<string | null>(null);

  const tipsAndTricks: Record<string, Record<string, string>> = {
    v: {
      en: "💡 Velocity Tip: In quantum realms, speed is bounded by light speed 'c'. Classical equations fail above 10% of 'c' (30,000 km/s).",
      ar: "💡 خدعة السرعة: في فيزياء الكم والنسبية، السرعة محدودة دائماً بسرعة الضوء. تفشل المعادلات الكلاسيكية عند تجاوز 10% من سرعة الضوء.",
      ku_ba: "💡 فێلبازیا لڤینێ: ل گەردوونێ ڕێژەیی، لڤین یا سنووردارە ب خێراییا ڕووناهیێ. هاوکێشەیێن نیوتنی ژکار دکەڤن ئەگەر خێرایی پتر بیت ژ 10% ژ خێراییا ڕووناهیێ.",
      ku_so: "💡 فێڵبازی خێرایی: لە فیزیا ڕێژەییدا، خێرایی هەمیشە سنووردارە بە خێرایی ڕووناکی. هاوکێشە کلاسیکییەکان لەدەست دەدەن ئەگەر خێرایی زیاتر بێت لە 10%ی خێرایی ڕووناکی."
    },
    d: {
      en: "💡 Distance Tip: In spacetime, distance is not absolute! Fast-moving observers see distances contract in their direction of travel.",
      ar: "💡 خدعة المسافة: في الزمكان الكوني، المسافة ليست مطلقة! المراقبون الذين يتحركون بسرعة فائقة يرون تقلص المسافة في اتجاه حركتهم.",
      ku_ba: "💡 فێلبازیا دووراتیێ: ل گەردوونێ الزمكان، دووراتی نە یا ڕەهایە! لایەنێن ب خێرایی دچن، دووراتیێ کورت دبینن.",
      ku_so: "💡 فێڵبازی دووری: لە الزمكان دا، دووری ڕەها نییە! چاودێرە خێراکان دووری کورتتر دەبینن لە ئاراستەی جوڵەکەیاندا."
    },
    t: {
      en: "💡 Time Tip: Time dilates near massive black holes and high speeds. Your satellite's clock ticks faster than yours on Earth!",
      ar: "💡 خدعة الزمن: يتمدد الزمن بالقرب من الثقوب السوداء وعند السرعات العالية. ساعة القمر الصناعي تدور أسرع من ساعتك على الأرض!",
      ku_ba: "💡 فێلبازیا دەمی: دەم کورت دبیت یان درێژ دبیت ل نێزیک کونا ڕەش و خێرایيا بلند. دەمژمێرا ل سەر مانگا دەستکرد خێراترە ژ یا سەر عەردی!",
      ku_so: "💡 فێڵبازی کات: کات درێژ دەبێتەوە لە نێزیک کونە ڕەشەکان و لە خێراییە بەرزەکاندا. کاژمێری مانگی دەستکرد خێراتر کاردەکات لە کاژمێری سەر زەوی!"
    },
    u: {
      en: "💡 Initial Velocity Tip: Often set to 0 for objects starting from rest. Double-check if the system starts stationary!",
      ar: "💡 نصيحة السرعة الابتدائية: غالباً ما تكون صفر للأجسام التي تبدأ من السكون. تأكد مما إذا كان الجسم يبدأ حركته ساكناً!",
      ku_ba: "💡 پێشنيارێ لڤینا دەستپێکێ: زۆربەی جاران دکەڤیتە سەر 0 بۆ تەنێن ژ بێدەنگیێ دەستپێدکەن. پشتڕاست بە کو سیستمێ تە ساكن بیت ل دەستپێکێ!",
      ku_so: "💡 ڕێنمایی خێرایی دەستپێک: زۆربەی کاتەکان دەکرێتە 0 بۆ ئەو تەنانەی کە لە وەستانەوە دەستپێدەکەن. دڵنیا بەرەوە لەوەی کە ئایا سیستمەکە وەستاوە لە سەرەتادا!"
    },
    a: {
      en: "💡 Acceleration Tip: Gravity is an acceleration field. On Earth, free fall is about 9.81 m/s², while on Mars it is only 3.71 m/s².",
      ar: "💡 خدعة التسارع: الجاذبية هي حقل تسارع. على الأرض، السقوط الحر هو 9.81 م/ث²، بينما على المريخ هو 3.71 م/ث² فقط.",
      ku_ba: "💡 فێلبازیا تاودانێ: کێشکرن خۆ تاودانە. ل سەر عەردی سقوط الحر نێزیکی 9.81 م/ث² یە، بەلێ ل سەر مريخي تەنێ 3.71 م/ث² یە.",
      ku_so: "💡 فێڵبازی تاودان: کێشکردن خۆی کایەیەکی تاودانە. لەسەر زەوی کەوتنی ئازاد 9.81 م/ث² یە، لە کاتێکدا لەسەر مەریخ تەنیا 3.71 م/ث² یە."
    },
    m1: {
      en: "💡 Mass Tip: Earth's mass is ~5.97e24 kg. Use scientific notation (e.g. 5.97e24) for celestial calculations!",
      ar: "💡 نصيحة الكتلة: كتلة الأرض تبلغ حوالي 5.97e24 كجم. استخدم الترميز العلمي (مثال: 5.97e24) للحسابات الفلكية الهائلة!",
      ku_ba: "💡 پێشنيارێ بارستایی: بارستاییا عەردی نێزیکی 5.97e24 كغم یە. نیشاندانا زانستی بەکاربینە بۆ حساباتێن مەزن یێن ئەسمانی!",
      ku_so: "💡 ڕێنمایی بارستایی: بارستایی زەوی نزیکەی 5.97e24 کگم یە. شێوازی زانستی بەکاربهێنە بۆ ژماردنی گەردوونی گەورە!"
    },
    m2: {
      en: "💡 Secondary Mass Tip: For orbits and satellite calculations, m2 is usually the smaller orbiting craft (e.g. 70 kg human or 500 kg satellite).",
      ar: "💡 نصيحة الكتلة الثانية: في حسابات المدارات والأقمار الصناعية، تمثل m2 عادةً الجسم الأصغر الذي يدور حول الكوكب الأصلي.",
      ku_ba: "💡 پێشنيارێ بارستاییا دووێ: بۆ حساباتێن خولگەیی، m2 زۆربەی جاران تەنێ بچووکترە کو دزۆريت (وەک کەسەکێ 70 كغم یان مانگەکا دەستکرد).",
      ku_so: "💡 ڕێنمایی بارستایی دووەم: لە ژماردنی خولگەکاندا، m2 بە شێوەیەکی گشتی بارستایی تەنە بچووکەکەیە کە دەخولێتەوە."
    },
    r: {
      en: "💡 Radius Tip: Distance is measured from the center of mass, not the surface! For Earth surface calculations, add Earth's radius (6.37e6 meters).",
      ar: "💡 خدعة المسافة/نصف القطر: تقاس المسافة دائماً من مراكز الكتل وليس من السطح! أضف نصف قطر الأرض (6.37e6 متر) لحسابات الجاذبية الأرضية.",
      ku_ba: "💡 فێلبازیا نیڤ قطرێ: دووراتی ژ سەنتەرێ بارستاییێ دهێتە پیڤان، نە ژ سەر ڕووی! بۆ حساباتێن سەر عەردی، نیڤ قطرا عەردی زێدە بکە (6.37e6 مەتر).",
      ku_so: "💡 فێڵبازی نیوەتیرە: دووری هەمیشە لە ناوەندی بارستاییەوە دەپێورێت، نەک لە ڕووەوە! بۆ ژماردنەکانی سەر ڕووی زەوی، نیوەتیرەی زەوی (6.37e6 مەتر) زیاد بکە."
    },
    m: {
      en: "💡 Mass Relativity Tip: As velocity approaches speed of light, relativistic mass increases, making objects harder to accelerate!",
      ar: "💡 نصيحة كتلة النسبية: عندما تقترب السرعة من سرعة الضوء، تزداد الكتلة النسبية للجسم، مما يجعل تسارعه أصعب بكثير!",
      ku_ba: "💡 پێشنيارێ بارستاییا ڕێژەیی: دەمێ خێرایی نێزیکی خێراییا ڕووناهیێ دبیت، بارستاییا ڕێژەیی زێدە دبیت و تاودان گرانتر لێ دهێت!",
      ku_so: "💡 ڕێنمایی بارستایی ڕێژەیی: کاتێک خێرایی لە خێرایی ڕووناکی نێزیک دەبێتەوە، بارستایی ڕێژەیی زیاد دەکات، ئەمەش تاودانی تەنەکە قورستر دەکات!"
    },
    h: {
      en: "💡 Height Tip: Potential energy scales linearly with height. Double the height, and you double the stored gravitational potential energy!",
      ar: "💡 نصيحة الارتفاع: طاقة الوضع تتناسب طردياً مع الارتفاع. مضاعفة الارتفاع تعني مضاعفة طاقة الوضع المخزنة مباشرة!",
      ku_ba: "💡 پێشنيارێ بلنداهیێ: وزەیا پاشکۆ ڕاستەوانە دگەل بلنداهیێ زێدە دبیت. ئەگەر بلنداهیێ دووجار بکەی، وزەیا پاشکۆ ژی دێ دووجار بیت!",
      ku_so: "💡 ڕێنمایی بەرزی: وزەی پوتانسیێل بە شێوەیەکی ڕاستەوانە لەگەڵ بەرزی زیاد دەکات. بەرزییەکە دوو هێندە بکە، وزەی پوتانسیێلی کۆگاکراو دوو هێندە دەبێت!"
    },
    g: {
      en: "💡 Gravity Tip: Standard local acceleration. Earth's average is 9.81 m/s², Jupiter is 24.79 m/s², while outer deep space is effectively 0.",
      ar: "💡 نصيحة الجاذبية: التسارع المحلي القياسي. متوسط جاذبية الأرض هو 9.81 م/ث²، وجاذبية المشتري 24.79 م/ث²، والفضاء الخارجي صفر.",
      ku_ba: "💡 پێشنيارێ کێشكرنێ: کێشكرنا ستاندارد. ل سەر عەردی 9.81 م/ث² یە، ل سەر هورموز 24.79 م/ث² یە، بەلێ ل بۆشاییا فەزایێ 0 یە.",
      ku_so: "💡 ڕێنمایی کێشکردن: تاودانی کێشکردنی ستاندارد. تێکڕای زەوی 9.81 م/ث² یە، کڕەی هورمز 24.79 م/ث² یە، و بۆشایی قووڵ 0 یە."
    },
    c: {
      en: "💡 Universal Speed Limit Tip: The speed of light is exactly 299,792,458 m/s. Nothing with mass can ever exceed this cosmic boundary!",
      ar: "💡 نصيحة حد السرعة الكوني: سرعة الضوء هي بالضبط 299,792,458 م/ث. لا يمكن لأي جسم ذي كتلة أن يتجاوز هذا الحد الكوني المطلق!",
      ku_ba: "💡 پێشنيارێ خێراییا ڕووناهیێ: خێرایيا ڕووناهیێ کێشەکا ڕەهایە و یا یەکسانە ب 299,792,458 م/ث. چ تەنێن خاوەن بارستایی نەشێن ڤی سنووری ببڕن!",
      ku_so: "💡 ڕێنمایی خێرایی ڕووناکی: خێرایی ڕووناکی بە تەواوی 299,792,458 م/ث یە. هیچ تەنێک کە بارستایی هەبێت ناتوانێت لەم سنوورە گەردوونییە تێپەڕێت!"
    },
    f: {
      en: "💡 Frequency Tip: Higher frequency waves carry more energy! Quantum photon energy is E = h * f. Cosmic gamma rays have the highest frequencies.",
      ar: "💡 نصيحة التردد: الموجات ذات التردد الأعلى تحمل طاقة أكبر! طاقة فوتون الكم هي E = h * f. أشعة غاما الكونية تمتلك أعلى الترددات.",
      ku_ba: "💡 پێشنيارێ لەرەلەرێ: لەرەلەرێن بلند وزەیەکا پتر هەڵدەگرن! وزەیا فۆتۆن یەکسانە ب E = h * f. تيشکێن گاما یێن گەردوونی لەرەلەرێ هەرە بلند هەیە.",
      ku_so: "💡 ڕێنمایی لەرەلەر: شەپۆلە لەرەلەر بەرزەکان وزەی زیاتر هەڵدەگرن! وزەی فۆتۆنی کوانتەم بریتییە لە E = h * f. تیشکی گامای گەردوونی بەرزترین لەرەلەری هەیە."
    },
    lambda: {
      en: "💡 Wavelength Tip: Inverse to frequency. Violet light has short wavelength (~400nm), while red light has longer wavelength (~700nm).",
      ar: "💡 نصيحة الطول الموجي: يتناسب عكسياً مع التردد. الضوء البنفسجي قصير الطول الموجي (~400 نانومتر)، بينما الضوء الأحمر أطول (~700 نانومتر).",
      ku_ba: "💡 پێشنيارێ درێژاهییا شەپۆلێ: پێچەوانەیە دگەل لەرەلەرێ. ڕووناهییا مۆر درێژاهییا شەپۆلا وێ کورتە (~400 نانومتر)، بەلێ ڕووناهییا سوور درێژترە (~700 نانومتر).",
      ku_so: "💡 ڕێنمایی درێژی شەپۆل: پێچەوانەیە لەگەڵ لەرەلەردا. ڕووناکی مۆر درێژی شەپۆلی کورتە (~400 نانۆمەتر)، لە کاتێکدا ڕووناکی سوور درێژترە (~700 نانۆمەتر)."
    }
  };

  const t = translations[lang];

  const loadedScenarioValuesRef = useRef<{
    solvingFor: string;
    variables: { symbol: string; value: string }[];
  } | null>(null);

  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("");

  // Load calculator variables when type or language changes
  useEffect(() => {
    let initialVars: EquationVariable[] = [];
    let initialSolve = "";

    if (loadedScenarioValuesRef.current) {
      const { solvingFor: scenarioSolve, variables: scenarioVars } = loadedScenarioValuesRef.current;
      initialVars = getDefaultVarsForType(selectedType, lang);
      initialVars = initialVars.map((v) => {
        const found = scenarioVars.find((sv) => sv.symbol === v.symbol);
        return found ? { ...v, value: found.value } : v;
      });
      initialSolve = scenarioSolve;
      loadedScenarioValuesRef.current = null; // Clear the ref
    } else {
      initialVars = getDefaultVarsForType(selectedType, lang);
      switch (selectedType) {
        case "motion-basic": initialSolve = "v"; break;
        case "motion-accel": initialSolve = "v"; break;
        case "gravity": initialSolve = "F"; break;
        case "energy-ke": initialSolve = "ke"; break;
        case "energy-pe": initialSolve = "pe"; break;
        case "einstein-relativity": initialSolve = "E"; break;
        case "wave-speed": initialSolve = "v"; break;
      }
    }

    setVariables(initialVars);
    setSolvingFor(initialSolve);
    setResult(null);
    setIsSaved(false);
  }, [selectedType, lang]);

  const handleInputChange = (symbol: string, val: string) => {
    setVariables((prev) =>
      prev.map((v) => (v.symbol === symbol ? { ...v, value: val } : v))
    );
  };

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();

    const inputs: { [key: string]: number } = {};
    let missingField = false;

    variables.forEach((v) => {
      if (v.symbol !== solvingFor) {
        const floatVal = parseFloat(v.value);
        if (isNaN(floatVal)) {
          missingField = true;
        } else {
          inputs[v.symbol] = floatVal;
        }
      }
    });

    if (missingField) {
      showToast(
        lang === "ar" ? "يرجى ملء جميع حقول المعطيات بأرقام صالحة للحل!" : "Please fill in all variables with valid numbers to solve!",
        lang === "ar" ? "خطأ في المعطيات" : "Input Error",
        "info"
      );
      return;
    }

    let calculatedValue = 0;
    let formulaStr = "";
    const steps: string[] = [];

    const isAr = lang === "ar";

    if (selectedType === "motion-basic") {
      const { v, d, t } = inputs;
      if (solvingFor === "v") {
        if (t === 0) {
          showToast(
            isAr ? "الزمن لا يمكن أن يكون صفراً (قسمة على صفر ممتنعة فيزياءً)!" : "Time cannot be zero (division by zero is physically forbidden)!",
            isAr ? "استحالة فيزيائية" : "Physical Impossibility",
            "info"
          );
          return;
        }
        if (t < 0) {
          showToast(
            isAr ? "الزمن الكلاسيكي لا يمكن أن يكون سالباً!" : "Time cannot be negative in classical mechanics!",
            isAr ? "مخالفة منطقية" : "Logical Conflict",
            "info"
          );
          return;
        }
        calculatedValue = d / t;
        formulaStr = "v = d / t";
        steps.push(isAr ? `المعادلة: v = d / t` : `Formula: v = d / t`);
        steps.push(isAr ? `التعويض: v = ${d} متر / ${t} ثانية` : `Substitute: v = ${d} meters / ${t} seconds`);
        steps.push(isAr ? `الحل: v = ${calculatedValue.toFixed(4)} م/ث` : `Solve: v = ${calculatedValue.toFixed(4)} m/s`);
      } else if (solvingFor === "d") {
        if (t < 0) {
          showToast(
            isAr ? "الزمن لا يمكن أن يكون سالباً!" : "Time duration cannot be negative!",
            isAr ? "خطأ في المدة الزمنية" : "Time Error",
            "info"
          );
          return;
        }
        calculatedValue = v * t;
        formulaStr = "d = v * t";
        steps.push(isAr ? `المعادلة: d = v * t` : `Formula: d = v * t`);
        steps.push(isAr ? `التعويض: d = ${v} م/ث * ${t} ثانية` : `Substitute: d = ${v} m/s * ${t} seconds`);
        steps.push(isAr ? `الحل: d = ${calculatedValue.toFixed(4)} متر` : `Solve: d = ${calculatedValue.toFixed(4)} meters`);
      } else if (solvingFor === "t") {
        if (v === 0) {
          showToast(
            isAr ? "السرعة لا يمكن أن تكون صفراً لحساب الزمن المستغرق!" : "Velocity cannot be zero to compute travel duration!",
            isAr ? "حالة سكون مطلق" : "Absolute Stationary State",
            "info"
          );
          return;
        }
        calculatedValue = d / v;
        formulaStr = "t = d / v";
        steps.push(isAr ? `المعادلة: t = d / v` : `Formula: t = d / v`);
        steps.push(isAr ? `التعويض: t = ${d} متر / ${v} م/ث` : `Substitute: t = ${d} meters / ${v} m/s`);
        steps.push(isAr ? `الحل: t = ${calculatedValue.toFixed(4)} ثانية` : `Solve: t = ${calculatedValue.toFixed(4)} seconds`);
        if (calculatedValue < 0) {
          steps.push(isAr ? `ملاحظة: الزمن الناتج قيمة سالبة تعني حركة بالاتجاه المعاكس تراجعياً.` : `Note: Negative elapsed time suggests retrograded coordinate displacement.`);
        }
      }
    } else if (selectedType === "motion-accel") {
      const { v, u, a, t } = inputs;
      if (solvingFor === "v") {
        if (t < 0) {
          showToast(
            isAr ? "فترة التسارع لا يمكن أن تكون قيمة سالبة للزمن!" : "Time duration for acceleration cannot be negative!",
            isAr ? "خطأ زمني" : "Time Error",
            "info"
          );
          return;
        }
        calculatedValue = u + a * t;
        formulaStr = "v = u + a * t";
        steps.push(isAr ? `المعادلة: v = u + (a * t)` : `Formula: v = u + (a * t)`);
        steps.push(isAr ? `التعويض: v = ${u} + (${a} * ${t})` : `Substitute: v = ${u} + (${a} * ${t})`);
        steps.push(isAr ? `الحل: v = ${u} + ${a * t} = ${calculatedValue.toFixed(4)} م/ث` : `Solve: v = ${u} + ${a * t} = ${calculatedValue.toFixed(4)} m/s`);
      } else if (solvingFor === "u") {
        if (t < 0) {
          showToast(
            isAr ? "الزمن لا يمكن أن يكون سالباً في حساب السرعة البدئية!" : "Time cannot be negative for initial velocity calculation!",
            isAr ? "خطأ زمني" : "Time Error",
            "info"
          );
          return;
        }
        calculatedValue = v - a * t;
        formulaStr = "u = v - a * t";
        steps.push(isAr ? `المعادلة: u = v - (a * t)` : `Formula: u = v - (a * t)`);
        steps.push(isAr ? `التعويض: u = ${v} - (${a} * ${t})` : `Substitute: u = ${v} - (${a} * ${t})`);
        steps.push(isAr ? `الحل: u = ${v} - ${a * t} = ${calculatedValue.toFixed(4)} م/ث` : `Solve: u = ${v} - ${a * t} = ${calculatedValue.toFixed(4)} m/s`);
      } else if (solvingFor === "a") {
        if (t === 0) {
          showToast(
            isAr ? "الزمن لا يمكن أن يكون صفراً في حساب معدل التسارع!" : "Time cannot be zero when calculating acceleration rate!",
            isAr ? "تسارع لحظي لانهائي" : "Infinite Acceleration",
            "info"
          );
          return;
        }
        if (t < 0) {
          showToast(
            isAr ? "الزمن لا يمكن أن يكون سالباً!" : "Time cannot be negative!",
            isAr ? "خطأ زمني" : "Time Error",
            "info"
          );
          return;
        }
        calculatedValue = (v - u) / t;
        formulaStr = "a = (v - u) / t";
        steps.push(isAr ? `المعادلة: a = (v - u) / t` : `Formula: a = (v - u) / t`);
        steps.push(isAr ? `التعويض: a = (${v} - ${u}) / ${t}` : `Substitute: a = (${v} - ${u}) / ${t}`);
        steps.push(isAr ? `الحل: a = ${v - u} / ${t} = ${calculatedValue.toFixed(4)} م/ث²` : `Solve: a = ${v - u} / ${t} = ${calculatedValue.toFixed(4)} m/s²`);
      } else if (solvingFor === "t") {
        if (a === 0) {
          showToast(
            isAr ? "التسارع صفر (سرعة ثابتة)، لا يوجد تسارع لحساب الزمن!" : "Acceleration is zero (constant velocity), cannot solve for elapsed time with this equation!",
            isAr ? "انعدام التسارع" : "Zero Acceleration",
            "info"
          );
          return;
        }
        calculatedValue = (v - u) / a;
        formulaStr = "t = (v - u) / a";
        steps.push(isAr ? `المعادلة: t = (v - u) / a` : `Formula: t = (v - u) / a`);
        steps.push(isAr ? `التعويض: t = (${v} - ${u}) / ${a}` : `Substitute: t = (${v} - ${u}) / ${a}`);
        steps.push(isAr ? `الحل: t = ${v - u} / ${a} = ${calculatedValue.toFixed(4)} ثانية` : `Solve: t = ${v - u} / ${a} = ${calculatedValue.toFixed(4)} seconds`);
        if (calculatedValue < 0) {
          steps.push(isAr ? `تنبيه: الزمن الناتج سالب، يرجى التحقق من توافق اتجاهات السرعة والتسارع!` : `Warning: Negative time suggests inconsistent velocity vectors and acceleration direction!`);
        }
      }
    } else if (selectedType === "gravity") {
      const G = 6.6743e-11;
      const { F, m1, m2, r } = inputs;
      
      if (m1 < 0 || m2 < 0) {
        showToast(
          isAr ? "الكتلة السلبية مستحيلة في الميكانيكا الكلاسيكية!" : "Negative mass is impossible in classical mechanics!",
          isAr ? "حالة شاذة" : "Anomaly Detected",
          "info"
        );
        return;
      }
      if (r <= 0) {
        showToast(
          isAr ? "المسافة الفاصلة (r) يجب أن تكون أكبر من الصفر تجنباً للتصادم المركزي والانفجار اللانهائي!" : "Separation distance (r) must be strictly greater than zero to avoid singularity!",
          isAr ? "انفجار متفرد" : "Singularity Warning",
          "info"
        );
        return;
      }

      if (solvingFor === "F") {
        calculatedValue = G * ((m1 * m2) / Math.pow(r, 2));
        formulaStr = "F = G * (m1 * m2) / r²";
        steps.push(isAr ? `ثابت الجاذبية العام (G) = 6.6743 × 10⁻¹¹` : `Gravitational Constant (G) = 6.6743 × 10⁻¹¹ N·m²/kg²`);
        steps.push(isAr ? `المعادلة: F = G * (m1 * m2) / r²` : `Formula: F = G * (m1 * m2) / r²`);
        steps.push(isAr ? `التعويض: F = (6.6743e-11) * (${m1} * ${m2}) / (${r})²` : `Substitute: F = (6.6743e-11) * (${m1} * ${m2}) / (${r})²`);
        steps.push(isAr ? `حاصل ضرب الكتل: ${m1 * m2} كجم²` : `Mass product: ${m1 * m2} kg²`);
        steps.push(isAr ? `مربع المسافة: ${Math.pow(r, 2)} م²` : `Distance squared: ${Math.pow(r, 2)} m²`);
        steps.push(isAr ? `الحل: F = ${calculatedValue.toExponential(6)} نيوتن` : `Solve: F = ${calculatedValue.toExponential(6)} Newtons`);
      } else if (solvingFor === "r") {
        if (F <= 0) {
          showToast(
            isAr ? "قوة الجذب الجاذبة يجب أن تكون أكبر من الصفر لحساب المسافة الفاصلة!" : "Attractive gravitational force F must be strictly greater than zero to solve distance!",
            isAr ? "حظر التنافر الجاذب" : "Gravitational Repulsion Error",
            "info"
          );
          return;
        }
        calculatedValue = Math.sqrt((G * m1 * m2) / F);
        formulaStr = "r = √((G * m1 * m2) / F)";
        steps.push(isAr ? `المعادلة: r = √((G * m1 * m2) / F)` : `Formula: r = √((G * m1 * m2) / F)`);
        steps.push(isAr ? `التعويض: r = √((6.6743e-11 * ${m1} * ${m2}) / ${F})` : `Substitute: r = √((6.6743e-11 * ${m1} * ${m2}) / ${F})`);
        steps.push(isAr ? `الحل: r = ${calculatedValue.toFixed(4)} متر` : `Solve: r = ${calculatedValue.toFixed(4)} meters`);
      } else if (solvingFor === "m1") {
        if (m2 === 0) {
          showToast(
            isAr ? "الكتلة الثانية لا يمكن أن تكون صفراً!" : "Mass of second object cannot be zero!",
            isAr ? "قسمة على صفر" : "Division by Zero",
            "info"
          );
          return;
        }
        calculatedValue = (F * Math.pow(r, 2)) / (G * m2);
        formulaStr = "m1 = (F * r²) / (G * m2)";
        steps.push(isAr ? `المعادلة: m1 = (F * r²) / (G * m2)` : `Formula: m1 = (F * r²) / (G * m2)`);
        steps.push(isAr ? `التعويض: m1 = (${F} * ${r}²) / (6.6743e-11 * ${m2})` : `Substitute: m1 = (${F} * ${r}²) / (6.6743e-11 * ${m2})`);
        steps.push(isAr ? `الحل: m1 = ${calculatedValue.toExponential(6)} كجم` : `Solve: m1 = ${calculatedValue.toExponential(6)} kg`);
      }
    } else if (selectedType === "energy-ke") {
      const { ke, m, v } = inputs;
      if (m <= 0) {
        showToast(
          isAr ? "كتلة الجسم يجب أن تكون أكبر من الصفر!" : "Mass must be strictly greater than zero!",
          isAr ? "خطأ في الكتلة" : "Invalid Mass",
          "info"
        );
        return;
      }

      if (solvingFor === "ke") {
        calculatedValue = 0.5 * m * Math.pow(v, 2);
        formulaStr = "KE = 0.5 * m * v²";
        steps.push(isAr ? `المعادلة: KE = 0.5 * m * v²` : `Formula: KE = 0.5 * m * v²`);
        steps.push(isAr ? `التعويض: KE = 0.5 * ${m} * (${v})²` : `Substitute: KE = 0.5 * ${m} * (${v})²`);
        steps.push(isAr ? `الحل: KE = 0.5 * ${m} * ${Math.pow(v, 2)} = ${calculatedValue.toFixed(4)} جول` : `Solve: KE = 0.5 * ${m} * ${Math.pow(v, 2)} = ${calculatedValue.toFixed(4)} Joules`);
      } else if (solvingFor === "m") {
        if (v === 0) {
          showToast(
            isAr ? "الجسم ساكن تماماً (سرعته صفر)، لا يمكن استنتاج كتلته من طاقته الحركية الصفرية!" : "Object is completely stationary (v = 0), cannot deduce mass from zero kinetic energy!",
            isAr ? "جمود مطلق" : "Inertial Limit",
            "info"
          );
          return;
        }
        if (ke < 0) {
          showToast(
            isAr ? "الطاقة الحركية لا يمكن أن تكون قيمة سالبة!" : "Kinetic energy cannot be negative!",
            isAr ? "طاقة سالبة مرفوضة" : "Invalid Energy",
            "info"
          );
          return;
        }
        calculatedValue = (2 * ke) / Math.pow(v, 2);
        formulaStr = "m = (2 * KE) / v²";
        steps.push(isAr ? `المعادلة: m = (2 * KE) / v²` : `Formula: m = (2 * KE) / v²`);
        steps.push(isAr ? `التعويض: m = (2 * ${ke}) / (${v})²` : `Substitute: m = (2 * ${ke}) / (${v})²`);
        steps.push(isAr ? `الحل: m = ${2 * ke} / ${Math.pow(v, 2)} = ${calculatedValue.toFixed(4)} كجم` : `Solve: m = ${2 * ke} / ${Math.pow(v, 2)} = ${calculatedValue.toFixed(4)} kg`);
      } else if (solvingFor === "v") {
        if (ke < 0) {
          showToast(
            isAr ? "الطاقة الحركية لا يمكن أن تكون سالبة للسرعة الحقيقية!" : "Kinetic energy cannot be negative for real-numbered velocity!",
            isAr ? "طاقة وهمية" : "Imaginary State",
            "info"
          );
          return;
        }
        calculatedValue = Math.sqrt((2 * ke) / m);
        formulaStr = "v = √((2 * KE) / m)";
        steps.push(isAr ? `المعادلة: v = √((2 * KE) / m)` : `Formula: v = √((2 * KE) / m)`);
        steps.push(isAr ? `التعويض: v = √((2 * ${ke}) / ${m})` : `Substitute: v = √((2 * ${ke}) / ${m})`);
        steps.push(isAr ? `الحل: v = ${calculatedValue.toFixed(4)} م/ث` : `Solve: v = ${calculatedValue.toFixed(4)} m/s`);
      }
    } else if (selectedType === "energy-pe") {
      const { pe, m, g, h } = inputs;
      if (m <= 0) {
        showToast(
          isAr ? "الكتلة يجب أن تكون أكبر من الصفر!" : "Mass must be positive!",
          isAr ? "خطأ بالكتلة" : "Mass Error",
          "info"
        );
        return;
      }
      if (g === 0) {
        showToast(
          isAr ? "عجلة الجاذبية لا يمكن أن تكون صفراً (حالة انعدام وزن مطلقة لا تخزن طاقة وضع)!" : "Acceleration due to gravity is zero (weightlessness stores no potential energy)!",
          isAr ? "انعدام الجاذبية" : "Zero Gravity",
          "info"
        );
        return;
      }

      if (solvingFor === "pe") {
        calculatedValue = m * g * h;
        formulaStr = "PE = m * g * h";
        steps.push(isAr ? `المعادلة: PE = m * g * h` : `Formula: PE = m * g * h`);
        steps.push(isAr ? `التعويض: PE = ${m} * ${g} * ${h}` : `Substitute: PE = ${m} kg * ${g} m/s² * ${h} meters`);
        steps.push(isAr ? `الحل: PE = ${calculatedValue.toFixed(4)} جول` : `Solve: PE = ${calculatedValue.toFixed(4)} Joules`);
      } else if (solvingFor === "m") {
        if (h === 0) {
          showToast(
            isAr ? "الارتفاع صفر (مستوى الإسناد الأرضي)، لا يمكن حساب الكتلة من طاقة وضع منعدمة!" : "Height is zero (ground reference level), cannot solve for mass from zero potential energy!",
            isAr ? "على خط المرجع" : "Reference Boundary",
            "info"
          );
          return;
        }
        calculatedValue = pe / (g * h);
        formulaStr = "m = PE / (g * h)";
        steps.push(isAr ? `المعادلة: m = PE / (g * h)` : `Formula: m = PE / (g * h)`);
        steps.push(isAr ? `التعويض: m = ${pe} / (${g} * ${h})` : `Substitute: m = ${pe} / (${g} * ${h})`);
        steps.push(isAr ? `الحل: m = ${calculatedValue.toFixed(4)} كجم` : `Solve: m = ${calculatedValue.toFixed(4)} kg`);
      } else if (solvingFor === "h") {
        calculatedValue = pe / (m * g);
        formulaStr = "h = PE / (m * g)";
        steps.push(isAr ? `المعادلة: h = PE / (m * g)` : `Formula: h = PE / (m * g)`);
        steps.push(isAr ? `التعويض: h = ${pe} / (${m} * ${g})` : `Substitute: h = ${pe} / (${m} * ${g})`);
        steps.push(isAr ? `الحل: h = ${calculatedValue.toFixed(4)} متر` : `Solve: h = ${calculatedValue.toFixed(4)} meters`);
      }
    } else if (selectedType === "einstein-relativity") {
      const { E, m, c } = inputs;
      if (m < 0) {
        showToast(
          isAr ? "الكتلة لا يمكن أن تكون سالبة في تكافؤ أينشتاين!" : "Mass cannot be negative in Einstein Equivalence!",
          isAr ? "مخالفة نسبية" : "Relativistic Anomaly",
          "info"
        );
        return;
      }
      if (c <= 0) {
        showToast(
          isAr ? "سرعة الضوء الكونية يجب أن تكون قيمة موجبة حقيقية!" : "Universal speed of light c must be strictly positive!",
          isAr ? "ثابت الكون مشوه" : "Cosmic Constant distorted",
          "info"
        );
        return;
      }

      if (solvingFor === "E") {
        calculatedValue = m * Math.pow(c, 2);
        formulaStr = "E = m * c²";
        steps.push(isAr ? `سرعة الضوء الثابتة (c) = ${c} م/ث` : `Speed of Light (c) = ${c} m/s`);
        steps.push(isAr ? `المعادلة: E = m * c²` : `Formula: E = m * c²`);
        steps.push(isAr ? `التعويض: E = ${m} * (${c})²` : `Substitute: E = ${m} kg * (${c})²`);
        steps.push(isAr ? `مربع سرعة الضوء: ${Math.pow(c, 2).toExponential(4)}` : `c² (squared speed of light) = ${Math.pow(c, 2).toExponential(4)} m²/s²`);
        steps.push(isAr ? `الحل: E = ${calculatedValue.toExponential(6)} جول` : `Solve: E = ${calculatedValue.toExponential(6)} Joules`);
      } else if (solvingFor === "m") {
        if (E < 0) {
          showToast(
            isAr ? "طاقة السكون لا يمكن أن تكون قيمة سالبة!" : "Rest energy cannot be negative!",
            isAr ? "خطأ طاقة" : "Energy Error",
            "info"
          );
          return;
        }
        calculatedValue = E / Math.pow(c, 2);
        formulaStr = "m = E / c²";
        steps.push(isAr ? `المعادلة: m = E / c²` : `Formula: m = E / c²`);
        steps.push(isAr ? `التعويض: m = ${E} / (${c})²` : `Substitute: m = ${E} / (${c})²`);
        steps.push(isAr ? `الحل: m = ${calculatedValue.toExponential(6)} كجم` : `Solve: m = ${calculatedValue.toExponential(6)} kg`);
      }
    } else if (selectedType === "wave-speed") {
      const { v, f, lambda } = inputs;
      
      if (solvingFor === "v") {
        if (f <= 0 || lambda <= 0) {
          showToast(
            isAr ? "التردد والطول الموجي يجب أن تكون قيم أكبر من الصفر!" : "Frequency and Wavelength must be strictly positive!",
            isAr ? "موجة وهمية" : "Invalid Wave Property",
            "info"
          );
          return;
        }
        calculatedValue = f * lambda;
        formulaStr = "v = f * λ";
        steps.push(isAr ? `المعادلة: v = f * λ` : `Formula: v = f * λ`);
        steps.push(isAr ? `التعويض: v = ${f} هرتز * ${lambda} متر` : `Substitute: v = ${f} Hz * ${lambda} meters`);
        steps.push(isAr ? `الحل: v = ${calculatedValue.toFixed(4)} م/ث` : `Solve: v = ${calculatedValue.toFixed(4)} m/s`);
      } else if (solvingFor === "f") {
        if (lambda <= 0) {
          showToast(
            isAr ? "الطول الموجي λ يجب أن يكون أكبر من الصفر لتفادي القسمة على صفر!" : "Wavelength λ must be strictly greater than zero!",
            isAr ? "طول موجي صفري" : "Zero Wavelength",
            "info"
          );
          return;
        }
        calculatedValue = v / lambda;
        formulaStr = "f = v / λ";
        steps.push(isAr ? `المعادلة: f = v / λ` : `Formula: f = v / λ`);
        steps.push(isAr ? `التعويض: f = ${v} / ${lambda}` : `Substitute: f = ${v} / ${lambda}`);
        steps.push(isAr ? `الحل: f = ${calculatedValue.toFixed(4)} هرتز` : `Solve: f = ${calculatedValue.toFixed(4)} Hz`);
      } else if (solvingFor === "lambda") {
        if (f <= 0) {
          showToast(
            isAr ? "التردد f يجب أن يكون أكبر من الصفر لتفادي القسمة على صفر!" : "Frequency f must be strictly greater than zero!",
            isAr ? "تردد غير مدعوم" : "Zero Frequency",
            "info"
          );
          return;
        }
        calculatedValue = v / f;
        formulaStr = "λ = v / f";
        steps.push(isAr ? `المعادلة: λ = v / f` : `Formula: λ = v / f`);
        steps.push(isAr ? `التعويض: λ = ${v} / ${f}` : `Substitute: λ = ${v} / ${f}`);
        steps.push(isAr ? `الحل: λ = ${calculatedValue.toFixed(4)} متر` : `Solve: λ = ${calculatedValue.toFixed(4)} meters`);
      }
    }

    const matchedUnit = variables.find((v) => v.symbol === solvingFor)?.unit || "";
    const finalFormatted = Math.abs(calculatedValue) > 1e6 || Math.abs(calculatedValue) < 1e-4
      ? calculatedValue.toExponential(5)
      : calculatedValue.toFixed(5);

    setResult({
      value: finalFormatted,
      unit: matchedUnit,
      formulaUsed: formulaStr,
      steps
    });

    // Save to calculation logs history in localStorage
    try {
      const typeLabel = selectedType === "gravity" ? "Newtonian Gravity Solver" :
                        selectedType === "motion-basic" ? "Basic Motion Solver" :
                        selectedType === "motion-accel" ? "Acceleration Motion Solver" :
                        selectedType === "energy-ke" ? "Kinetic Energy Solver" :
                        selectedType === "energy-pe" ? "Potential Energy Solver" :
                        selectedType === "einstein-relativity" ? "Einstein Mass-Energy equivalence" :
                        selectedType === "wave-speed" ? "Wave Wavelength & Frequency" : "Physics Solver";

      const logInputs = variables
        .filter((v) => v.symbol !== solvingFor)
        .map((v) => ({
          symbol: v.symbol,
          name: v.name,
          value: v.value,
          unit: v.unit
        }));

      const newLog = {
        id: "calc_" + Date.now(),
        calcType: selectedType,
        typeName: typeLabel,
        solvedVariable: variables.find((v) => v.symbol === solvingFor)?.name || "",
        solvedSymbol: solvingFor,
        inputs: logInputs,
        result: finalFormatted,
        unit: matchedUnit,
        formula: formulaStr,
        steps: steps,
        timestamp: new Date().toISOString()
      };

      const existingLogsRaw = localStorage.getItem("hagar_calc_logs");
      const existingLogs = existingLogsRaw ? JSON.parse(existingLogsRaw) : [];
      const updatedLogs = [newLog, ...existingLogs].slice(0, 50); // limit to last 50
      localStorage.setItem("hagar_calc_logs", JSON.stringify(updatedLogs));

      // Trigger user stats increments
      const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      stats.totalCalculations = (stats.totalCalculations || 0) + 1;
      localStorage.setItem("hagar_user_stats", JSON.stringify(stats));

      // Increment the Daily Physics Streak
      incrementPhysicsStreak();

      setIsSaved(true);

      const toastTitle = 
        lang === "ar" ? "📊 تم الحفظ بنجاح" :
        lang === "ku_ba" ? "📊 پاراستن ب سەرکەفتي" :
        lang === "ku_so" ? "📊 پاشەکەوتکردن بە سەرکەوتوویی" :
        "📊 Saved Successfully";
        
      const toastMsg = 
        lang === "ar" ? `تم حفظ العملية الحسابية (${typeLabel}) في السجل!` :
        lang === "ku_ba" ? `حسابات هاتە پاراستن ل سەرجەمێ دا!` :
        lang === "ku_so" ? `حیساباتەکە لە مێژوودا پاشەکەوت کرا!` :
        `Calculation (${typeLabel}) saved to history!`;

      triggerHaptic(hapticPresets.success);
      showToast(toastMsg, toastTitle, "success");

      // Dispatch global events
      window.dispatchEvent(new Event("hagar_calc_logs_updated"));
      window.dispatchEvent(new Event("hagar_stats_updated"));

      // Dispatch quest progress event
      window.dispatchEvent(
        new CustomEvent("hagar_quest_progress", {
          detail: {
            type: selectedType === "motion-basic" && solvingFor === "v" ? "calc_velocity" : "any_calc",
            module: selectedType
          }
        })
      );
    } catch (e) {
      console.error("Error saving calc history log:", e);
    }
  };

  const handleScenarioChange = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    if (!scenarioId) return;

    const scenario = COSMIC_SCENARIOS.find((s) => s.id === scenarioId);
    if (!scenario) return;

    triggerHaptic(hapticPresets.light);

    const scenarioVars = scenario.variables;

    loadedScenarioValuesRef.current = {
      solvingFor: scenario.solvingFor,
      variables: scenarioVars
    };

    if (selectedType !== scenario.calcType) {
      setSelectedType(scenario.calcType);
    } else {
      let initialVars = getDefaultVarsForType(scenario.calcType, lang);
      initialVars = initialVars.map((v) => {
        const found = scenarioVars.find((sv) => sv.symbol === v.symbol);
        return found ? { ...v, value: found.value } : v;
      });
      setVariables(initialVars);
      setSolvingFor(scenario.solvingFor);
      loadedScenarioValuesRef.current = null;
    }
    setResult(null);
  };

  const activeScenario = COSMIC_SCENARIOS.find((s) => s.id === selectedScenarioId);

  const getGroupedScenarios = () => {
    return [
      {
        label: lang === "ar" ? "🪐 معادلات الحركة والسرعة الكلاسيكية" : "🪐 Classical Kinematics & Speed",
        scenarios: COSMIC_SCENARIOS.filter(s => s.calcType === "motion-basic" || s.calcType === "motion-accel")
      },
      {
        label: lang === "ar" ? "🌌 الجذب الكوني والميكانيكا السماوية" : "🌌 Celestial Mechanics & Gravitation",
        scenarios: COSMIC_SCENARIOS.filter(s => s.calcType === "gravity")
      },
      {
        label: lang === "ar" ? "⚡ طاقة الحركة وطاقة الوضع الأرضية" : "⚡ Kinetic & Potential Energy",
        scenarios: COSMIC_SCENARIOS.filter(s => s.calcType === "energy-ke" || s.calcType === "energy-pe")
      },
      {
        label: lang === "ar" ? "⚛️ الفيزياء النسبية ومعادلات أينشتاين" : "⚛️ Relativistic Physics & Einstein Equivalence",
        scenarios: COSMIC_SCENARIOS.filter(s => s.calcType === "einstein-relativity")
      },
      {
        label: lang === "ar" ? "🎵 سرعة وانتشار الموجات والتردد" : "🎵 Wave Propagation & Acoustics",
        scenarios: COSMIC_SCENARIOS.filter(s => s.calcType === "wave-speed")
      }
    ];
  };

  const handlePreset = (presetType: string) => {
    if (presetType === "earth-gravity") {
      handleScenarioChange("scen-gravity-human");
    } else if (presetType === "car-trip") {
      handleScenarioChange("scen-car-accel");
    } else if (presetType === "uranium-energy") {
      handleScenarioChange("scen-uranium-rel");
    }
  };

  const equationsList = [
    { id: "motion-basic", label: getTranslatedSystemLabel("motion-basic", lang), eq: "v = d / t" },
    { id: "motion-accel", label: getTranslatedSystemLabel("motion-accel", lang), eq: "v = u + at" },
    { id: "gravity", label: getTranslatedSystemLabel("gravity", lang), eq: "F = G(m₁m₂)/r²" },
    { id: "energy-ke", label: getTranslatedSystemLabel("energy-ke", lang), eq: "KE = ½mv²" },
    { id: "energy-pe", label: getTranslatedSystemLabel("energy-pe", lang), eq: "PE = mgh" },
    { id: "einstein-relativity", label: getTranslatedSystemLabel("einstein-relativity", lang), eq: "E = mc²" },
    { id: "wave-speed", label: getTranslatedSystemLabel("wave-speed", lang), eq: "v = f λ" }
  ];

  const alignsRight = lang === "ar";

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 w-full" id="physics-calculator" style={{ direction: alignsRight ? "rtl" : "ltr" }}>
      {/* Sidebar: Equation Picker */}
      <div className="w-full lg:col-span-4 space-y-4">
        <h3 className="text-md font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Calculator className="w-4 h-4 text-cyan-400" />
          <span>{t.calcEquationSystems}</span>
        </h3>
        <div className="space-y-2 text-left">
          {equationsList.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id as CalculatorType)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all flex justify-between items-center ${
                selectedType === type.id
                  ? "bg-cyan-950/40 border-cyan-500/50 text-white shadow-lg shadow-cyan-500/5"
                  : "bg-slate-900/20 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700/80"
              }`}
            >
              <div>
                <div className="text-xs font-semibold font-display">{type.label}</div>
                <div className="text-[10px] text-cyan-400/80 font-mono mt-0.5">{type.eq}</div>
              </div>
              {selectedType === type.id && <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />}
            </button>
          ))}
        </div>

        {/* Dynamic Presets */}
        <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/60 text-left">
          <div className="text-xs font-semibold text-slate-400 mb-2">{t.calcCosmicPresets}</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => handlePreset("earth-gravity")}
              className="text-[10px] px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-md border border-slate-800 transition-all font-mono"
            >
              {t.calcEarthGravity70}
            </button>
            <button
              onClick={() => handlePreset("car-trip")}
              className="text-[10px] px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-md border border-slate-800 transition-all font-mono"
            >
              {t.calcCarTrip120}
            </button>
            <button
              onClick={() => handlePreset("uranium-energy")}
              className="text-[10px] px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-md border border-slate-800 transition-all font-mono"
            >
              {t.calcUraniumEnergy}
            </button>
          </div>
        </div>
      </div>

      {/* Main Solver Panel */}
      <div className="w-full lg:col-span-8 cosmic-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between text-left">
        
        {/* Equations Library & Dynamic Cosmic Scenarios */}
        <div className="mb-6 p-5 bg-gradient-to-b from-slate-900/45 to-slate-950/45 rounded-2xl border border-slate-800/80 relative overflow-hidden" style={{ direction: alignsRight ? "rtl" : "ltr" }}>
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800/60 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-cyan-950/50 rounded-lg border border-cyan-500/20 text-cyan-400">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div className={alignsRight ? "text-right" : "text-left"}>
                <h4 className="text-sm font-display font-semibold text-white">
                  {lang === "ar" ? "مكتبة النماذج والمعادلات الكونية الجاهزة" : "Cosmic Physics Scenarios & Equations Library"}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {lang === "ar" ? "اختر تجربة أو نموذجاً حقيقياً لملء حقول المعطيات والحل الفوري" : "Choose a real-world scenario to auto-fill variables and perform calculations"}
                </p>
              </div>
            </div>
            
            <span className="text-[9px] font-mono font-semibold px-2 py-0.5 bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 rounded-md">
              {lang === "ar" ? "مكتبة حِجر" : "HAGAR LIBRARY"}
            </span>
          </div>

          <div className="flex flex-col md:grid md:grid-cols-12 gap-4">
            <div className="w-full md:col-span-5 text-left">
              <label className={`block text-xs font-medium text-slate-400 mb-1.5 ${alignsRight ? "text-right" : "text-left"}`}>
                {lang === "ar" ? "⚡ اختر نموذجاً فيزيائياً جاهزاً:" : "⚡ Select a physical scenario:"}
              </label>
              <select
                value={selectedScenarioId}
                onChange={(e) => handleScenarioChange(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2.5 focus:border-cyan-500 focus:outline-none transition-all cursor-pointer font-sans"
              >
                <option value="">
                  {lang === "ar" ? "-- اختر تجربة أو نموذج كوني جاهز --" : "-- Select a cosmic scenario --"}
                </option>
                {getGroupedScenarios().map((group, gIdx) => (
                  <optgroup key={gIdx} label={group.label} className="bg-slate-950 text-cyan-400 font-semibold font-display">
                    {group.scenarios.map((scen) => (
                      <option key={scen.id} value={scen.id} className="text-slate-300 font-normal">
                        {lang === "ar" ? scen.title.ar : scen.title.en}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className={`w-full md:col-span-7 bg-slate-950/60 rounded-xl border border-slate-800/40 p-3.5 flex flex-col justify-center min-h-[75px] ${alignsRight ? "text-right" : "text-left"}`}>
              {activeScenario ? (
                <div>
                  <div className={`text-[10px] font-mono text-cyan-400 font-semibold mb-1 flex items-center gap-1.5 ${alignsRight ? "flex-row-reverse" : "flex-row"}`}>
                    <span>{lang === "ar" ? "📌 سيناريو معتمد:" : "📌 Selected Scenario:"}</span>
                    <span className="px-1.5 py-0.5 bg-cyan-950 text-cyan-400 rounded border border-cyan-500/10 text-[9px]">
                      {getTranslatedSystemLabel(activeScenario.calcType, lang)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {lang === "ar" ? activeScenario.description.ar : activeScenario.description.en}
                  </p>
                </div>
              ) : (
                <div className="text-center text-slate-500 text-xs py-2">
                  {lang === "ar" 
                    ? "💡 اختر نموذجاً من القائمة لمشاهدة التفاصيل الفيزيائية العميقة وتجربته تلقائياً." 
                    : "💡 Choose a model from the list to explore its deep physical properties and experiment with it."}
                </div>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={calculate} className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <h3 className="text-lg font-display font-medium text-white">
                {t.calcSolveFor}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {t.calcSolveForDesc}
              </p>
            </div>

            {/* Target Select */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">{t.calcTarget}</span>
              <select
                value={solvingFor}
                onChange={(e) => {
                  setSolvingFor(e.target.value);
                  setResult(null);
                }}
                className="bg-slate-950 border border-slate-800 text-cyan-400 text-xs rounded-lg px-2.5 py-1.5 focus:border-cyan-500 focus:outline-none font-mono"
              >
                {variables.map((v) => (
                  <option key={v.symbol} value={v.symbol}>
                    {v.name} ({v.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Form Fields for Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {variables.map((v) => {
              const isTarget = v.symbol === solvingFor;
              return (
                <div
                  key={v.symbol}
                  className={`p-4 rounded-xl border transition-all relative ${
                    isTarget
                      ? "bg-cyan-950/15 border-cyan-500/20"
                      : "bg-slate-900/30 border-slate-800"
                  }`}
                >
                  <label className="block text-xs font-medium text-slate-300 mb-1.5 flex justify-between items-center relative">
                    <span className="flex items-center gap-1.5">
                      <span>{v.name}</span>
                      
                      {/* Tips & Tricks Icon Button Trigger */}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveTipSymbol(v.symbol)}
                        onMouseLeave={() => setActiveTipSymbol(null)}
                        className="text-amber-400 hover:text-amber-300 transition-colors p-0.5 rounded cursor-help"
                        title={lang === "ar" ? "نصائح وحيل فيزيائية" : "Physics Tips & Tricks"}
                      >
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      </button>
                    </span>
                    
                    <span className="text-cyan-400 font-mono">[{v.unit}]</span>

                    {/* Localized Floating Tooltip Panel */}
                    {activeTipSymbol === v.symbol && (
                      <div className="absolute bottom-6 left-0 right-0 z-50 bg-slate-950/95 border border-amber-500/40 p-3 rounded-xl shadow-2xl text-[10.5px] text-slate-100 font-sans leading-relaxed backdrop-blur-md animate-fade-in text-left">
                        <div className="text-amber-400 font-bold mb-1.5 flex items-center gap-1.5 font-mono">
                          <span>💡</span>
                          <span>
                            {lang === "ar" ? "نصيحة علمية كوجنتية" : 
                             lang === "ku_ba" ? "ئامۆژگارییا فیزیاوی" : 
                             lang === "ku_so" ? "ئامۆژگاری فیزیایی" : "Cosmic Physics Tip"}
                          </span>
                        </div>
                        <p className="font-sans font-medium text-[11px] leading-relaxed">
                          {tipsAndTricks[v.symbol]?.[lang] || tipsAndTricks[v.symbol]?.["en"]}
                        </p>
                      </div>
                    )}
                  </label>

                  <div className="relative">
                    <input
                      type="text"
                      disabled={isTarget}
                      value={isTarget ? t.calcPlaceholderCalculating : v.value}
                      onChange={(e) => handleInputChange(v.symbol, e.target.value)}
                      placeholder={isTarget ? t.calcPlaceholderCalculateThis : v.placeholder}
                      className={`w-full bg-slate-950 border text-xs rounded-lg px-3.5 py-2.5 font-mono text-white focus:outline-none ${
                        isTarget
                          ? "border-cyan-500/30 text-cyan-400 opacity-60 cursor-not-allowed"
                          : "border-slate-800 focus:border-cyan-500"
                      }`}
                    />
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 flex items-start gap-1">
                    <HelpCircle className="w-3 h-3 text-slate-500 shrink-0 mt-0.5" />
                    <span>{v.description}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Solve Button */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 py-3 px-6 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium font-display rounded-xl shadow-lg shadow-cyan-500/10 active:scale-98 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 animate-spin" style={{ animationDuration: "10s" }} />
              <span>{t.calcBtnPerform}</span>
            </button>
          </div>
        </form>

        {/* Results output section */}
        {result && (
          <div className="mt-8 p-5 bg-cyan-950/10 border border-cyan-500/20 rounded-xl space-y-4">
            <div className="flex items-center justify-between border-b border-cyan-500/10 pb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                <CornerDownRight className="w-4 h-4" /> {t.calcOutcome}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {t.calcFormula}: <strong className="text-white">{result.formulaUsed}</strong>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-baseline gap-2">
              <div className="text-4xl font-mono font-bold text-white tracking-tight">
                {result.value}
              </div>
              <div className="text-lg font-mono text-cyan-400 font-medium">
                {result.unit}
              </div>
            </div>

            {/* Stepped working process */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
              <div className="text-[10px] text-slate-400 font-mono uppercase">{t.calcWorkingSteps}</div>
              <ul className="space-y-1 text-xs font-mono text-slate-300">
                {result.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                    <span className="text-cyan-500">→</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Save to History and Navigation Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3.5 border-t border-slate-850">
              <span className="text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
                <span>✓</span>
                <span>
                  {lang === "ar" ? "تم الحفظ في السجل" :
                   lang === "ku_ba" ? "د سەرجەمی دا هاتە پاراستن" :
                   lang === "ku_so" ? "لە مێژوودا پاشەکەوت کرا" :
                   "Saved to History"}
                </span>
              </span>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("calculator-history")}
                  className="py-1.5 px-3.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
                >
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>
                    {lang === "ar" ? "عرض سجل الحسابات" :
                     lang === "ku_ba" ? "نیشاندانا سەرجەمێ حساباتان" :
                     lang === "ku_so" ? "بینینی مێژووی حیسابات" :
                     "View Calculation History"}
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Causing/Governing Physics Equations Section */}
      {causingEquationsData[selectedType] && (
        <div className="col-span-12 mt-4 space-y-6">
          <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 bg-slate-900/10 text-left relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-cyan-950/40 rounded-xl border border-cyan-500/20 text-cyan-400">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-md sm:text-lg font-display font-semibold text-white">
                    {lang === "ar" 
                      ? "المعادلات الفيزيائية المسببة والقوانين الحاكمة" 
                      : "Governing Physics Equations & Cause-and-Effect"}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {lang === "ar"
                      ? "استكشف العلاقات السببية الحتمية والمفاهيم الكونية التي تسببت في صياغة هذا القانون."
                      : "Explore the ultimate physical causes, conditions, and constants that govern this system."}
                  </p>
                </div>
              </div>
              
              <span className="text-[10px] font-mono font-semibold px-2.5 py-1 bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 rounded-full select-none">
                {lang === "ar" ? "تحليل سببي" : "Causal Analysis"}
              </span>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Column: Equation & Concept */}
              <div className="md:col-span-5 space-y-4">
                <div className="bg-slate-950/70 rounded-xl border border-slate-800/60 p-5 flex flex-col items-center justify-center relative overflow-hidden min-h-[140px]">
                  <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-500 tracking-wider">
                    {lang === "ar" ? "الصيغة الرياضية" : "MATHEMATICAL FORMULA"}
                  </div>
                  <div className="text-2xl sm:text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 tracking-wide select-all text-center">
                    {causingEquationsData[selectedType].equation}
                  </div>
                  <div className="text-[10px] text-cyan-500/60 font-mono mt-2 text-center">
                    {lang === "ar" 
                      ? causingEquationsData[selectedType].title.ar 
                      : causingEquationsData[selectedType].title.en}
                  </div>
                </div>

                <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/40">
                  <div className="text-xs font-semibold text-cyan-400 mb-1.5 font-display">
                    {lang === "ar" ? "📌 المفهوم الفيزيائي العام:" : "📌 General Physical Concept:"}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {lang === "ar" 
                      ? causingEquationsData[selectedType].concept.ar 
                      : causingEquationsData[selectedType].concept.en}
                  </p>
                </div>
              </div>

              {/* Right Column: Cause & Effect Explanation + Variable Roles */}
              <div className="md:col-span-7 space-y-4">
                <div className="p-4 bg-indigo-950/10 border border-indigo-500/10 rounded-xl">
                  <div className="text-xs font-semibold text-indigo-400 mb-1.5 font-display flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lang === "ar" ? "العلاقة السببية الحاكمة (السبب والنتيجة):" : "The Governing Causal Relationship:"}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed font-sans">
                    {lang === "ar" 
                      ? causingEquationsData[selectedType].causeAndEffect.ar 
                      : causingEquationsData[selectedType].causeAndEffect.en}
                  </p>
                </div>

                {/* Variable Causal Analysis Table */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-400 font-display">
                    {lang === "ar" ? "🔍 الدور السببي للمتغيرات والمعاملات:" : "🔍 Causal Roles of Variables & Factors:"}
                  </div>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {causingEquationsData[selectedType].factors.map((factor, idx) => (
                      <div key={idx} className="p-3 bg-slate-950/50 rounded-lg border border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-md bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 flex items-center justify-center font-mono font-bold text-xs select-none">
                            {factor.symbol}
                          </span>
                          <span className="text-xs font-bold text-white">
                            {lang === "ar" ? factor.role.ar : factor.role.en}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 max-w-sm">
                          {lang === "ar" ? factor.desc.ar : factor.desc.en}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
