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
import { logWalletTransaction } from "../types";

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

// Dynamic Everyday Physics Questions Generator to produce 500+ questions
function generateEverydayQuestions(): Question[] {
  const list: Question[] = [];
  let id = 1;

  // Let's first add highly polished curated static everyday physics questions
  const curated: Question[] = [
    {
      id: id++,
      category: {
        en: "Everyday Physics",
        ar: "الفيزياء اليومية",
        ku_ba: "فیزیایا رۆژانە",
        ku_so: "فیزیای ڕۆژانە"
      },
      question: {
        en: "Why does ice float on water?",
        ar: "لماذا يطفو الجليد فوق سطح الماء؟",
        ku_ba: "بۆچی سەھۆل ل سەر ئاڤێ دحەویت؟",
        ku_so: "بۆچی سەهۆڵ لەسەر ئاو دەکەوێت؟"
      },
      options: {
        en: [
          "Ice has lower density than liquid water",
          "Ice is colder than liquid water",
          "Ice absorbs air bubbles",
          "Water molecules contract when freezing"
        ],
        ar: [
          "كثافة الجليد أقل من كثافة الماء السائل",
          "الجليد أبرد من الماء السائل",
          "الجليد يمتص فقاعات الهواء",
          "جزيئات الماء تنكمش عند التجمد"
        ],
        ku_ba: [
          "چڕیا سەھۆلێ کێمترە ژ چڕیا ئاڤێ",
          "سەهۆل ساردترە ژ ئاڤێ",
          "سەهۆل پفکێن هەوایێ دکێشیت",
          "جزيئاتێن ئاڤێ دتەزن دەمێ دبنە سەهۆل"
        ],
        ku_so: [
          "چڕی سەهۆڵ کەمترە لە چڕی ئاوی شل",
          "سەهۆڵ ساردترە لە ئاوی شل",
          "سەهۆڵ بڵقەکانی هەوا هەڵدەمژێت",
          "گۆردیلەکانی ئاو گرژ دەبنەوە لە کاتی بەستندا"
        ]
      },
      correctIdx: 0,
      explanation: {
        en: "Water expands when it freezes, making ice less dense than liquid water, which causes it to float.",
        ar: "يتمدد الماء عندما يتجمد بسبب الرابطة الهيدروجينية، مما يجعل كثافة الجليد أقل من الماء السائل، وبالتالي يطفو فوقه.",
        ku_ba: "ئاڤ زێدە دبیت دەمێ دتەزیت، ئەڤە دبيته ئەگەر چڕیا سەھۆلێ کێمتر بيت ژ ئاڤێ.",
        ku_so: "او فراوان دەبێت کاتێک دەیبەستێت، ئەمەش وادەکات چڕی سەهۆڵ کەمتر بێت لە ئاوی شل، هەر بۆیە دەکەوێتە سەر ئاو."
      }
    },
    {
      id: id++,
      category: {
        en: "Light & Color",
        ar: "الضوء والألوان",
        ku_ba: "رۆناهی و ڕەنگ",
        ku_so: "ڕووناکی و ڕەنگ"
      },
      question: {
        en: "What phenomenon causes a rainbow to form in the sky after rain?",
        ar: "ما الظاهرة التي تسبب تشكل قوس قزح في السماء بعد المطر؟",
        ku_ba: "کیش دیاردە دبيته ئەگەرێ دروستبوونا کەسکەسۆرێ ل عەسمانی؟",
        ku_so: "کام دیاردە دەبێتە هۆی دروستبوونی پەلکەزێڕینە لە ئاسماندا دوای باران?"
      },
      options: {
        en: [
          "Dispersion and reflection of light in water droplets",
          "Absorption of light by ozone layer",
          "Chemical reaction of clouds with dust",
          "Light polarization by gravitational fields"
        ],
        ar: [
          "تشتت وانعكاس الضوء داخل قطرات الماء",
          "امتصاص الضوء بواسطة طبقة الأوزون",
          "التفاعل الكيميائي للسحب مع الغبار",
          "استقطاب الضوء بفعل الجاذبية"
        ],
        ku_ba: [
          "پەقین و ڤەگەريانا ڕۆناهیێ د دلۆپێن ئاڤێ دا",
          "مژينا ڕۆناهیێ ژ لایێ چينی ئۆزۆنێ ڤە",
          "کارلێکرنا كيميایی يا عەوران دگەل توزێ",
          "جەمسەرگيريا ڕۆناهیێ ب کێشکرنێ"
        ],
        ku_so: [
          "بڵاوبوونەوە و ڕەنگدانەوەی ڕووناکی لەناو دڵۆپەکانی ئاودا",
          "هەڵمژینی ڕووناکی لەلایەن چینی ئۆزۆنەوە",
          "کارلێکی کیمیایی هەورەکان لەگەڵ تۆزدا",
          "جەمسەرگیری ڕووناکی بەهۆی هێزی کێشکردنەوە"
        ]
      },
      correctIdx: 0,
      explanation: {
        en: "Water droplets act as tiny prisms, refracting, reflecting, and dispersing sunlight into its component colors.",
        ar: "تعمل قطرات الماء كمنشورات زجاجية صغيرة، حيث تقوم بكسر وعكس وتشتيت ضوء الشمس إلى ألوانه الطيفية السبعة.",
        ku_ba: "دلۆپێن ئاڤێ وەک مەنشوور کار دکەن، ڕۆناهیێ اليكترۆنى دكەن بۆ ڕەنگێن وێ.",
        ku_so: "دڵۆپەکانی ئاو وەک مەنشووری بچووک کار دەکەن، ڕووناکی دەشکێننەوە و بڵاوی دەکەنەوە بۆ ڕەنگەکانی طيف."
      }
    }
  ];

  list.push(...curated);

  const totalTarget = 515; // Over 500 questions total
  let templateIndex = 0;
  
  while (list.length < totalTarget) {
    const v1 = (templateIndex % 20) + 2; 
    const v2 = (templateIndex % 15) + 3;
    const itemNum = list.length + 1;
    
    let q: Question;
    
    switch (templateIndex % 10) {
      case 0: {
        const dist = v1 * 15;
        const time = v2;
        const speed = Number((dist / time).toFixed(1));
        
        q = {
          id: itemNum,
          category: {
            en: "Everyday Motion",
            ar: "الحركة اليومية",
            ku_ba: "بزاڤا رۆژانە",
            ku_so: "جووڵەی ڕۆژانە"
          },
          question: {
            en: `If a bicycle travels ${dist} meters in ${time} seconds, what is its average speed? (Scenario #${itemNum})`,
            ar: `إذا قطعت دراجة مسافة ${dist} متراً خلال ${time} ثوانٍ، فما هي سرعتها المتوسطة؟ (سيناريو رقم ${itemNum})`,
            ku_ba: `ئەگهر پاسکەکەک مسافا ${dist} مەترا ببڕيت د ${time} چرکەیان دا، خێرایيا وێ یا ناڤنجی چەندە؟ (بزاڤا رقم ${itemNum})`,
            ku_so: `ئەگەر پاسکیلێک مەودای ${dist} مەتر ببڕێت لە ماوەی ${time} چرکەدا، خێرایی مامناوەندی چەندە؟ (حاڵەتی رقم ${itemNum})`
          },
          options: {
            en: [`${speed} m/s`, `${Number((speed + 2.5).toFixed(1))} m/s`, `${Number((speed * 1.5).toFixed(1))} m/s`, `${Number((speed - 1.2).toFixed(1))} m/s`],
            ar: [`${speed} م/ث`, `${Number((speed + 2.5).toFixed(1))} م/ث`, `${Number((speed * 1.5).toFixed(1))} م/ث`, `${Number((speed - 1.2).toFixed(1))} م/ث`],
            ku_ba: [`${speed} م/ث`, `${Number((speed + 2.5).toFixed(1))} م/ث`, `${Number((speed * 1.5).toFixed(1))} م/ث`, `${Number((speed - 1.2).toFixed(1))} م/ث`],
            ku_so: [`${speed} م/ث`, `${Number((speed + 2.5).toFixed(1))} م/ث`, `${Number((speed * 1.5).toFixed(1))} م/ث`, `${Number((speed - 1.2).toFixed(1))} م/ث`]
          },
          correctIdx: 0,
          explanation: {
            en: `Average speed is calculated by dividing total distance (${dist}m) by elapsed time (${time}s), resulting in ${speed} m/s.`,
            ar: `يتم حساب السرعة المتوسطة بقسمة المسافة الكلية (${dist} متر) على الزمن المستغرق (${time} ثانية)، والنتيجة هي ${speed} م/ث.`,
            ku_ba: `خێرایی تێتة حسابكرن ب دابەشكرنا مسافێ (${dist}م) ل سەر دەمی (${time}چ).`,
            ku_so: `خێرایی مامناوەند حیساب دەکرێت بە دابەشکردنی مەودا (${dist}م) بەسەر کاتدا (${time}چ).`
          }
        };
        break;
      }
      case 1: {
        const mass = v1 * 3;
        const acc = v2;
        const force = mass * acc;
        
        q = {
          id: itemNum,
          category: {
            en: "Forces & Everyday Push",
            ar: "القوى والدفع اليومي",
            ku_ba: "هێز و پاڵدان",
            ku_so: "هێز و پاڵنان"
          },
          question: {
            en: `What is the net force required to accelerate a grocery cart of mass ${mass} kg at ${acc} m/s²? (Case #${itemNum})`,
            ar: `ما هي القوة الصافية المطلوبة لتحريك عربة تسوق كتلها ${mass} كجم بتسارع ${acc} م/ث²؟ (حالة رقم ${itemNum})`,
            ku_ba: `هێزا پێویست چەندە بۆ لڤاندنا عهرەبانەکا بازاڕی ب کێشا ${mass} كجم و ب لەزاتيا ${acc} م/ث²؟ (حالة رقم ${itemNum})`,
            ku_so: `هێزی پێویست چەندە بۆ جووڵاندنی عەرەبانەیەکی بازاڕ بە بارستایی ${mass} كگم بە تاودانی ${acc} م/ث²؟ (حاڵەتی رقم ${itemNum})`
          },
          options: {
            en: [`${force + 15} Newtons`, `${force} Newtons`, `${force * 2} Newtons`, `${force - 5 > 0 ? force - 5 : force + 8} Newtons`],
            ar: [`${force + 15} نيوتن`, `${force} نيوتن`, `${force * 2} نيوتن`, `${force - 5 > 0 ? force - 5 : force + 8} نيوتن`],
            ku_ba: [`${force + 15} نيوتن`, `${force} نيوتن`, `${force * 2} نيوتن`, `${force - 5 > 0 ? force - 5 : force + 8} نيوتن`],
            ku_so: [`${force + 15} نيوتن`, `${force} نيوتن`, `${force * 2} نيوتن`, `${force - 5 > 0 ? force - 5 : force + 8} نيوتن`]
          },
          correctIdx: 1,
          explanation: {
            en: `Using Newton's Second Law (F = m * a): Force = ${mass} kg * ${acc} m/s² = ${force} N.`,
            ar: `باستخدام قانون نيوتن الثاني (القوة = الكتلة × التسارع): القوة = ${mass} كجم × ${acc} م/ث² = ${force} نيوتن.`,
            ku_ba: `ب بەكارهێنانا یاسا نيوتنی یا دووێ (F = m * a): هێز = ${mass} كجم * ${acc} = ${force} نیوتن.`,
            ku_so: `بە بەکارهێنانی یاسای دووەمی نیوتن (F = m * a): هێز = ${mass} كگم * ${acc} = ${force} نیوتن.`
          }
        };
        break;
      }
      case 2: {
        const rMass = v1 * 5;
        const rVol = v2;
        const dens = Number((rMass / rVol).toFixed(2));
        
        q = {
          id: itemNum,
          category: {
            en: "Everyday Fluids",
            ar: "الموائل اليومية",
            ku_ba: "شلاکییا رۆژانە",
            ku_so: "شلۆقێتی ڕۆژانە"
          },
          question: {
            en: `If a piece of kitchen soap has a mass of ${rMass} grams and a volume of ${rVol} cm³, what is its density? (Soap #${itemNum})`,
            ar: `إذا كانت قطعة صابون مطبخ تزن ${rMass} جراماً وحجمها ${rVol} سم³، فما هي كثافتها؟ (صابونة رقم ${itemNum})`,
            ku_ba: `ئەگهر پارچەکا سابينێ ب کێشا ${rMass} گرام و قەبارێ ${rVol} سم³ بيت، چڕيا وێ چەندە؟ (سابين رقم ${itemNum})`,
            ku_so: `ئەگەر پارچەیەک سابوون بە بارستایی ${rMass} گرام و قەبارەی ${rVol} سم³ بێت، چڕیەکەی چەندە؟ (سابوون رقم ${itemNum})`
          },
          options: {
            en: [`${Number((dens + 0.8).toFixed(2))} g/cm³`, `${Number((dens * 1.5).toFixed(2))} g/cm³`, `${dens} g/cm³`, `${Number((dens / 2).toFixed(2))} g/cm³`],
            ar: [`${Number((dens + 0.8).toFixed(2))} جم/سم³`, `${Number((dens * 1.5).toFixed(2))} جم/سم³`, `${dens} جم/سم³`, `${Number((dens / 2).toFixed(2))} جم/سم³`],
            ku_ba: [`${Number((dens + 0.8).toFixed(2))} جم/سم³`, `${Number((dens * 1.5).toFixed(2))} جم/سم³`, `${dens} جم/سم³`, `${Number((dens / 2).toFixed(2))} جم/سم³`],
            ku_so: [`${Number((dens + 0.8).toFixed(2))} جم/سم³`, `${Number((dens * 1.5).toFixed(2))} جم/سم³`, `${dens} جم/سم³`, `${Number((dens / 2).toFixed(2))} جم/سم³`]
          },
          correctIdx: 2,
          explanation: {
            en: `Density is mass divided by volume. In this everyday case: ${rMass}g / ${rVol}cm³ = ${dens} g/cm³.`,
            ar: `الكثافة تساوي الكتلة تقسيم الحجم. في هذه الحالة اليومية: ${rMass} جم / ${rVol} سم³ = ${dens} جم/سم³.`,
            ku_ba: `چڕی يەكسانە ب کێش دابەش قەبارە: ${rMass} / ${rVol} = ${dens} جم/سم³.`,
            ku_so: `چڕی یەکسانە بە بارستایی دابەش قەبارە: ${rMass} / ${rVol} = ${dens} جم/سم³.`
          }
        };
        break;
      }
      case 3: {
        const volts = v1 * 10;
        const amps = v2;
        const ohms = Number((volts / amps).toFixed(1));
        
        q = {
          id: itemNum,
          category: {
            en: "Home Electricity",
            ar: "الكهرباء المنزلية",
            ku_ba: "کارەبا مالان",
            ku_so: "کارەبای ماڵان"
          },
          question: {
            en: `An electric heater runs at ${volts} Volts drawing a current of ${amps} Amperes. What is its resistance? (Appliance #${itemNum})`,
            ar: `سخان كهربائي منزلي يعمل بجهد ${volts} فولت ويسحب تياراً قدره ${amps} أمبير. ما هي مقاومته الكهربائية؟ (جهاز رقم ${itemNum})`,
            ku_ba: `گەرمکەرەکا کارەبێ کار دکەت ب ڤۆلتا ${volts} و تەیارێ ${amps} ئەمپێر. بەرههنگاريا وێ چەندە؟ (ئامير رقم ${itemNum})`,
            ku_so: `گەرمکەرەوەیەکی کارەبا کار دەکات بە ڤۆڵتی ${volts} و تەزووی ${amps} ئەمپێر. بەرگرییەکەی چەندە؟ (ئامێر رقم ${itemNum})`
          },
          options: {
            en: [`${ohms} Ohms`, `${Number((ohms + 3.3).toFixed(1))} Ohms`, `${Number((ohms * 2).toFixed(1))} Ohms`, `${Number((ohms / 2).toFixed(1))} Ohms`],
            ar: [`${ohms} أوم`, `${Number((ohms + 3.3).toFixed(1))} أوم`, `${Number((ohms * 2).toFixed(1))} أوم`, `${Number((ohms / 2).toFixed(1))} أوم`],
            ku_ba: [`${ohms} ئۆم`, `${Number((ohms + 3.3).toFixed(1))} ئۆم`, `${Number((ohms * 2).toFixed(1))} ئۆم`, `${Number((ohms / 2).toFixed(1))} ئۆم`],
            ku_so: [`${ohms} ئۆم`, `${Number((ohms + 3.3).toFixed(1))} ئۆم`, `${Number((ohms * 2).toFixed(1))} ئۆم`, `${Number((ohms / 2).toFixed(1))} ئۆم`]
          },
          correctIdx: 0,
          explanation: {
            en: `According to Ohm's Law (R = V / I): Resistance = ${volts}V / ${amps}A = ${ohms} Ohms.`,
            ar: `وفقاً لقانون أوم (المقاومة = الجهد / التيار): المقاومة = ${volts} فولت / ${amps} أمبير = ${ohms} أوم.`,
            ku_ba: `ل دويف ياسا ئۆمی (R = V / I): بەرههنگاری = ${volts} / ${amps} = ${ohms} ئۆم.`,
            ku_so: `بەپێی یاسای ئۆم (R = V / I): بەرگری = ${volts} / ${amps} = ${ohms} ئۆم.`
          }
        };
        break;
      }
      case 4: {
        const volts = v1 * 5;
        const amps = v2;
        const watts = volts * amps;
        
        q = {
          id: itemNum,
          category: {
            en: "Power & Energy",
            ar: "القدرة والطاقة اليومية",
            ku_ba: "وزە و توانايی رۆژانە",
            ku_so: "وزە و توانای ڕۆژانە"
          },
          question: {
            en: `Calculate the power consumed by a home LED lamp that runs on ${volts}V and draws ${amps}A. (Lamp #${itemNum})`,
            ar: `احسب القدرة الكهربائية المستهلكة بمصباح LED منزلي يعمل بجهد ${volts} فولت ويسحب تياراً قدره ${amps} أمبير. (مصباح رقم ${itemNum})`,
            ku_ba: `توانا کارەبایی يا گلۆپەکا LED حساب بکە كو کار دکەت ل سەر ڤۆلتا ${volts} و تەیارێ ${amps} ئەمپێر. (گلۆپ رقم ${itemNum})`,
            ku_so: `توانای کارەبایی گلووپێکی LED حیساب بکە کە کار دەکات لەسەر ڤۆڵتی ${volts} و تەزووی ${amps} ئەمپێر. (گلووپ رقم ${itemNum})`
          },
          options: {
            en: [`${watts * 2} Watts`, `${watts - 10 > 0 ? watts - 10 : watts + 20} Watts`, `${watts} Watts`, `${watts + 50} Watts`],
            ar: [`${watts * 2} واط`, `${watts - 10 > 0 ? watts - 10 : watts + 20} واط`, `${watts} واط`, `${watts + 50} واط`],
            ku_ba: [`${watts * 2} وat`, `${watts - 10 > 0 ? watts - 10 : watts + 20} وat`, `${watts} وat`, `${watts + 50} وat`],
            ku_so: [`${watts * 2} وat`, `${watts - 10 > 0 ? watts - 10 : watts + 20} وat`, `${watts} وat`, `${watts + 50} وat`]
          },
          correctIdx: 2,
          explanation: {
            en: `Electric Power (P) = Voltage (V) * Current (I). Thus: ${volts}V * ${amps}A = ${watts} Watts.`,
            ar: `القدرة الكهربائية (P) = الجهد (V) × التيار (I). إذن: ${volts} فولت × ${amps} أمبير = ${watts} واط.`,
            ku_ba: `توانا (P) = ڤۆلت (V) * تەیار (I). کەواتە: ${volts} * ${amps} = ${watts} وat.`,
            ku_so: `توانا (P) = ڤۆڵت (V) * تەزوو (I). کەواتە: ${volts} * ${amps} = ${watts} وat.`
          }
        };
        break;
      }
      case 5: {
        const mass = v1 * 10;
        
        q = {
          id: itemNum,
          category: {
            en: "Gravity & Mass",
            ar: "الجاذبية والكتلة",
            ku_ba: "کێشكرن و كێشا لەشي",
            ku_so: "کێشکردن و بارستایی"
          },
          question: {
            en: `If an astronaut's mass is exactly ${mass} kg on Earth, what is their mass on the Moon? (Astronaut #${itemNum})`,
            ar: `إذا كانت كتلة رائد فضاء تساوي ${mass} كجم على سطح الأرض، فكم تكون كتلته على سطح القمر؟ (رائد فضاء رقم ${itemNum})`,
            ku_ba: `ئەگهر كێشا كەشتيڤانەكێ گهردوونی ${mass} كجم بيت ل سەر عهردی، دێ بيتە چەند ل سەر ههيفێ؟ (کەشتیڤان رقم ${itemNum})`,
            ku_so: `ئەگەر بارستایی کەشتیوانێکی گەردوونی ${mass} كگم بێت لەسەر زەوی، بارستاییەکەی لەسەر مانگ چەند دەبێت؟ (کەشتیوان رقم ${itemNum})`
          },
          options: {
            en: [`${mass * 6} kg`, `${Math.round(mass / 6)} kg`, `${mass} kg`, "0 kg"],
            ar: [`${mass * 6} كجم`, `${Math.round(mass / 6)} كجم`, `${mass} كجم`, "0 كجم"],
            ku_ba: [`${mass * 6} كجم`, `${Math.round(mass / 6)} كجم`, `${mass} كجم`, "0 كجم"],
            ku_so: [`${mass * 6} كگم`, `${Math.round(mass / 6)} كگم`, `${mass} كگم`, "0 كگم"]
          },
          correctIdx: 2,
          explanation: {
            en: `This is a trick! Mass is a fundamental constant property that does not change with location. Only weight changes due to gravity. So it remains ${mass} kg.`,
            ar: `هذه خدعة ذكية! الكتلة مقدار ثابت لا يتغير بتغير المكان أو الجاذبية. الوزن فقط هو الذي يقل على القمر (يصبح السدس) بسبب تراجع الجاذبية. إذن الكتلة تظل ثابتة عند ${mass} كجم.`,
            ku_ba: `ئەڤە خاپاندنەکا فیزيكی يە! كێش (بارستە) چ جاران ناگۆهۆريت ب گۆهرینا جهی. تەنها گراناتی يا كێشكرنێ دگۆهۆريت.`,
            ku_so: `ئەمە فێڵێکی فیزیاییە! بارستایی قەبارەیەکی نەگۆڕە و بە گۆڕینی شوێن ناگۆڕێت. تەنها کێش دەگۆڕێت بەهۆی هێزی کێشکردنەوە.`
          }
        };
        break;
      }
      case 6: {
        const mass = v1 * 4;
        const velocity = v2;
        const momentum = mass * velocity;
        
        q = {
          id: itemNum,
          category: {
            en: "Everyday Momentum",
            ar: "كمية الحركة اليومية",
            ku_ba: "زەبرێ لڤينێ يێ رۆژانە",
            ku_so: "مۆمێنتۆمی ڕۆژانە"
          },
          question: {
            en: `What is the linear momentum of a pet dog running with a mass of ${mass} kg at a speed of ${velocity} m/s? (Runner #${itemNum})`,
            ar: `ما هو الزخم الخطي (كمية الحركة) لكلب أليف كتلته ${mass} كجم يركض بسرعة ${velocity} م/ث؟ (عداء رقم ${itemNum})`,
            ku_ba: `زەبرێ لڤينا سەیەکێ ب كێشا ${mass} كجم كو ب خێراييا ${velocity} م/ث دبلڤيت چەندە؟ (سە رقم ${itemNum})`,
            ku_so: `مۆمێنتۆمی هێڵی سەگێک بە بارستایی ${mass} كگم کە بە خێرایی ${velocity} م/ث ڕادەکات چەندە؟ (سەگ رقم ${itemNum})`
          },
          options: {
            en: [`${momentum} kg·m/s`, `${momentum + 12} kg·m/s`, `${momentum * 2} kg·m/s`, `${Math.round(momentum / 2)} kg·m/s`],
            ar: [`${momentum} كجم·م/ث`, `${momentum + 12} كجم·م/ث`, `${momentum * 2} كجم·م/ث`, `${Math.round(momentum / 2)} كجم·م/ث`],
            ku_ba: [`${momentum} كجم·م/ث`, `${momentum + 12} كجم·م/ث`, `${momentum * 2} كجم·م/ث`, `${Math.round(momentum / 2)} كجم·م/ث`],
            ku_so: [`${momentum} كگم·م/ث`, `${momentum + 12} كگم·م/ث`, `${momentum * 2} كگم·م/ث`, `${Math.round(momentum / 2)} كگم·م/ث`]
          },
          correctIdx: 0,
          explanation: {
            en: `Momentum (p) = Mass (m) * Velocity (v). Thus: ${mass} kg * ${velocity} m/s = ${momentum} kg·m/s.`,
            ar: `الزخم الخطي (p) = الكتلة (m) × السرعة (v). إذن: ${mass} كجم × ${velocity} م/ث = ${momentum} كجم·م/ث.`,
            ku_ba: `زەبرێ بزاڤێ (p) = كێش (m) * خێرایی (v). کەواتە: ${mass} * ${velocity} = ${momentum}.`,
            ku_so: `مۆمێنتۆم (p) = بارستایی (m) * خێرایی (v). کەواتە: ${mass} * ${velocity} = ${momentum}.`
          }
        };
        break;
      }
      case 7: {
        const force = v1 * 20;
        const area = v2;
        const press = Number((force / area).toFixed(1));
        
        q = {
          id: itemNum,
          category: {
            en: "Pressure & Forces",
            ar: "الضغط والقوى",
            ku_ba: "پەستان و هێز",
            ku_so: "پەستان و هێز"
          },
          question: {
            en: `If you push on a book with a force of ${force} Newtons over an area of ${area} m², what is the pressure? (Scenario #${itemNum})`,
            ar: `إذا ضغطت على كتاب بقوة قدرها ${force} نيوتن على مساحة ${area} متر مربع، فما قيمة الضغط الناشئ؟ (سيناريو رقم ${itemNum})`,
            ku_ba: `ئەگهر تە فشار ئێخستە سەر پەرتووكەکێ ب هێزا ${force} نيوتن ل سەر عهردەکێ ${area} مەترا چارگۆشە، پەستان چەندە؟ (رقم ${itemNum})`,
            ku_so: `ئەگەر پاڵت بە کتێبێکەوە نا بە هێزی ${force} نیوتن لەسەر ڕووبەری ${area} مەتر دووجا، پەستانەکە چەند دەبێت؟ (حاڵەتی رقم ${itemNum})`
          },
          options: {
            en: [`${press + 10} Pascals`, `${press} Pascals`, `${press * 2} Pascals`, `${press - 5 > 0 ? press - 5 : press + 15} Pascals`],
            ar: [`${press + 10} باسكال`, `${press} باسكال`, `${press * 2} باسكال`, `${press - 5 > 0 ? press - 5 : press + 15} باسكال`],
            ku_ba: [`${press + 10} باسكال`, `${press} باسكال`, `${press * 2} باسكال`, `${press - 5 > 0 ? press - 5 : press + 15} باسكال`],
            ku_so: [`${press + 10} باسكال`, `${press} باسكال`, `${press * 2} باسكال`, `${press - 5 > 0 ? press - 5 : press + 15} باسكال`]
          },
          correctIdx: 1,
          explanation: {
            en: `Pressure (P) is force (F) divided by area (A). Here, ${force}N / ${area}m² = ${press} Pascals.`,
            ar: `الضغط (P) يساوي القوة (F) تقسيم المساحة (A). في هذه الحالة، ${force} نيوتن / ${area} م² = ${press} باسكال.`,
            ku_ba: `پەستان (P) = هێز (F) دابەش ڕووبەر (A). ل ڤێرێ، ${force} / ${area} = ${press} باسكال.`,
            ku_so: `پەستان (P) = هێز (F) دابەش ڕووبەر (A). لەم حاڵەتەدا، ${force} / ${area} = ${press} باسكال.`
          }
        };
        break;
      }
    }
    
    list.push(q);
    templateIndex++;
  }
  
  return list;
}

const QUESTIONS: Question[] = generateEverydayQuestions();

const DELETED_QUESTIONS = [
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
      en: ["A", "B", "C", "D"],
      ar: ["أ", "ب", "ج", "د"],
      ku_ba: ["أ", "ب", "ج", "د"],
      ku_so: ["أ", "ب", "ج", "د"]
    },
    correctIdx: 0,
    explanation: {
      en: "N/A",
      ar: "N/A",
      ku_ba: "N/A",
      ku_so: "N/A"
    }
  }
];

export default function PhysicsQuiz({ lang = "ar" }: PhysicsQuizProps) {
  // State-driven questions array. Starts with first 10 curated questions.
  const [questions, setQuestions] = useState<Question[]>(() => QUESTIONS.slice(0, 10));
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

  // Simulated wallet balance state
  const [walletBalance, setWalletBalance] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("ad_simulation_revenue");
      return stored ? parseFloat(stored) : 108.60;
    } catch {
      return 108.60;
    }
  });

  const tQuiz = {
    title: {
      en: "Theoretical & Everyday Physics Competency Assessment",
      ar: "اختبار الكفاءة في الفيزياء الكونية واليومية",
      ku_ba: "هەلسەنگاندنا کارامەییا پیشەیی یا فیزیایا تیۆری",
      ku_so: "هەڵسەنگاندنی لێهاتوویی پیشەیی فیزیای تیۆری"
    },
    sub: {
      en: "A challenging test designed for learners and professional physicists to assess depth of everyday cosmic, quantum, and thermodynamic mastery.",
      ar: "أداة تفاعلية متقدمة لاختبار قدرات الفيزيائيين والتحقق من عمق فهمهم للمفاهيم الكونية، والفيزياء اليومية البسيطة والنسبية وميكانيكا الكم.",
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
    shareBtn: { en: "Share Quantum Certificate", ar: "شارك شهادة التميز الفيزيائي الكوني", ku_ba: "مژارکرنا باوهرنامێ", ku_so: "مژارکردنی بڕوانامە" }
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

    const handleStatsUpdate = () => {
      try {
        const stored = localStorage.getItem("ad_simulation_revenue");
        if (stored) {
          setWalletBalance(parseFloat(stored));
        }
      } catch (e) {}
    };

    checkAdmin();
    handleStatsUpdate();

    window.addEventListener("click", checkAdmin);
    window.addEventListener("hijr_admin_login", checkAdmin);
    window.addEventListener("hagar_stats_updated", handleStatsUpdate);
    return () => {
      window.removeEventListener("click", checkAdmin);
      window.removeEventListener("hijr_admin_login", checkAdmin);
      window.removeEventListener("hagar_stats_updated", handleStatsUpdate);
    };
  }, []);

  const handleStartNewQuizPaid = () => {
    const cost = 10.00;
    if (walletBalance < cost) {
      showToast(
        lang === "ar"
          ? `⚠️ رصيدك الكوني غير كافٍ! بدء اختبار جديد يتطلب $${cost.toFixed(2)}. رصيدك الحالي هو $${walletBalance.toFixed(2)}. يمكنك مشاهدة بعض الإعلانات الممولة لكسب المزيد!`
          : `⚠️ Insufficient balance! Starting a new quiz costs $${cost.toFixed(2)}. Your balance is $${walletBalance.toFixed(2)}. Try watching sponsored ads to earn!`,
        lang === "ar" ? "رصيد غير كافٍ" : "Low Balance",
        "info"
      );
      return;
    }

    // Spend $10 from simulated wallet
    logWalletTransaction(
      "spend",
      cost,
      "New Cosmic Physics Quiz Initiation",
      "شراء تذكرة بدء اختبار فيزياء كونية يومية جديد"
    );

    // Pick 10 random questions from the total QUESTIONS list (which contains 515 questions now)
    const shuffled = [...QUESTIONS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);
    setQuestions(selected);

    // Reset quiz state
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);

    showToast(
      lang === "ar"
        ? "✨ تم خصم 10$ وبدأ اختبار فيزيائي كوني جديد بـ 10 أسئلة عشوائية!"
        : "✨ $10.00 deducted! A brand new random physics quiz (10 questions) has begun!",
      lang === "ar" ? "انطلاق الاختبار" : "Quiz Started",
      "success"
    );

    // Play energetic sonic start sound
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3);
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.4);
    } catch {}
  };

  const handleOptionSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOptionIdx(idx);
    setIsAnswered(true);

    const isCorrect = idx === questions[currentQuestionIdx].correctIdx;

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
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOptionIdx(null);
      setIsAnswered(false);
    } else {
      // Calculate rank based on score
      const finalScore = score + (selectedOptionIdx === questions[currentQuestionIdx].correctIdx ? 1 : 0);
      const percentage = (finalScore / questions.length) * 100;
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
      ? `لقد اجتزت اختبار الكفاءة الفيزيائية وحصلت على رتبة "${finalRank}" بنتيجة ${score}/${questions.length} في فضاء حِجر للفيزياء! 🚀`
      : `I scored ${score}/${questions.length} and unlocked the "${finalRank}" rank in the Hijr Physics Space Professional Assessment! 🚀`;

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

  const activeQuestion = questions[currentQuestionIdx];
  const progressPercent = ((currentQuestionIdx + 1) / questions.length) * 100;

  return (
    <div className="space-y-6" id="physics-professional-quiz-root">
      {/* Quiz Header & SEO Card */}
      <div className="bg-slate-950/70 border border-slate-900 rounded-3xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className={`space-y-3 flex-1 ${isRtl ? "text-right" : "text-left"}`}>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 bg-indigo-950/60 text-indigo-400 text-[10px] font-mono uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-indigo-500/20">
              <Award className="w-3.5 h-3.5 animate-pulse" />
              <span>{lang === "ar" ? "أداة قياس القدرات والفيزياء اليومية" : "Everyday & Theoretical Standard"}</span>
            </div>
            
            <div className="inline-flex items-center gap-1 bg-emerald-950/60 text-emerald-400 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border border-emerald-500/20">
              <Star className="w-3 h-3 text-emerald-400 animate-spin-slow" />
              <span>{lang === "ar" ? `رصيدك الكوني: $${walletBalance.toFixed(2)}` : `Cosmic Wallet: $${walletBalance.toFixed(2)}`}</span>
            </div>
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
              <span>{lang === "ar" ? `قاعدة الأسئلة الكلية: ${QUESTIONS.length}+ سؤال` : `Total question base: ${QUESTIONS.length}+ questions`}</span>
            </span>
            <span className="flex items-center gap-1">
              <Cpu className="text-cyan-400 w-3 h-3" />
              <span>{lang === "ar" ? "فيزياء الحركة، السوائل، الكهرباء، والكم" : "Everyday Motion, Fluids, Electrics, & Quantum"}</span>
            </span>
            <span className="flex items-center gap-1">
              <Flame className="text-red-400 w-3 h-3 animate-pulse" />
              <span>{lang === "ar" ? `سلسلة الانتصارات: ${customStreak}` : `Streak: ${customStreak}`}</span>
            </span>
          </div>
        </div>

        {/* Start New Quiz Button & Mute controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <button
            onClick={handleStartNewQuizPaid}
            className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white rounded-xl text-xs font-bold font-display shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-103 active:scale-97 hover:shadow-orange-500/20"
            title={lang === "ar" ? "بدء اختبار جديد عشوائي بـ 10$" : "Start new random quiz for $10"}
          >
            <RefreshCw className="w-3.5 h-3.5 text-white animate-spin-slow" />
            <span>{lang === "ar" ? "اختبار جديد عشوائي ($10)" : "Start Paid New Quiz ($10)"}</span>
          </button>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-800 transition-all cursor-pointer text-xs flex items-center justify-center gap-1 shrink-0"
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
                <span>{lang === "ar" ? `الجسيم المعرفي ${currentQuestionIdx + 1} من أصل ${questions.length}` : `Knowledge particle ${currentQuestionIdx + 1} of ${questions.length}`}</span>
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
                    {currentQuestionIdx === questions.length - 1 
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
                    {score} <span className="text-xs text-slate-500 font-normal">/ {questions.length}</span>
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
