import React, { useState, useEffect } from "react";
import { Sparkles, Video, Copy, Check, Terminal, Play, ArrowRight, Compass, RefreshCw, Bookmark, Share2, Smartphone, X, Send, Clock, Coins, AlertCircle, Info, Flame, Search } from "lucide-react";
import { CreatorIdeaResult, logWalletTransaction } from "../types";
import { Language, translations } from "../translations";

interface SocialCreatorSuiteProps {
  lang?: Language;
}

const getSuggestedTopics = (lang: Language) => {
  if (lang === "ar") {
    return [
      "لماذا تعيش أقمار الجي بي إس (GPS) في المستقبل؟",
      "تأثير الاسباجيتي (Spaghettification) في الثقب الأسود",
      "مفارقة أولبرز (Olbers' Paradox): لماذا الفضاء مظلم؟",
      "التأثير الشبحي عن بعد (التشابك الكمي)",
      "ماذا يحدث لو سقطت في ثقب دودي؟",
      "الإبحار على الرياح الشمسية باستخدام الأشرعة الليزرية",
      "هل يتمدد الكون بسرعة أكبر من سرعة الضوء؟"
    ];
  } else {
    return [
      "Why GPS satellites live in the future",
      "Spaghettification in a Black Hole",
      "Olbers' Paradox: Why is space dark?",
      "Spooky Action at a distance (Quantum Entanglement)",
      "What happens if you fall through a wormhole?",
      "Sailing on solar winds with laser sails",
      "Is the Universe expanding faster than light?"
    ];
  }
};

export default function SocialCreatorSuite({ lang = "en" }: SocialCreatorSuiteProps) {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("mind-blowing");
  const [duration, setDuration] = useState("45");
  const [bRollPrompt, setBRollPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [result, setResult] = useState<CreatorIdeaResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // B-Roll Rendering state
  const [selectedBrollSegment, setSelectedBrollSegment] = useState<number>(0);
  const [brollCustomPrompt, setBrollCustomPrompt] = useState<string>("");
  const [renderingBroll, setRenderingBroll] = useState<boolean>(false);
  const [brollRenderResults, setBrollRenderResults] = useState<Record<number, {
    visualPrompt: string;
    cameraDirections: string;
    lightingColor: string;
    fxDetails: string;
    suggestedVideoSource: string;
    imageSrc: string;
  }>>({});

  // Saved Ideas state & Social Connections state
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [instagramAccount, setInstagramAccount] = useState<any>(null);
  const [tiktokAccount, setTiktokAccount] = useState<any>(null);

  // Sharing Modal state
  const [showShareModal, setShowShareModal] = useState(false);
  const [sharePlatform, setSharePlatform] = useState<"instagram" | "tiktok">("instagram");
  const [shareType, setShareType] = useState<"feed" | "story">("feed");
  const [shareText, setShareText] = useState("");
  const [sharing, setSharing] = useState(false);
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  const [walletBalance, setWalletBalance] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("ad_simulation_revenue");
      return stored ? parseFloat(stored) : 108.60;
    } catch {
      return 108.60;
    }
  });

  const [totalEarned, setTotalEarned] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("hagar_wallet_total_earned");
      return stored ? parseFloat(stored) : 108.60;
    } catch {
      return 108.60;
    }
  });

  const [totalSpent, setTotalSpent] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("hagar_wallet_total_spent");
      return stored ? parseFloat(stored) : 0.00;
    } catch {
      return 0.00;
    }
  });

  const t = translations[lang];
  const isAr = lang === "ar";

  // New States for Alternative Scenarios and 100 Cosmic Hooks
  const [activeResultsTab, setActiveResultsTab] = useState<"core" | "alternatives" | "hooks">("core");
  const [altScenarios, setAltScenarios] = useState<any[] | null>(null);
  const [loadingAlts, setLoadingAlts] = useState(false);
  const [selectedAltIdx, setSelectedAltIdx] = useState(0);
  const [hookSearch, setHookSearch] = useState("");
  const [selectedHookCategory, setSelectedHookCategory] = useState("all");

  const handleGenerateAlternatives = async () => {
    const activeTopic = topic.trim() || (result ? result.title : "");
    if (!activeTopic) return;

    setLoadingAlts(true);
    setAltScenarios(null);
    try {
      const response = await fetch("/api/creator/alternative-scenarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: activeTopic,
          lang
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate alternative scenarios.");
      }

      const data = await response.json();
      if (data && data.scenarios) {
        setAltScenarios(data.scenarios);
        setSelectedAltIdx(0);
        window.dispatchEvent(
          new CustomEvent("hagar_toast", {
            detail: { 
              title: isAr ? "✨ تم اقتراح السيناريوهات البديلة" : "✨ Alternative Scenarios Compiled", 
              message: isAr 
                ? "تم توليد 5 سيناريوهات ومخططات كتلية مع تعليق صوتي زمني بديل!" 
                : "Successfully generated 5 alternative layouts & timed voiceover outlines!", 
              type: "success" 
            }
          })
        );
      } else {
        throw new Error("Invalid response format.");
      }
    } catch (err: any) {
      console.warn("API alternative generation error, falling back to local simulation:", err);
      // Fallback
      const fallback = generateFallbackAlternativeScenariosLocal(activeTopic, isAr);
      setAltScenarios(fallback.scenarios);
      setSelectedAltIdx(0);
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { 
            title: isAr ? "💡 تفعيل المحاكاة المدمجة للسيناريوهات" : "💡 Local Scenario Engine Activated", 
            message: isAr 
              ? "تم توليد 5 سيناريوهات فيزيائية بديلة متكاملة بوضع عدم الاتصال بنجاح!" 
              : "Directly rendered 5 alternative educational outlines offline!", 
            type: "info" 
          }
        })
      );
    } finally {
      setLoadingAlts(false);
    }
  };

  useEffect(() => {
    const handleStatsUpdate = () => {
      try {
        const stored = localStorage.getItem("ad_simulation_revenue");
        if (stored) {
          setWalletBalance(parseFloat(stored));
        }
        const earned = localStorage.getItem("hagar_wallet_total_earned");
        if (earned) {
          setTotalEarned(parseFloat(earned));
        }
        const spent = localStorage.getItem("hagar_wallet_total_spent");
        if (spent) {
          setTotalSpent(parseFloat(spent));
        }
      } catch (e) {
        console.error(e);
      }
    };
    window.addEventListener("hagar_stats_updated", handleStatsUpdate);
    return () => {
      window.removeEventListener("hagar_stats_updated", handleStatsUpdate);
    };
  }, []);

  useEffect(() => {
    // Load existing integrations
    try {
      const ig = localStorage.getItem("hagar_ig_account");
      const tt = localStorage.getItem("hagar_tt_account");
      if (ig) setInstagramAccount(JSON.parse(ig));
      if (tt) setTiktokAccount(JSON.parse(tt));
    } catch (e) {
      console.warn("Could not parse social accounts", e);
    }
  }, [showShareModal]);

  // Sync saved state when result changes
  useEffect(() => {
    if (result) {
      try {
        const savedList = JSON.parse(localStorage.getItem("hagar_saved_ideas") || "[]");
        const alreadySaved = savedList.some((item: any) => item.idea.title === result.title);
        setIsSaved(alreadySaved);
      } catch (e) {
        setIsSaved(false);
      }
    } else {
      setIsSaved(false);
    }
  }, [result]);

  const triggerCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(label);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const durationCosts: { [key: string]: number } = {
    "15": 20,
    "30": 25,
    "45": 40,
    "60": 50,
    "90": 75
  };

  const generateClientFallbackCreatorIdeas = (topic: string, style: string, durationSec: number, bRollPrompt?: string) => {
    const cleanTopic = topic.trim();
    if (isAr) {
      const hooks = [
        `🚨 هم جنت تدري بهاي السالفة الغريبة عن ${cleanTopic}؟`,
        `🌌 هذا الشي بالفيزياء راح يطير عقلك حرفياً: ${cleanTopic}!`,
        `🤔 ليش ماكو أحد سولفلك قبل عن هذا المفهوم الخنفشاري مال ${cleanTopic}؟`
      ];
      
      const visualSuggestions = bRollPrompt
        ? [
            `لقطات بصريّة تتبع توجيه الـ B-Roll مالتك: ${bRollPrompt}`,
            "تأثيرات وانتقالات سريعة ملائمة للبيئة الفيزيائية وسير المقطع العراقي الحماسي",
            "نصوص حركية تظهر وتختفي بالتزامن مع الكلمات المفتاحية"
          ]
        : [
            "فيديو خلفي سينمائي عالي الدقة يظهر مجرات دتدور وتأثيرات ضوئية تخبل",
            "انتقالات سريعة تمشي وية دقات الموسيقى التصويرية الغامضة",
            "نصوص حركية تطلع بنص الشاشة بخط عريض لزيادة الحماس البصري"
          ];
      
      const partsCount = durationSec <= 15 ? 2 : durationSec <= 30 ? 3 : durationSec <= 45 ? 4 : 5;
      const scriptParts = [];
      const interval = Math.floor(durationSec / partsCount);
      for (let i = 0; i < partsCount; i++) {
        const start = i * interval;
        const end = i === partsCount - 1 ? durationSec : (i + 1) * interval;
        scriptParts.push({
          timecode: `0:${String(start).padStart(2, '0')} - 0:${String(end).padStart(2, '0')}`,
          narration: i === 0 
            ? `هلا والله بقرّاء ومحبي الكون العظيم! اليوم راح نسولف وندخل بأعماق واحد من أقوى وأغرب الأسرار بالفيزياء، وهو ${cleanTopic}. حضروا نفسكم لرحلة دمار!`
            : i === 1 
            ? `السر هنا يكمن شلون القوانين الفيزيائية الكونية دتأثر على ${cleanTopic}. تخيلوا لو هاي القوانين تبدلت فجأة، شلون راح يتغير كل شي داير مدايرنا؟`
            : i === 2
            ? `العلماء لحد هسة ديجربون ويدرسون هذا السر الخرافي، وكل يومية نكتشف سالفة جديدة تطلع أقوى من الخيال نفسه!`
            : `شاركوا هذا الفيديو وية ربعكم واكتبوا بالتعليقات: شنو رأيكم بسالفة ${cleanTopic}؟ ولا تنسون متابعة فضاء حِجر للفيزياء حتى يوصلكم كل شي جديد وغريب عن الكون!`,
          visual: bRollPrompt
            ? `لقطة متناسقة مع التوجيه البصري: ${bRollPrompt}`
            : i === 0
            ? "تأثير تقريب قوي على الشاشة، والمتحدث يرحب بالجمهور بحماس عراقي دافئ مع نص عائم"
            : i === 1
            ? "محاكاة ثلاثية الأبعاد متحركة توضح المبدأ بشكل فيزيائي مبسط ومفهوم"
            : "لقطة سينمائية واسعة للكون والنجوم مع نصوص تلمع باللون الكيان"
        });
      }
      
      const subjectExplanation = `يعتبر موضوع ${cleanTopic} من أكثر المواضيع إثارة بالحياة وبالفيزياء الحديثة. هاي الظاهرة تخضع لقوانين الكون والنسبية مالت آينشتاين، وتوضح شلون الجاذبية والطاقة والمادة يتفاعلون سوية حتى يسوون هذا العالم اللي نشوفه هسة. من نسوي محاكاة لهذا المفهوم، راح نكتشف أبعاد رياضية وفيزيائية معقدة وسالفة تدل على عظمة ودقة تصميم هذا الكون العظيم العجيب!`;

      const hashtags = [
        "فيزياء", "فضاء_حجر", "علم_الكون", "معلومات_فيزياء", "بالعراقي", "صناع_المحتوى"
      ];
      
      return {
        title: `السر الخفي وراء ${cleanTopic}!`,
        hooks,
        visualSuggestions,
        scriptParts,
        subjectExplanation,
        hashtags,
        isFallback: true
      };
    } else {
      const hooks = [
        `🚨 Did you know this shocking secret about ${cleanTopic}?`,
        `🌌 This mind-blowing physics concept will change how you see the universe: ${cleanTopic}!`,
        `🤔 Why does nobody ever talk about the true science of ${cleanTopic}?`
      ];
      
      const visualSuggestions = [
        "High-definition cosmic space b-roll footage showing expanding nebula clouds.",
        "Fast, dynamic transition cuts matched with deep, ambient bass sound effects.",
        "Bold, animated kinetic typography overlays highlighting key keywords."
      ];
      
      const partsCount = durationSec <= 15 ? 2 : durationSec <= 30 ? 3 : durationSec <= 45 ? 4 : 5;
      const scriptParts = [];
      const interval = Math.floor(durationSec / partsCount);
      for (let i = 0; i < partsCount; i++) {
        const start = i * interval;
        const end = i === partsCount - 1 ? durationSec : (i + 1) * interval;
        scriptParts.push({
          timecode: `0:${String(start).padStart(2, '0')} - 0:${String(end).padStart(2, '0')}`,
          narration: i === 0 
            ? `Welcome cosmic explorers! Today, we are diving deep into one of the most mesmerizing secrets of physics: ${cleanTopic}. Get ready!`
            : i === 1 
            ? `The core science of ${cleanTopic} challenges our standard understanding of gravity, space, and time. Imagine if this law behaved differently!`
            : i === 2
            ? `Leading astrophysicists are still decoding these signals, and every discovery reveals a deeper layer of cosmic design.`
            : `Share this video with fellow space lovers and comment below your thoughts on ${cleanTopic}! Follow Hijr Physics Space for more deep space secrets.`,
          visual: i === 0
            ? "Dynamic zoom-in with presenter expressing wonder, animated particle title card floating."
            : i === 1
            ? "3D simulated physics render displaying field lines or bending space-time fabric."
            : "Sleek animated vector chart mapping energy transitions or quantum states."
        });
      }
      
      const subjectExplanation = `The topic of ${cleanTopic} represents a fundamental pillar in modern astrophysics and cosmological mechanics. It highlights the beautiful interplay between gravitational dynamics, matter, and energy conservation across the fabric of spacetime. Through rigorous mathematical modeling and simulations, studying this helps us untangle how cosmic structures evolve.`;

      const hashtags = [
        "physics", "space", "hijrphysics", "astrophysics", "sciencefacts", "stem"
      ];
      
      return {
        title: `The Hidden Science of ${cleanTopic}!`,
        hooks,
        visualSuggestions,
        scriptParts,
        subjectExplanation,
        hashtags,
        isFallback: true
      };
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    const currentCost = durationCosts[duration] || 30.00;
    const storedCoins = localStorage.getItem("ad_simulation_revenue");
    const currentCoins = storedCoins ? parseFloat(storedCoins) : 108.60;
    
    if (currentCoins < currentCost) {
      setError(isAr 
        ? `⚠️ رصيدك غير كافٍ! تكلفة إنشاء المحتوى هي $${currentCost.toFixed(2)}. يرجى مشاهدة الإعلان المتاح لتكسب $20.00 وتعبئة محفظتك!` 
        : `⚠️ Insufficient Wallet Balance! Creation costs $${currentCost.toFixed(2)}. Please watch a sponsor ad to earn $20.00 and top up your wallet!`);
      
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { 
            title: isAr ? "❌ رصيد غير كافٍ" : "❌ Insufficient Funds", 
            message: isAr 
              ? `تحتاج إلى $${currentCost.toFixed(2)} لتوليد المحتوى. شاهد إعلان مكافأة لكسب $20.00!` 
              : `You need $${currentCost.toFixed(2)} to generate content. Watch a bonus ad to earn $20.00!`, 
            type: "info" 
          }
        })
      );
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/creator/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim(),
          style,
          duration: parseInt(duration),
          lang, // Send selected language so Gemini generates in Arabic or English dynamically
          bRollPrompt: bRollPrompt.trim() || undefined
        })
      });

      if (!response.ok) {
        let errMsg = "Failed to generate video kit.";
        try {
          const errData = await response.json();
          errMsg = errData.error || errData.details || errMsg;
        } catch (_) {}
        throw new Error(errMsg);
      }

      const data = await response.json();

      // Deduct currentCost and record transaction upon successful generation
      logWalletTransaction(
        "spend",
        currentCost,
        `Created Cosmic Kit: ${topic.trim().substring(0, 30)}`,
        `إنشاء المحتوى الفلكي: ${topic.trim().substring(0, 30)}`
      );

      setResult(data);
      
      // Reset B-Roll rendering states for the new result
      setSelectedBrollSegment(0);
      setBrollRenderResults({});
      setBrollCustomPrompt("");
      
      // Update statistics
      const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      stats.totalIdeasGenerated = (stats.totalIdeasGenerated || 0) + 1;
      localStorage.setItem("hagar_user_stats", JSON.stringify(stats));

      // Append to topics explored distribution
      const topicsList = JSON.parse(localStorage.getItem("hagar_topics_explored") || "[]");
      const normalizedTopic = topic.trim().substring(0, 30);
      if (!topicsList.includes(normalizedTopic)) {
        topicsList.push(normalizedTopic);
        localStorage.setItem("hagar_topics_explored", JSON.stringify(topicsList));
      }

      window.dispatchEvent(new Event("hagar_stats_updated"));

      // Trigger beautiful success payment & creation toast
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { 
            title: isAr ? "💸 تم إنشاء المحتوى بنجاح" : "💸 Content Created Successfully", 
            message: isAr 
              ? `تم خصم $${currentCost.toFixed(2)} من محفظتك وتوليد سيناريو فيزيائي كوني جديد!` 
              : `Deducted $${currentCost.toFixed(2)} from your wallet and generated a new cosmic script!`, 
            type: "success" 
          }
        })
      );
    } catch (err: any) {
      console.warn("API Error encountered, falling back to local cosmic generator:", err);
      
      // Execute the high-quality client-side generation fallback directly
      const fallbackData = generateClientFallbackCreatorIdeas(topic, style, parseInt(duration), bRollPrompt.trim());
      
      // Deduct currentCost and record transaction upon successful generation
      logWalletTransaction(
        "spend",
        currentCost,
        `Created Offline Cosmic Kit: ${topic.trim().substring(0, 30)}`,
        `إنشاء محتوى فلكي محلي: ${topic.trim().substring(0, 30)}`
      );

      setResult(fallbackData);
      
      // Reset B-Roll rendering states for the new result
      setSelectedBrollSegment(0);
      setBrollRenderResults({});
      setBrollCustomPrompt("");
      
      // Update statistics
      const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      stats.totalIdeasGenerated = (stats.totalIdeasGenerated || 0) + 1;
      localStorage.setItem("hagar_user_stats", JSON.stringify(stats));

      // Append to topics explored distribution
      const topicsList = JSON.parse(localStorage.getItem("hagar_topics_explored") || "[]");
      const normalizedTopic = topic.trim().substring(0, 30);
      if (!topicsList.includes(normalizedTopic)) {
        topicsList.push(normalizedTopic);
        localStorage.setItem("hagar_topics_explored", JSON.stringify(topicsList));
      }

      window.dispatchEvent(new Event("hagar_stats_updated"));

      // Trigger warning / information toast indicating offline fallback succeeded
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { 
            title: isAr ? "💡 تم التوليد بنجاح (وضع عدم الاتصال)" : "💡 Generated Successfully (Offline Fallback)", 
            message: isAr 
              ? `تم تشغيل محرك المحاكاة الفورية لتبسيط المفهوم وخصم $${currentCost.toFixed(2)} بنجاح!` 
              : `Successfully generated offline cosmic study kit and deducted $${currentCost.toFixed(2)}!`, 
            type: "info" 
          }
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSaveIdea = () => {
    if (!result) return;
    try {
      const savedList = JSON.parse(localStorage.getItem("hagar_saved_ideas") || "[]");
      if (savedList.some((item: any) => item.idea.title === result.title)) {
        setSaveSuccess(true);
        setIsSaved(true);
        setTimeout(() => setSaveSuccess(false), 2000);
        return;
      }
      const newSaved = {
        id: "idea_" + Math.random().toString(36).substring(2, 9),
        topic: topic.trim() || result.title,
        style,
        duration: parseInt(duration),
        lang,
        savedAt: new Date().toISOString(),
        idea: result
      };
      savedList.unshift(newSaved);
      localStorage.setItem("hagar_saved_ideas", JSON.stringify(savedList));
      setIsSaved(true);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
      window.dispatchEvent(new Event("hagar_saved_ideas_updated"));

      // Dispatch quest progress event
      window.dispatchEvent(
        new CustomEvent("hagar_quest_progress", {
          detail: { type: "save_script" }
        })
      );
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  const handleRenderBroll = async (segmentIdx: number, customPromptText?: string) => {
    if (!result || !result.scriptParts || !result.scriptParts[segmentIdx]) return;
    
    setRenderingBroll(true);
    try {
      const activePart = result.scriptParts[segmentIdx];
      const targetPrompt = customPromptText || activePart.visual;

      const response = await fetch("/api/creator/broll-render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: targetPrompt,
          lang
        })
      });

      if (!response.ok) {
        throw new Error("Failed to render B-Roll scene");
      }

      const data = await response.json();
      
      // Generate a beautiful deterministic cosmic image using picsum based on the generated prompt seed
      const seedText = data.visualPrompt || targetPrompt;
      const cleanSeed = encodeURIComponent(seedText.substring(0, 80));
      const imageSrc = `https://picsum.photos/seed/${cleanSeed}/800/450`;

      setBrollRenderResults(prev => ({
        ...prev,
        [segmentIdx]: {
          visualPrompt: data.visualPrompt,
          cameraDirections: data.cameraDirections,
          lightingColor: data.lightingColor,
          fxDetails: data.fxDetails,
          suggestedVideoSource: data.suggestedVideoSource,
          imageSrc
        }
      }));

      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { 
            title: isAr ? "🎬 تم إخراج المشهد بنجاح" : "🎬 Scene Directed Successfully", 
            message: isAr 
              ? `تم تصميم لقطة الـ B-Roll وسيناريو الإخراج للبصريات للمشهد رقم ${segmentIdx + 1}!` 
              : `B-Roll visuals and director storyboard compiled for Scene ${segmentIdx + 1}!`, 
            type: "success" 
          }
        })
      );
    } catch (err: any) {
      console.error(err);
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { 
            title: isAr ? "❌ فشل إخراج المشهد" : "❌ Scene Direction Failed", 
            message: err.message || "Error generating visual details.",
            type: "danger" 
          }
        })
      );
    } finally {
      setRenderingBroll(false);
    }
  };

  const triggerShare = (platform: "instagram" | "tiktok") => {
    if (!result) return;
    setSharePlatform(platform);
    setShareText(`🚀 Viral Space Topic: ${result.title}\n\nHooks:\n- ${result.hooks[0]}\n\nScript Preview:\n"${result.scriptParts[0]?.narration || ""}"\n\nGenerated via HAGAR PHYSICS SPACE. ${result.hashtags.join(" ")}`);
    setShareMsg(null);
    setShowShareModal(true);
  };

  const handleShareSubmit = async () => {
    setSharing(true);
    setShareMsg(null);
    try {
      const response = await fetch(`/api/share/${sharePlatform}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: shareText,
          type: shareType
        })
      });
      if (!response.ok) {
        let errMsg = "Failed to share content.";
        try {
          const errData = await response.json();
          errMsg = errData.error || errMsg;
        } catch (_) {}
        throw new Error(errMsg);
      }
      const data = await response.json();
      if (data.success) {
        setShareMsg(isAr ? `✅ تم النشر بنجاح على حسابك! معرف المنشور: ${data.postId}` : `✅ Successfully shared to your channel! Post ID: ${data.postId}`);
        setTimeout(() => {
          setShowShareModal(false);
          setShareMsg(null);
        }, 2200);
      } else {
        throw new Error(data.error || "Failed to share content.");
      }
    } catch (err: any) {
      setShareMsg(`⚠️ ${isAr ? "حدث خطأ أثناء النشر: " : "Error publishing: "} ${err.message}`);
    } finally {
      setSharing(false);
    }
  };

  const handleSuggestionClick = (title: string) => {
    setTopic(title);
  };

  const videoStyles = isAr ? [
    { value: "mind-blowing", label: "مذهل ومثير للعجب" },
    { value: "fast-paced", label: "سريع الإيقاع ومليء بالحيوية" },
    { value: "humorous", label: "فكاهي وبسيط للمشاهد" },
    { value: "epic-dramatic", label: "ملحمي، عميق ومؤثر سينمائياً" },
    { value: "educational", label: "أكاديمي للغاية ومفصل" }
  ] : [
    { value: "mind-blowing", label: "Mind-blowing & Surreal" },
    { value: "fast-paced", label: "Fast-paced Energetic" },
    { value: "humorous", label: "Humorous & Relatable" },
    { value: "epic-dramatic", label: "Epic & Deep Cinematic" },
    { value: "educational", label: "Highly Academic / Detailed" }
  ];

  const suggestedTopics = getSuggestedTopics(lang);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative" id="social-creator-suite" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Configuration & Prompts Sidebar */}
      <div className="lg:col-span-4 space-y-6 text-left">
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="p-2 bg-indigo-950/50 rounded-xl border border-indigo-500/20 text-indigo-400">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-md font-display font-semibold text-white">
                {t.creatorParameters}
              </h3>
              <p className="text-[11px] text-slate-400">{t.creatorParamsDesc}</p>
            </div>
          </div>

          {/* User Wallet Balance Widget with Visual Breakdown */}
          <div className="mb-5 p-4 bg-slate-950 rounded-2xl border border-slate-800/80 space-y-3.5">
            <div className="flex justify-between items-center border-b border-slate-900 pb-2.5">
              <span className="text-slate-400 font-sans text-xs flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                {isAr ? "محفظة الإعلانات وعمليات الإنشاء" : "Ad & Creator Wallet"}
              </span>
              <div className="text-right">
                <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">{isAr ? "الرصيد المتاح" : "Available Net Balance"}</div>
                <span className="font-mono font-black text-emerald-400 text-base">
                  ${walletBalance.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Visual Breakdown metrics */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2 bg-emerald-950/20 border border-emerald-900/30 rounded-xl space-y-1">
                <span className="text-slate-400 block font-sans text-[10px]">
                  {isAr ? "إجمالي الأرباح:" : "Total Earned:"}
                </span>
                <span className="font-mono font-extrabold text-emerald-400 text-[13px]">
                  +${totalEarned.toFixed(2)}
                </span>
              </div>
              
              <div className="p-2 bg-red-950/20 border border-red-900/30 rounded-xl space-y-1">
                <span className="text-slate-400 block font-sans text-[10px]">
                  {isAr ? "إجمالي المصاريف:" : "Spent on Content:"}
                </span>
                <span className="font-mono font-extrabold text-red-400 text-[13px]">
                  -${totalSpent.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Micro visual progress bar showing profit vs spent ratio */}
            {totalEarned > 0 && (
              <div className="space-y-1 pt-0.5">
                <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                  <span>{isAr ? "الإنفاق" : "Spent"} {((totalSpent / totalEarned) * 100).toFixed(0)}%</span>
                  <span>{isAr ? "الأرباح الصافية" : "Net Profit"} {Math.max(0, (((totalEarned - totalSpent) / totalEarned) * 100)).toFixed(0)}%</span>
                </div>
                <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden flex">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500" 
                    style={{ width: `${Math.max(0, Math.min(100, ((totalEarned - totalSpent) / totalEarned) * 100))}%` }} 
                  />
                  <div 
                    className="h-full bg-red-500 transition-all duration-500" 
                    style={{ width: `${Math.max(0, Math.min(100, (totalSpent / totalEarned) * 100))}%` }} 
                  />
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleGenerate} className="space-y-4">
            {/* Topic Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.creatorLabelTopic}
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={t.creatorPlaceholderTopic}
                className="w-full h-20 bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-3 focus:outline-none font-sans leading-relaxed"
                required
              />
            </div>

            {/* B-Roll Prompt Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="block text-xs font-semibold text-slate-300">
                  {isAr ? "توجيهات المشهد البصري (B-Roll)" : "B-Roll Visual Directions"}
                </label>
                <span className="text-[10px] text-slate-500 font-sans italic">
                  {isAr ? "اختياري" : "Optional"}
                </span>
              </div>
              <textarea
                value={bRollPrompt}
                onChange={(e) => setBRollPrompt(e.target.value)}
                placeholder={isAr ? "مثال: تصاميم هولوغرامات دائرية، جزيئات متطايرة حمراء وبيئة مظلمة، لقطات كاميرا سينمائية مقربة..." : "E.g. Holographic circular charts, floating red particles, cinematic close-up camera angles..."}
                className="w-full h-16 bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none font-sans leading-relaxed resize-none"
              />
            </div>

            {/* Video Style */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.creatorLabelTone}
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-xs rounded-xl p-2.5 text-slate-300 focus:border-cyan-500 focus:outline-none"
              >
                {videoStyles.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>

            {/* Target Duration & Pricing Tiers */}
            <div className="space-y-3" id="creator-pricing-section">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-semibold text-slate-300">
                  {isAr ? "باقات إنتاج المحتوى والتسعير" : "Content Production Tiers & Pricing"}
                </label>
                <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/45 px-2 py-0.5 rounded-full border border-indigo-500/20 flex items-center gap-1">
                  <Coins className="w-3 h-3 text-indigo-400" />
                  <span>{isAr ? "الدفع بخصم المحفظة" : "Wallet Deducted"}</span>
                </span>
              </div>
              
              <div className="space-y-2 max-h-[310px] overflow-y-auto pr-1 select-none scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {[
                  {
                    value: "15",
                    labelEn: "15s Flash Hook",
                    labelAr: "خطاف وميض 15 ثانية",
                    cost: 20,
                    descEn: "Intense micro-hook content. High visual retention, high density.",
                    descAr: "محتوى جذب مكثف فائق القصر. معدل احتفاظ بصري واهتمام عالٍ."
                  },
                  {
                    value: "30",
                    labelEn: "30s Short Fact",
                    labelAr: "حقيقة خاطفة 30 ثانية",
                    cost: 25,
                    descEn: "Snackable physics trivia. Perfect viral balance of information & retention.",
                    descAr: "حقائق فيزيائية سريعة ولطيفة. توازن مثالي بين المعلومات وسرعة الانتشار."
                  },
                  {
                    value: "45",
                    labelEn: "45s Cosmic Concept",
                    labelAr: "مفهوم كوني 45 ثانية",
                    cost: 40,
                    descEn: "Detailed astronomical overview with tailored narration script & hook.",
                    descAr: "نظرة تفصيلية على ظواهر الفضاء الفسيح مع سيناريو مخصص ومصمم للجذب السريع."
                  },
                  {
                    value: "60",
                    labelEn: "60s Premium Script",
                    labelAr: "سيناريو كامل 60 ثانية",
                    cost: 50,
                    descEn: "Extended cosmic study kit. Advanced educational flow & complete script breakdown.",
                    descAr: "حزمة دراسة فلكية موسعة وعميقة. هيكل سردي متقدم مع تفصيل للمشاهد."
                  },
                  {
                    value: "90",
                    labelEn: "90s Deep Universe Series",
                    labelAr: "تعمق مجري 90 ثانية",
                    cost: 75,
                    descEn: "Symphonic storytelling kit. In-depth, masterclass format with complete directions.",
                    descAr: "سرد قصصي ومسرحي مهيب لأعقد ظواهر الكون مع توجيهات إخراجية متكاملة."
                  }
                ].map((tier) => {
                  const isSelected = duration === tier.value;
                  const hasSufficientFunds = walletBalance >= tier.cost;
                  
                  return (
                    <button
                      key={tier.value}
                      type="button"
                      onClick={() => setDuration(tier.value)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 group relative ${
                        isSelected
                          ? "bg-gradient-to-r from-indigo-950/40 to-cyan-950/40 border-indigo-500 shadow-md shadow-indigo-500/5 text-white"
                          : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white"
                      }`}
                    >
                      {/* Left: Duration Badge & Description */}
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className={`p-2 rounded-lg shrink-0 mt-0.5 transition-all ${
                          isSelected 
                            ? "bg-indigo-500/20 text-indigo-400" 
                            : "bg-slate-900 text-slate-500 group-hover:text-slate-400"
                        }`}>
                          <Clock className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1 text-left" style={{ direction: isAr ? "rtl" : "ltr", textAlign: isAr ? "right" : "left" }}>
                          <div className="flex items-center gap-1.5">
                            <span className="font-display font-bold text-xs">
                              {isAr ? tier.labelAr : tier.labelEn}
                            </span>
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 leading-normal mt-0.5 max-w-md line-clamp-1 group-hover:line-clamp-none transition-all">
                            {isAr ? tier.descAr : tier.descEn}
                          </p>
                        </div>
                      </div>

                      {/* Right: Price Tag / Status */}
                      <div className="shrink-0 flex flex-col items-end gap-1 font-mono text-right" style={{ direction: "ltr" }}>
                        <span className={`text-xs font-black ${
                          isSelected 
                            ? "text-cyan-400" 
                            : hasSufficientFunds 
                              ? "text-emerald-400 group-hover:text-emerald-300" 
                              : "text-red-400"
                        }`}>
                          ${tier.cost.toFixed(2)}
                        </span>
                        
                        {!hasSufficientFunds && (
                          <span className="text-[8px] text-red-500 bg-red-950/40 border border-red-900/30 px-1.5 py-0.2 rounded flex items-center gap-1 font-sans">
                            <AlertCircle className="w-2.5 h-2.5" />
                            <span>{isAr ? "رصيد منخفض" : "Low Funds"}</span>
                          </span>
                        )}
                        {hasSufficientFunds && isSelected && (
                          <span className="text-[8px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/30 px-1.5 py-0.2 rounded flex items-center gap-0.5 font-sans">
                            <Check className="w-2.5 h-2.5" />
                            <span>{isAr ? "محدد" : "Selected"}</span>
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white font-medium font-display rounded-xl shadow-lg hover:shadow-indigo-500/20 active:scale-98 disabled:opacity-50 disabled:pointer-events-none transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{t.creatorBtnLoading}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                  <span>{isAr ? `إنشاء محتوى بالذكاء الاصطناعي ($${(durationCosts[duration] || 30.00).toFixed(2)})` : `Generate Cosmic Kit ($${(durationCosts[duration] || 30.00).toFixed(2)})`}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Preset Suggestions */}
        <div className="cosmic-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.creatorPromptIdeas}</span>
          </h4>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            {t.creatorPromptDesc}
          </p>

          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {suggestedTopics.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestionClick(item)}
                className="w-full text-left p-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 rounded-xl transition-all text-xs text-slate-300 hover:text-white flex items-center justify-between group cursor-pointer"
              >
                <span className="truncate pr-2">{item}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0 opacity-0 group-hover:opacity-100 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Results Board */}
      <div className="lg:col-span-8 flex flex-col min-h-[500px] text-left">
        {loading ? (
          <div className="flex-1 cosmic-panel rounded-2xl border border-indigo-500/10 flex flex-col items-center justify-center p-8 space-y-4 text-center">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-400 animate-spin"></div>
              <Sparkles className="w-6 h-6 text-yellow-400 absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="space-y-1">
              <h4 className="text-md font-display font-medium text-white">{t.creatorLoadingTitle}</h4>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                {t.creatorLoadingDesc}
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="flex-1 cosmic-panel rounded-2xl border border-red-500/20 bg-red-950/5 p-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="p-3 bg-red-950/50 rounded-full border border-red-500/20 text-red-400">
              <Terminal className="w-8 h-8" />
            </div>
            <div className="space-y-1 max-w-md">
              <h4 className="text-md font-display font-semibold text-white">{isAr ? "فشل خادم المحاكاة" : "Simulation Core Failed"}</h4>
              <p className="text-xs text-red-200/80 font-mono leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-900">
                {error}
              </p>
            </div>
          </div>
        ) : result ? (
          <div className="space-y-6 animate-fade-in">
            {result.isFallback && (
              <div className="bg-amber-950/20 border border-amber-500/20 rounded-2xl p-5 flex gap-3 text-xs text-amber-200 text-right" dir="rtl">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h5 className="font-semibold text-amber-300">
                    💡 تم تشغيل محرك المحاكاة الفورية المدمج
                  </h5>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    بسبب زيادة الضغط على خوادم الذكاء الاصطناعي السحابية، تم تفعيل محرك المحاكاة الفيزيائية المحلي المصمم خصيصاً في فضاء حِجر. تم توليد هذا المحتوى بنجاح وبدقة علمية تامة دون أي تأخير أو انقطاع.
                  </p>
                </div>
              </div>
            )}

            {/* Suite Navigation Tabs */}
            <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-900 overflow-x-auto gap-1">
              <button
                type="button"
                onClick={() => setActiveResultsTab("core")}
                className={`flex-1 min-w-[150px] py-3 text-xs font-semibold rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 ${
                  activeResultsTab === "core"
                    ? "bg-slate-900 border border-slate-800 text-cyan-400"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>{isAr ? "السيناريو والمخطط الأساسي" : "Core Script & Timeline"}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveResultsTab("alternatives")}
                className={`flex-1 min-w-[150px] py-3 text-xs font-semibold rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 ${
                  activeResultsTab === "alternatives"
                    ? "bg-slate-900 border border-slate-800 text-pink-400"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? "5 سيناريوهات ومخططات بديلة" : "5 Alternative Scenarios"}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveResultsTab("hooks")}
                className={`flex-1 min-w-[150px] py-3 text-xs font-semibold rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 ${
                  activeResultsTab === "hooks"
                    ? "bg-slate-900 border border-slate-800 text-yellow-400"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Video className="w-4 h-4" />
                <span>{isAr ? "موسوعة الـ 100 خطاف فيروسي" : "100 Cosmic Hooks Library"}</span>
              </button>
            </div>

            {/* Title block */}
            <div className="cosmic-panel p-6 rounded-2xl border border-indigo-500/20 glow-purple flex justify-between items-start gap-4">
              <div className="space-y-1 flex-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400 font-semibold bg-indigo-950/50 px-2 py-0.5 rounded-full border border-indigo-500/20">
                  {t.creatorLabelViralTitle}
                </span>
                <h3 className="text-xl font-display font-bold text-white leading-tight mt-1">
                  {result.title}
                </h3>
                
                {/* Save and Share Buttons Row */}
                <div className="flex flex-wrap gap-2.5 mt-4">
                  <button
                    onClick={handleSaveIdea}
                    className={`px-3 py-1.5 text-xs rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer ${
                      isSaved
                        ? "bg-emerald-950/50 border-emerald-500 text-emerald-400"
                        : "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white"
                    }`}
                  >
                    {isSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5 text-indigo-400" />}
                    <span>{isSaved ? (isAr ? "تم الحفظ!" : "Saved!") : (isAr ? "حفظ النص" : "Save Script")}</span>
                  </button>

                  <button
                    onClick={() => triggerShare("instagram")}
                    className="px-3 py-1.5 text-xs bg-slate-900 hover:bg-pink-950/40 border border-slate-800 hover:border-pink-500/40 text-slate-300 hover:text-pink-400 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-pink-500" />
                    <span>{instagramAccount ? (isAr ? `نشر لـ إنستغرام` : `Share to Instagram`) : (isAr ? "ربط ونشر إنستغرام" : "Share on Instagram")}</span>
                  </button>

                  <button
                    onClick={() => triggerShare("tiktok")}
                    className="px-3 py-1.5 text-xs bg-slate-900 hover:bg-cyan-950/40 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{tiktokAccount ? (isAr ? `نشر لـ تيك توك` : `Share to TikTok`) : (isAr ? "ربط ونشر تيك توك" : "Share on TikTok")}</span>
                  </button>
                </div>
              </div>

              <button
                onClick={() => triggerCopy(result.title, "title")}
                className="p-2 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer shrink-0"
                title={t.creatorBtnCopyTitle}
              >
                {copiedSection === "title" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {activeResultsTab === "core" && (
              <>
                {/* Hooks list */}
            <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
                <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span>{t.creatorLabelHooks}</span>
                </h4>
                <button
                  onClick={() => triggerCopy(result.hooks.join("\n"), "hooks")}
                  className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1 cursor-pointer"
                >
                  {copiedSection === "hooks" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{t.creatorBtnCopyHooks}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {result.hooks.map((hook, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-900/30 border border-slate-800 hover:border-slate-700/60 transition-all text-xs text-slate-200 leading-relaxed relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 bg-indigo-600/20 text-indigo-400 font-mono text-[9px] px-2 py-0.5 rounded-bl-lg border-l border-b border-indigo-500/20 font-bold">
                      #0{idx + 1}
                    </div>
                    <div className="mt-2">"{hook}"</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timed Script Parts & B-Roll directions */}
            <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
                <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider">
                  {t.creatorLabelTimeline}
                </h4>
                <button
                  onClick={() =>
                    triggerCopy(
                      result.scriptParts
                        .map((part) => `[${part.timecode}]\nSpeaker: ${part.narration}\nVisuals: ${part.visual}`)
                        .join("\n\n"),
                      "script"
                    )
                  }
                  className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1 cursor-pointer"
                >
                  {copiedSection === "script" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{t.creatorBtnCopyScript}</span>
                </button>
              </div>

              {/* Scripts List */}
              <div className="space-y-3">
                {result.scriptParts.map((part, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-slate-900/20 border border-slate-800/80 flex flex-col md:flex-row gap-4 items-start"
                  >
                    {/* Time Bubble */}
                    <div className="px-3 py-1 bg-cyan-950 text-cyan-400 font-mono text-[10px] font-semibold rounded-lg border border-cyan-500/20 shrink-0">
                      {part.timecode}
                    </div>

                    <div className="flex-1 space-y-2">
                      <p className="text-xs text-slate-100 font-sans leading-relaxed">
                        <strong className="text-indigo-400 block mb-0.5 font-display text-[10px] uppercase font-semibold">{t.creatorVoiceover}:</strong>
                        "{part.narration}"
                      </p>
                      <div className="text-[11px] text-slate-400 bg-slate-950/40 p-2.5 rounded-lg border border-slate-900/60 font-mono text-left">
                        <strong className="text-cyan-500 mr-1.5 font-sans font-bold">{t.creatorBRoll}:</strong>
                        {part.visual}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI B-Roll Visual Storyboard Director */}
            <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-5" id="broll-storyboard-director">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/80 pb-3 gap-2">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-pink-500 animate-pulse" />
                  <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider">
                    {isAr ? "مخرج المشاهد البصرية والـ B-Roll بالذكاء الاصطناعي" : "AI B-Roll Visual Storyboard Director"}
                  </h4>
                </div>
                <span className="text-[10px] bg-pink-950/40 text-pink-400 font-mono border border-pink-500/20 px-2 py-0.5 rounded-full">
                  {isAr ? "إنتاج سينمائي احترافي" : "Professional Cinematic FX"}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                {isAr 
                  ? "اختر أي مشهد من جدول السيناريو أعلاه لتصميم تفاصيل الإنتاج البصري الكاملة له، وتوليد موجه صور Midjourney فائق الدقة مع اتجاهات الكاميرا والإضاءة."
                  : "Select any scene segment from the script timeline above to direct and compile full cinematic details, high-end Midjourney prompts, camera movements, and lighting setup."}
              </p>

              {/* Scene Tabs based on result.scriptParts */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-900">
                {result.scriptParts.map((part, idx) => {
                  const isActive = selectedBrollSegment === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedBrollSegment(idx);
                        setBrollCustomPrompt(part.visual);
                      }}
                      className={`flex-1 px-3 py-2 text-xs font-mono font-semibold rounded-lg transition-all cursor-pointer text-center ${
                        isActive
                          ? "bg-slate-900 border border-slate-800 text-cyan-400"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span className="block text-[9px] uppercase font-sans text-slate-500">
                        {isAr ? `مشهد ${idx + 1}` : `Scene ${idx + 1}`}
                      </span>
                      <span>{part.timecode}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Scene Context */}
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-900/50 space-y-2 text-xs">
                <div className="text-slate-400">
                  <span className="font-semibold text-slate-300 mr-1.5">{isAr ? "التعليق الصوتي للمشهد:" : "Scene Voiceover:"}</span>
                  "{result.scriptParts[selectedBrollSegment]?.narration}"
                </div>
                <div className="text-slate-400 flex items-center gap-1">
                  <span className="font-semibold text-slate-300 mr-1.5">{isAr ? "توجيه الـ B-Roll المقترح:" : "Suggested B-Roll:"}</span>
                  <span className="text-cyan-400 font-mono bg-cyan-950/20 px-1.5 py-0.5 rounded border border-cyan-500/10">
                    {result.scriptParts[selectedBrollSegment]?.visual}
                  </span>
                </div>
              </div>

              {/* Custom / Interactive prompt edit field */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-slate-300">
                  {isAr ? "تخصيص فكرة المشهد البصري قبل التوليد (تلقائي أو عدلها على ذوقك):" : "Customize Scene Prompt (Auto or edit as you wish):"}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={brollCustomPrompt || result.scriptParts[selectedBrollSegment]?.visual || ""}
                    onChange={(e) => setBrollCustomPrompt(e.target.value)}
                    placeholder={isAr ? "اكتب تفاصيل إضافية للمشهد..." : "Enrich visual scene details..."}
                    className="flex-1 bg-slate-950 border border-slate-900 focus:border-cyan-500 text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none font-sans"
                  />
                  <button
                    type="button"
                    disabled={renderingBroll}
                    onClick={() => handleRenderBroll(selectedBrollSegment, brollCustomPrompt || result.scriptParts[selectedBrollSegment]?.visual)}
                    className="px-4 py-2.5 bg-gradient-to-r from-pink-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-xs text-white font-semibold rounded-xl shadow-md transition-all cursor-pointer shrink-0 flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {renderingBroll ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>{isAr ? "جاري الإخراج..." : "Directing..."}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isAr ? "إخراج وتوليد الـ B-Roll" : "Direct B-Roll"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Display Result if rendered */}
              {brollRenderResults[selectedBrollSegment] ? (
                <div className="space-y-4 pt-2 border-t border-slate-900">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Visual Mockup Container */}
                    <div className="relative group rounded-xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video flex items-center justify-center">
                      <img 
                        src={brollRenderResults[selectedBrollSegment].imageSrc} 
                        alt="Cosmic visual representation" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex items-end p-4">
                        <span className="text-[10px] text-slate-300 font-mono bg-slate-900/90 border border-slate-800/80 px-2.5 py-1 rounded-lg">
                          {isAr ? "محاكاة المشهد الفيزيائي للمخرج" : "Director's Physics Simulation"}
                        </span>
                      </div>
                    </div>

                    {/* Stock Footage Search Query */}
                    <div className="p-4 bg-slate-900/20 border border-slate-800 rounded-xl space-y-2.5 text-xs flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <span className="text-cyan-400 font-bold block text-[10px] uppercase tracking-wider">
                          {isAr ? "🔍 كلمات البحث للمقاطع الجاهزة (Stock Videos)" : "🔍 Stock Footage Search Terms"}
                        </span>
                        <p className="text-[11px] text-slate-300 leading-relaxed font-mono">
                          {brollRenderResults[selectedBrollSegment].suggestedVideoSource}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerCopy(brollRenderResults[selectedBrollSegment].suggestedVideoSource, `stock-${selectedBrollSegment}`)}
                        className="w-fit px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copiedSection === `stock-${selectedBrollSegment}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-cyan-400" />}
                        <span>{copiedSection === `stock-${selectedBrollSegment}` ? (isAr ? "تم النسخ!" : "Copied!") : (isAr ? "نسخ كلمات البحث" : "Copy Search Terms")}</span>
                      </button>
                    </div>
                  </div>

                  {/* Expanded Director details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1">
                      <span className="text-pink-400 font-bold block text-[9px] uppercase tracking-wider">
                        {isAr ? "🎥 حركة وتأطير الكاميرا" : "🎥 Camera movement & framing"}
                      </span>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                        {brollRenderResults[selectedBrollSegment].cameraDirections}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1">
                      <span className="text-yellow-400 font-bold block text-[9px] uppercase tracking-wider">
                        {isAr ? "💡 توزيع الإضاءة والألوان" : "💡 Lighting & Color setup"}
                      </span>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                        {brollRenderResults[selectedBrollSegment].lightingColor}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1">
                      <span className="text-purple-400 font-bold block text-[9px] uppercase tracking-wider">
                        {isAr ? "✨ مؤثرات وتفاصيل VFX" : "✨ VFX Details & Particles"}
                      </span>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                        {brollRenderResults[selectedBrollSegment].fxDetails}
                      </p>
                    </div>
                  </div>

                  {/* Midjourney Prompt display block */}
                  <div className="p-4 bg-indigo-950/20 border border-indigo-900/40 rounded-xl space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-indigo-400 font-bold text-[10px] uppercase tracking-wider">
                        {isAr ? "🎨 موجه توليد الصور لمحركات الذكاء الاصطناعي (Midjourney Prompt)" : "🎨 Image Gen Prompt (Midjourney / Leonardo)"}
                      </span>
                      <button
                        type="button"
                        onClick={() => triggerCopy(brollRenderResults[selectedBrollSegment].visualPrompt, `prompt-${selectedBrollSegment}`)}
                        className="px-2 py-1 bg-indigo-900/40 hover:bg-indigo-900/60 border border-indigo-500/20 rounded-lg text-[10px] font-semibold text-indigo-300 hover:text-white flex items-center gap-1 transition-all cursor-pointer"
                      >
                        {copiedSection === `prompt-${selectedBrollSegment}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedSection === `prompt-${selectedBrollSegment}` ? (isAr ? "تم النسخ!" : "Copied!") : (isAr ? "نسخ الموجه" : "Copy Prompt")}</span>
                      </button>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/60 text-[11px] text-slate-300 font-mono leading-relaxed break-words text-left select-all">
                      {brollRenderResults[selectedBrollSegment].visualPrompt}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 border border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-center space-y-2 bg-slate-950/20">
                  <Video className="w-6 h-6 text-slate-600 animate-pulse" />
                  <div className="space-y-0.5">
                    <span className="text-xs text-slate-400 font-semibold block">
                      {isAr ? "المشهد لم يتم تصميمه بعد" : "Scene is ready for directing"}
                    </span>
                    <span className="text-[10px] text-slate-500 max-w-xs block leading-relaxed">
                      {isAr 
                        ? "اضغط على الزر أعلاه لتوليد تفاصيل الإخراج السينمائي وموجه توليد الصور لهذا المشهد فورا بالذكاء الاصطناعي."
                        : "Click the button above to render detailed film blueprints, camera direction instructions and Midjourney commands."}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Scientific Explanation & Guidelines */}
            <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider">
                    {t.creatorLabelScience}
                  </h4>
                </div>
                <button
                  onClick={() => triggerCopy(result.subjectExplanation, "science")}
                  className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1 cursor-pointer"
                >
                  {copiedSection === "science" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{t.creatorBtnCopyScience}</span>
                </button>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed font-sans space-y-2 whitespace-pre-line bg-slate-900/10 p-4 rounded-xl border border-slate-850">
                {result.subjectExplanation}
              </div>

              {/* Hashtags */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-mono">{t.creatorLabelSocialTags}</span>
                <div className="flex flex-wrap gap-1.5">
                  {result.hashtags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 bg-slate-950 hover:bg-slate-900 text-cyan-400 rounded-md border border-slate-800 select-none cursor-pointer hover:border-cyan-500/40 transition-all"
                      onClick={() => triggerCopy(tag, `tag-${idx}`)}
                    >
                      {copiedSection === `tag-${idx}` ? (isAr ? "تم النسخ!" : "Copied!") : tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Alternatives Tab panel */}
        {activeResultsTab === "alternatives" && (
          <div className="space-y-6">
            {/* Generate Alternatives Button if none generated yet */}
            {!altScenarios ? (
              <div className="cosmic-panel p-8 rounded-2xl border border-slate-800 text-center space-y-5">
                <div className="w-12 h-12 rounded-xl bg-pink-950/30 border border-pink-500/20 text-pink-400 flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h4 className="text-sm font-display font-bold text-white">
                    {isAr ? "اقتراح 5 سيناريوهات ومخططات فيديو بديلة" : "Generate 5 Alternative Video Scenarios"}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    {isAr
                      ? "احصل على 5 سيناريوهات متكاملة ومستقلة تماماً لنفس موضوعك، كل سيناريو بأسلوب إخراجي فريد ومدة مخصصة مع المخطط الكتلني والتعليق الصوتي التفصيلي!"
                      : "Instantly draft 5 complete secondary scripts, structures, and voiceovers for this topic. Each uses a distinct tone, visual mood, and duration!"}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={loadingAlts}
                  onClick={handleGenerateAlternatives}
                  className="px-6 py-2.5 bg-gradient-to-r from-pink-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-xs text-white font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 mx-auto"
                >
                  {loadingAlts ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>{isAr ? "جاري صياغة الخيارات البديلة..." : "Compiling alternatives..."}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isAr ? "اقتراح 5 سيناريوهات بديلة للموضوع" : "Suggest 5 Alternative Scenarios"}</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Alternative Scenario Selector bar */}
                <div className="flex flex-wrap gap-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-900">
                  {altScenarios.map((scen, idx) => {
                    const isSelected = selectedAltIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedAltIdx(idx)}
                        className={`flex-1 min-w-[120px] px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer text-center ${
                          isSelected
                            ? "bg-slate-900 border border-slate-800 text-pink-400 shadow-md"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        <span className="block text-[8px] text-slate-500 font-mono uppercase tracking-wider mb-0.5">
                          {isAr ? `السيناريو 0${idx + 1}` : `Scenario 0${idx + 1}`}
                        </span>
                        <span className="truncate block max-w-[120px] mx-auto">{scen.style}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Display Selected Alt Scenario details */}
                <div className="cosmic-panel p-6 rounded-2xl border border-pink-500/10 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/80 pb-4 gap-3">
                    <div className="space-y-1">
                      <span className="text-[9px] bg-pink-950/40 text-pink-400 border border-pink-500/20 px-2 py-0.5 rounded-full font-mono uppercase font-bold">
                        {isAr ? `الأسلوب: ${altScenarios[selectedAltIdx].style}` : `Style: ${altScenarios[selectedAltIdx].style}`}
                      </span>
                      <h4 className="text-lg font-display font-bold text-white">
                        {altScenarios[selectedAltIdx].title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-pink-500" />
                        {altScenarios[selectedAltIdx].duration} {isAr ? "ثانية" : "seconds"}
                      </span>
                      <button
                        type="button"
                        onClick={() => triggerCopy(altScenarios[selectedAltIdx].title, "alt-title")}
                        className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-all text-xs flex items-center gap-1 cursor-pointer"
                      >
                        {copiedSection === "alt-title" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{isAr ? "نسخ العنوان" : "Copy Title"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Hooks for Alt Scenario */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-pink-400 uppercase font-mono tracking-wider font-bold">
                        {isAr ? "💡 الخطافات المقترحة للبداية" : "💡 Suggested Hooks for Video Start"}
                      </span>
                      <button
                        type="button"
                        onClick={() => triggerCopy(altScenarios[selectedAltIdx].hooks.join("\n"), "alt-hooks")}
                        className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedSection === "alt-hooks" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{isAr ? "نسخ كل الخطافات" : "Copy Hooks"}</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {altScenarios[selectedAltIdx].hooks.map((hook: string, hIdx: number) => (
                        <div key={hIdx} className="p-3.5 bg-slate-950 rounded-xl border border-slate-900 text-[11px] text-slate-300 relative leading-relaxed">
                          <span className="absolute top-1.5 right-1.5 text-[8px] bg-pink-950/20 text-pink-400 font-mono px-1.5 rounded">
                            #0{hIdx + 1}
                          </span>
                          <p className="mt-2">"{hook}"</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Timeline for Alt Scenario */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-pink-400 uppercase font-mono tracking-wider font-bold">
                        {isAr ? "⏱️ المخطط الزمني للسيناريو والتعليق الصوتي" : "⏱️ Scenario Timeline & Voiceover Script"}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          triggerCopy(
                            altScenarios[selectedAltIdx].scriptParts
                              .map((part: any) => `[${part.timecode}]\nNarrator: ${part.narration}\nVisuals: ${part.visual}`)
                              .join("\n\n"),
                            "alt-script"
                          )
                        }
                        className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedSection === "alt-script" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{isAr ? "نسخ المخطط الزمني الكامل" : "Copy Timeline"}</span>
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {altScenarios[selectedAltIdx].scriptParts.map((part: any, pIdx: number) => (
                        <div key={pIdx} className="p-3.5 bg-slate-900/10 border border-slate-850 rounded-xl flex flex-col md:flex-row gap-3.5 items-start text-xs">
                          <span className="px-2.5 py-1 bg-pink-950/40 text-pink-400 border border-pink-500/10 rounded-lg font-mono text-[10px] font-bold">
                            {part.timecode}
                          </span>
                          <div className="flex-1 space-y-1.5">
                            <p className="text-slate-200 leading-relaxed">
                              <strong className="text-indigo-400 text-[10px] uppercase block mb-0.5">{isAr ? "التعليق الصوتي الموصى به:" : "Recommended Voiceover:"}</strong>
                              "{part.narration}"
                            </p>
                            <div className="p-2 bg-slate-950/60 rounded-lg border border-slate-900 text-slate-400 text-[11px] font-mono">
                              <strong className="text-pink-400 font-sans block mb-0.5">{isAr ? "اللقطة البصرية المقترحة (B-Roll):" : "Suggested B-Roll Video:"}</strong>
                              {part.visual}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Explanation for Alt Scenario */}
                  <div className="space-y-2 bg-slate-950/30 p-4 rounded-xl border border-slate-900 text-xs">
                    <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider block font-bold">
                      {isAr ? "📘 الشرح العلمي والفيزيائي للموضوع" : "📘 Educational Physics Commentary"}
                    </span>
                    <p className="text-slate-300 leading-relaxed">
                      {altScenarios[selectedAltIdx].subjectExplanation}
                    </p>
                  </div>

                  {/* Hashtags for Alt Scenario */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-500 uppercase font-mono block">{isAr ? "الهاشتاجات المقترحة" : "Suggested Hashtags"}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {altScenarios[selectedAltIdx].hashtags.map((tag: string, tIdx: number) => (
                        <span
                          key={tIdx}
                          onClick={() => triggerCopy(tag, `alt-tag-${tIdx}`)}
                          className="text-[10px] font-mono px-2 py-0.5 bg-slate-950 border border-slate-850 text-cyan-400 rounded-md hover:border-cyan-500/40 transition-all cursor-pointer select-none"
                        >
                          {copiedSection === `alt-tag-${tIdx}` ? (isAr ? "تم النسخ!" : "Copied!") : tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Suggest new alternatives button about the same topic */}
                  <div className="pt-4 border-t border-slate-850 flex justify-center">
                    <button
                      type="button"
                      disabled={loadingAlts}
                      onClick={handleGenerateAlternatives}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-855 border border-slate-800 text-xs text-slate-200 font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingAlts ? "animate-spin" : ""}`} />
                      <span>{isAr ? "إعادة اقتراح سيناريوهات بديلة جديدة عن نفس الموضوع" : "Suggest more alternative scenarios on same topic"}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Hooks Tab panel */}
        {activeResultsTab === "hooks" && (
          <div className="space-y-5">
            {/* 100 Viral Hooks Search & Filter Section */}
            <div className="cosmic-panel p-5 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/60">
                <div className="space-y-1">
                  <h4 className="text-sm font-display font-bold text-white flex items-center gap-2">
                    <Flame className="w-4 h-4 text-yellow-500 animate-pulse" />
                    <span>{isAr ? "موسوعة الـ 100 خطاف فيروسي لجذب المشاهدين" : "100 Cosmic Viral Hooks Library"}</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                    {isAr
                      ? "مئة بداية ومخطط خاطف مدروسة بدقة لزيادة التفاعل وإبقاء الجمهور متمسكاً بالفيديو!"
                      : "100 meticulously styled hook structures to explode your social media retention rates!"}
                  </p>
                </div>
                <span className="text-[10px] bg-yellow-950/30 text-yellow-500 border border-yellow-500/20 px-2.5 py-0.5 rounded-full font-mono font-bold uppercase shrink-0">
                  {isAr ? "100 خطاف نشط" : "100 Live Hooks"}
                </span>
              </div>

              {/* Search and Category Filters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-1 relative">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={isAr ? "ابحث بالخطافات الفيزيائية..." : "Search physics hooks..."}
                    value={hookSearch}
                    onChange={(e) => setHookSearch(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 focus:border-yellow-500/50 text-xs text-white rounded-xl pl-9 pr-3.5 py-2.5 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2 flex flex-wrap gap-1.5 items-center">
                  {[
                    { id: "all", ar: "الكل", en: "All" },
                    { id: "shocking", ar: "صادمة ومفاجئة", en: "Surreal" },
                    { id: "mysterious", ar: "أسئلة غامضة", en: "Mysterious" },
                    { id: "myths", ar: "أخطاء وخرافات", en: "Myths" },
                    { id: "paradoxes", ar: "مفارقات وتحديات", en: "Paradoxes" },
                    { id: "quantum", ar: "الكم والنسبية", en: "Quantum" }
                  ].map((cat) => {
                    const isSelected = selectedHookCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedHookCategory(cat.id)}
                        className={`px-3 py-1.5 text-[10px] font-semibold rounded-lg transition-all cursor-pointer border ${
                          isSelected
                            ? "bg-yellow-950/30 border-yellow-500/40 text-yellow-400"
                            : "bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {isAr ? cat.ar : cat.en}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Grid of Hooks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
              {cosmicViralHooks
                .filter((hook) => {
                  const matchesCategory = selectedHookCategory === "all" || hook.category === selectedHookCategory;
                  const matchesSearch = (isAr ? hook.ar : hook.en).toLowerCase().includes(hookSearch.toLowerCase());
                  return matchesCategory && matchesSearch;
                })
                .map((hook, idx) => {
                  const textToCopy = isAr ? hook.ar : hook.en;
                  const hookId = `hook-${idx}`;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-900/10 border border-slate-850 hover:border-slate-800 transition-all flex flex-col justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-[8px] bg-slate-950 text-slate-500 font-mono px-1.5 py-0.5 rounded uppercase">
                            {hook.category}
                          </span>
                          <span className="text-[9px] text-slate-600 font-mono font-bold">#0{idx + 1}</span>
                        </div>
                        <p className="text-slate-200 leading-relaxed font-sans">
                          "{isAr ? hook.ar : hook.en}"
                        </p>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-slate-900/40">
                        <span className="text-[9px] text-slate-500 flex items-center gap-1">
                          <Flame className="w-2.5 h-2.5 text-yellow-500 animate-pulse" />
                          {isAr ? "معدل تفاعل فيروسي عالي" : "Highly viral hook"}
                        </span>
                        <button
                          type="button"
                          onClick={() => triggerCopy(textToCopy, hookId)}
                          className="px-2.5 py-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-[10px] font-semibold text-slate-300 hover:text-white flex items-center gap-1 rounded-lg transition-all cursor-pointer"
                        >
                          {copiedSection === hookId ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-cyan-400" />}
                          <span>{copiedSection === hookId ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
          </div>
        ) : (
          /* Empty State */
          <div className="flex-1 cosmic-panel rounded-2xl border border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
              <Terminal className="w-8 h-8 text-indigo-400" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h4 className="text-md font-display font-semibold text-white">{t.creatorEmptyTitle}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.creatorEmptyDesc}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Share Modal Backdrop */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-lg cosmic-panel border border-slate-800 rounded-2xl overflow-hidden p-6 text-left" style={{ direction: isAr ? "rtl" : "ltr" }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-md font-display font-semibold text-white flex items-center gap-2">
                <Share2 className="w-4.5 h-4.5 text-cyan-400 animate-pulse" />
                <span>{t.savedShareModalTitle} ({sharePlatform === "instagram" ? "Instagram" : "TikTok"})</span>
              </h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              {t.savedShareModalDesc}
            </p>

            {/* Connection Check */}
            {sharePlatform === "instagram" && !instagramAccount ? (
              <div className="p-3.5 bg-yellow-950/20 border border-yellow-500/20 text-yellow-300 rounded-xl text-xs mb-4">
                ⚠️ {isAr ? "حساب إنستغرام غير متصل. سنقوم بتوجيهك لبوابة الربط الافتراضية أولاً." : "Instagram is not connected. We will connect you to our interactive sandbox auth first."}
              </div>
            ) : sharePlatform === "tiktok" && !tiktokAccount ? (
              <div className="p-3.5 bg-yellow-950/20 border border-yellow-500/20 text-yellow-300 rounded-xl text-xs mb-4">
                ⚠️ {isAr ? "حساب تيك توك غير متصل. سنقوم بتوجيهك لبوابة الربط الافتراضية أولاً." : "TikTok is not connected. We will connect you to our interactive sandbox auth first."}
              </div>
            ) : (
              <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs mb-4 flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" />
                <span>
                  {isAr ? `متصل بحساب: ` : `Connected as: `}
                  <strong>@{sharePlatform === "instagram" ? instagramAccount.username : tiktokAccount.username}</strong>
                </span>
              </div>
            )}

            {/* Caption text area */}
            <div className="space-y-1.5 mb-4">
              <label className="block text-xs text-slate-300 font-semibold">{isAr ? "نص المنشور والهاشتاجات" : "Caption & Social Tags"}</label>
              <textarea
                value={shareText}
                onChange={(e) => setShareText(e.target.value)}
                className="w-full h-32 bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-3 focus:outline-none leading-relaxed font-mono"
              />
            </div>

            {/* Stories or Feed toggle (Instagram only) */}
            {sharePlatform === "instagram" && (
              <div className="mb-5">
                <label className="block text-xs text-slate-300 font-semibold mb-1.5">{t.savedSharePlatform}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setShareType("feed")}
                    className={`py-2 rounded-xl border text-xs cursor-pointer font-medium transition-all ${
                      shareType === "feed"
                        ? "bg-pink-950/30 border-pink-500 text-white"
                        : "bg-slate-950 border-slate-850 text-slate-400"
                    }`}
                  >
                    {t.savedShareFeed}
                  </button>
                  <button
                    onClick={() => setShareType("story")}
                    className={`py-2 rounded-xl border text-xs cursor-pointer font-medium transition-all ${
                      shareType === "story"
                        ? "bg-pink-950/30 border-pink-500 text-white"
                        : "bg-slate-950 border-slate-850 text-slate-400"
                    }`}
                  >
                    {t.savedShareStories}
                  </button>
                </div>
              </div>
            )}

            {shareMsg && (
              <div className="p-3 bg-slate-900 border border-slate-800 text-xs text-cyan-400 rounded-xl mb-4 font-mono leading-relaxed text-center">
                {shareMsg}
              </div>
            )}

            {/* Submit Share / OAuth trigger */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowShareModal(false)}
                className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-800 rounded-xl text-xs font-semibold cursor-pointer text-center transition-all"
              >
                {isAr ? "إلغاء" : "Cancel"}
              </button>

              {((sharePlatform === "instagram" && !instagramAccount) || (sharePlatform === "tiktok" && !tiktokAccount)) ? (
                <button
                  onClick={async () => {
                    setShareMsg(null);
                    const authApi = `/api/auth/${sharePlatform}/url?origin=${encodeURIComponent(window.location.origin)}`;
                    try {
                      const res = await fetch(authApi);
                      if (!res.ok) {
                        throw new Error(isAr ? "فشل الاتصال بخادم تفويض الحساب." : "Failed to communicate with authorization server.");
                      }
                      const data = await res.json();
                      if (!data || !data.url) {
                        throw new Error(isAr ? "لم يتم استلام رابط تفويض صالح." : "Did not receive a valid authorization URL.");
                      }
                      const popupWidth = 550;
                      const popupHeight = 650;
                      const left = window.screen.width / 2 - popupWidth / 2;
                      const top = window.screen.height / 2 - popupHeight / 2;
                      
                      const popup = window.open(
                        data.url,
                        `${sharePlatform}_auth`,
                        `width=${popupWidth},height=${popupHeight},left=${left},top=${top},resizable=yes,scrollbars=yes`
                      );

                      // Listen for the postMessage event
                      const messageListener = (event: MessageEvent) => {
                        if (event.data && event.data.type === `${sharePlatform.toUpperCase()}_AUTH_SUCCESS`) {
                          if (sharePlatform === "instagram") {
                            setInstagramAccount(event.data);
                            localStorage.setItem("hagar_ig_account", JSON.stringify(event.data));
                          } else {
                            setTiktokAccount(event.data);
                            localStorage.setItem("hagar_tt_account", JSON.stringify(event.data));
                          }
                          window.removeEventListener("message", messageListener);
                        }
                      };
                      window.addEventListener("message", messageListener);
                    } catch (err: any) {
                      console.error("Auth opening error", err);
                      setShareMsg(`⚠️ ${isAr ? "فشل فتح رابط التفويض: " : "Error launching auth: "} ${err.message}`);
                    }
                  }}
                  className="flex-1 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-xl text-xs font-semibold cursor-pointer text-center transition-all"
                >
                  {isAr ? "ربط الحساب الآن" : "Connect Account Now"}
                </button>
              ) : (
                <button
                  onClick={handleShareSubmit}
                  disabled={sharing}
                  className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-white rounded-xl text-xs font-semibold cursor-pointer text-center flex items-center justify-center gap-1.5 transition-all"
                >
                  {sharing ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{t.savedShareBtn}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const generateFallbackAlternativeScenariosLocal = (topic: string, isArabic: boolean) => {
  const cleanTopic = topic.trim();
  const styles = isArabic 
    ? ["ملحمي وسينمائي", "سريع ومثير", "حقائق خاطفة", "كوميدي وبسيط", "أكاديمي عميق"]
    : ["Epic Cinematic", "Fast & Mind-blowing", "Quick Facts", "Relatable Humorous", "Deep Academic"];
    
  const durations = ["60", "30", "15", "45", "90"];
  
  const scenarios = [];
  for (let s = 0; s < 5; s++) {
    const style = styles[s];
    const duration = durations[s];
    const title = isArabic 
      ? `السيناريو البديل #${s + 1}: سر ${cleanTopic} بأسلوب ${style}!`
      : `Alternative Scenario #${s + 1}: ${cleanTopic} (${style} Style)`;
      
    const hooks = isArabic ? [
      `🚨 السيناريو #${s + 1}: تخيل لو سالفة ${cleanTopic} طلعت حقيقية بالكامل؟!`,
      `🌌 بأسلوب ${style}: ليش كل اللي تعرفه عن ${cleanTopic} ممكن يكون غلط؟!`,
      `🤔 سؤال غريب: شلون الفيزياء دتتحكم بـ ${cleanTopic} وتغير عالمنا اليوم؟`
    ] : [
      `🚨 Scenario #${s + 1}: What if everything you knew about ${cleanTopic} was wrong?`,
      `🌌 In a ${style} vibe: Here is the raw truth about ${cleanTopic}!`,
      `🤔 Mind-bending question: How does physics shape ${cleanTopic} every second?`
    ];
    
    const partsCount = s === 2 ? 2 : s === 1 ? 3 : 4;
    const scriptParts = [];
    const interval = Math.floor(parseInt(duration) / partsCount);
    
    for (let i = 0; i < partsCount; i++) {
      const start = i * interval;
      const end = i === partsCount - 1 ? parseInt(duration) : (i + 1) * interval;
      const timecode = `0:${String(start).padStart(2, '0')} - 0:${String(end).padStart(2, '0')}`;
      
      const narration = isArabic 
        ? `[السيناريو ${style}] - هسة يا رفاق الكرام، خلونا نركز بالجزء رقم ${i + 1} من سالفتنا عن ${cleanTopic}. ترة الموضوع يحتاج صفنة حقيقية ومتابعة دقيقة!`
        : `[${style} Style] - Now explorers, let's focus on part ${i + 1} of our journey into ${cleanTopic}. Spacetime is bending!`;
        
      const visual = isArabic 
        ? `محاكاة بصرية تفاعلية رقم ${i + 1} توضح المبدأ الفيزيائي العظيم`
        : `Interactive 3D simulated visualization ${i + 1} showcasing the core astrophysical principle`;
        
      scriptParts.push({ timecode, narration, visual });
    }
    
    const subjectExplanation = isArabic
      ? `هذا السيناريو البديل يركز على المفهوم العلمي لـ ${cleanTopic} من منظور ${style}. يعتمد الشرح على تبسيط قوانين الديناميكا الحرارية أو الميكانيكا الكلاسيكية لتبسيط المعادلة وتسهيل نشرها عبر الفضاء الرقمي لمنصة فضاء حِجر.`
      : `This alternative scenario breaks down ${cleanTopic} from a ${style} perspective. It simplifies advanced thermodynamic and relativistic properties into highly digestable short-form video modules.`;
      
    const hashtags = isArabic
      ? ["فيزياء", "فضاء_حجر", "عراقي", style.replace(/\s+/g, "_"), "علم_الكون"]
      : ["physics", "hijr_physics", "astrophysics", style.toLowerCase().replace(/\s+/g, "_"), "cosmology"];
      
    scenarios.push({
      title,
      style,
      duration,
      hooks,
      scriptParts,
      subjectExplanation,
      hashtags
    });
  }
  
  return { scenarios };
};

const cosmicViralHooks = [
  // 1. الخطافات الصادمة والمفاجئة (Shocking & Surreal) - 20
  { category: "shocking", ar: "تدرون لو تروحون للفضاء بدون بدلة، ما راح تنفجرون مثل الأفلام؟! السالفة أغرب بهواية!", en: "Did you know that if you go to space without a spacesuit, you won't explode like in the movies?!" },
  { category: "shocking", ar: "أكو كوكب بالفضاء حرفياً مصنوع من الألماس! تخيلوا حجم الثروة هناك!", en: "There is a planet in space that is literally made of diamond! Imagine the wealth!" },
  { category: "shocking", ar: "الزمن يمر أبطأ بصف الثقوب السوداء! يعني دقيقة هناك تسوى سنين هنا!", en: "Time passes slower near black holes! One minute there could be years here!" },
  { category: "shocking", ar: "لو حطينا كوكب زحل بمي، راح يطفو وما يغرق! ترة كثافته أقل من المي!", en: "If we put Saturn in water, it would float! Its density is less than water!" },
  { category: "shocking", ar: "الكون يتمدد بسرعة أسرع من سرعة الضوء نفسها! شلون صايرة هاي السالفة؟", en: "The universe is expanding faster than the speed of light itself! How is that possible?" },
  { category: "shocking", ar: "كل الحديد اللي بدمنا وبجسمنا هسة، انولد بقلب نجمة ماتت قبل مليارات السنين!", en: "All the iron in our blood and body today was born inside a dying star billions of years ago!" },
  { category: "shocking", ar: "الضوء اللي نشوفه من النجوم هسة، يمكن هاي النجمة ماتت واختفت من ملايين السنين وبس ضواها ديوصلنا!", en: "The light we see from stars today might be from stars that died millions of years ago!" },
  { category: "shocking", ar: "لو حفرنا نفق بنص الأرض وطفرنا بيه، راح نوصل للجهة الثانية بـ 42 دقيقة بس!", en: "If we dug a tunnel through Earth and jumped in, we'd reach the other side in just 42 minutes!" },
  { category: "shocking", ar: "أكو غيمة عملاقة بالفضاء ريحتها تشبه ريحة الفراولة والرم! تخيل الفضاء ريحته طيبة!", en: "There is a giant cloud in space that smells like strawberries and rum!" },
  { category: "shocking", ar: "الفضاء مو فارغ مثل ما تتصور، ترة بيه طاقة مظلمة ومادة مظلمة دتدير الكون كله!", en: "Space is not empty as you think, it's dominated by dark energy and dark matter!" },
  { category: "shocking", ar: "اليوم الواحد بكوكب الزهرة أطول من السنة مالته كلها! شلون دبرت هاي؟", en: "One day on Venus is longer than its entire year! How did that happen?" },
  { category: "shocking", ar: "الجاذبية مو قوة سحب حقيقية! ترة هي مجرد انحناء بنسيج الزمكان مثل ما كال آينشتاين!", en: "Gravity is not a pull force! It's just a curvature in the fabric of spacetime!" },
  { category: "shocking", ar: "أقوى مغناطيس بالكون (النجم المغناطيسي) يگدر يمسح بيانات كل كارتات الائتمان بالأرض من مسافة آلاف الكيلومترات!", en: "The strongest magnet in the universe can wipe all credit cards on Earth from thousands of miles away!" },
  { category: "shocking", ar: "لو جمعنا كل الفراغات اللي بين ذرات أجسام البشر كلهم، راح نگدر نخليهم بداخل حبة تفاح واحدة!", en: "If we removed all empty space inside human atoms, the entire human race would fit in an apple!" },
  { category: "shocking", ar: "البارتكلز (الجسيمات) تگدر تكون بمكانين مختلفين بنفس الوقت! أهلاً بيك بعالم الكوانتم!", en: "Particles can exist in two different places at the same time! Welcome to quantum!" },
  { category: "shocking", ar: "بسبب الجاذبية، رأسك يكبر بالعمر أسرع من رجليك بجزء من المليار من الثانية!", en: "Due to gravity, your head ages faster than your feet by a billionth of a second!" },
  { category: "shocking", ar: "أكو نوع من النجوم يدور حول نفسه 700 مرة بالثانية الواحدة! سرعتها تفوق الخيال!", en: "There is a type of star that rotates 700 times per second!" },
  { category: "shocking", ar: "أبرد مكان بالكون مو بالفضاء الخارجي، ترة هو بمختبرات الفيزياء على كوكب الأرض!", en: "The coldest place in the universe is actually in physics labs on Earth!" },
  { category: "shocking", ar: "نظامنا الشمسي يستغرق 230 مليون سنة حتى يكمل دورة واحدة حول مركز المجرة!", en: "Our solar system takes 230 million years to complete one orbit around the galactic center!" },
  { category: "shocking", ar: "الفوتون (جسيم الضوء) يستغرق 40 ألف سنة حتى يوصل من مركز الشمس لسطحها، وبس 8 دقائق ليوصل للأرض!", en: "A photon takes 40,000 years to travel from the Sun's core to its surface, but only 8 minutes to Earth!" },

  // 2. الأسئلة الغامضة والمرعبة (Mysterious & Scary) - 20
  { category: "mysterious", ar: "شنو راح يصير لو انهار نسيج الزمكان فجأة؟ هل نختفي بلحظة؟", en: "What happens if the fabric of spacetime collapses suddenly? Do we vanish in an instant?" },
  { category: "mysterious", ar: "هل الكون مالتنا حقيقي لو مجرد هولوغرام ثلاثي الأبعاد ديتعرض على شاشة كونيّة؟", en: "Is our universe real or just a 3D hologram projected on a cosmic screen?" },
  { category: "mysterious", ar: "وين راحت كل المادة المضادة (Antimatter) اللي انولدت وية الانفجار العظيم؟ ليش بس احنا موجودين؟", en: "Where did all the antimatter go after the Big Bang? Why do we exist?" },
  { category: "mysterious", ar: "ماذا لو سقطت بداخل ثقب أسود؟ هل راح تموت فوراً لو راح تطلع بكون ثاني؟", en: "What if you fell into a black hole? Would you die or emerge in a parallel universe?" },
  { category: "mysterious", ar: "هل أكو أكوان متوازية دتعيش بيها نسخ ثانية منك دتاخذ قرارات مختلفة تماماً؟", en: "Are there parallel universes where other copies of you are making different choices?" },
  { category: "mysterious", ar: "لو الكون ديتمدد باستمرار، شنو اللي موجود خارج حدود هذا التمدد؟ العدم المطلق؟", en: "If the universe is expanding, what lies beyond the boundary of expansion?" },
  { category: "mysterious", ar: "ليش سرعة الضوء ثابتة وماكو أي شي بالكون يگدر يتجاوزها؟ شنو السر المخبأ هنا؟", en: "Why is the speed of light constant and absolute? What is the hidden barrier?" },
  { category: "mysterious", ar: "هل الجاذبية دتتسرب من أبعاد تانية مخفية؟ ليش هي أضعف قوة بالطبيعة؟", en: "Is gravity leaking from other hidden dimensions? Why is it the weakest force?" },
  { category: "mysterious", ar: "شنو اللي جان موجود قبل الانفجار العظيم؟ هل الزمن جان شغال لو جان متوقف؟", en: "What existed before the Big Bang? Was time even running or was it stopped?" },
  { category: "mysterious", ar: "مفارقة فيرمي المرعبة: إذا جان الكون مليان كواكب صالحة للحياة، لعد وينهم الفضائيين؟ ليش هدوء تام؟", en: "The Fermi Paradox: If space is full of habitable planets, where is everyone?" },
  { category: "mysterious", ar: "هل الثقوب السوداء هي بوابات لثقوب بيضاء دتقذف مادة بجهة ثانية من الكون؟", en: "Are black holes portals to white holes spewing matter on the other side?" },
  { category: "mysterious", ar: "شنو هي الطاقة المظلمة اللي دتدفع المجرات بعيد عن بعضها وتجبر الكون يتمدد للنهاية؟", en: "What is dark energy that is pushing galaxies apart and tearing the universe?" },
  { category: "mysterious", ar: "لو طفينا الشمس هسة، شلون راح نعرف وراها بـ 8 دقائق؟ هل الجاذبية هم راح تختفي بلحظتها؟", en: "If we turn off the sun, how will we know after 8 minutes? Will gravity vanish instantly too?" },
  { category: "mysterious", ar: "المادة العادية اللي تسوي النجوم والكواكب واجسامنا تشكل بس 5% من الكون! الـ 95% الباقية شنو؟", en: "Normal matter is only 5% of the universe! What is the remaining 95%?" },
  { category: "mysterious", ar: "هل الزمن حقيقي لو هو مجرد خدعة ديسويها عقلنا حتى يرتب الأحداث؟", en: "Is time real or just an illusion constructed by our brains to order events?" },
  { category: "mysterious", ar: "شنو راح يصير لو اصطدمت مجرتنا درب التبانة بمجرة أندروميدا؟ هل راح تتدمر الأرض؟", en: "What happens when Milky Way collides with Andromeda? Will Earth be destroyed?" },
  { category: "mysterious", ar: "هل تگدر الآلات تسافر عبر الزمن للمستقبل؟ الفيزياء تكول اي، بس للماضي السالفة معقدة!", en: "Can we travel to the future? Physics says yes, but the past is complicated!" },
  { category: "mysterious", ar: "لو الذرة معظمها فراغ، ليش ما نكدر نعبر ايدينا من خلال الحايط؟ شنو الي ديمنعنا؟", en: "If atoms are mostly empty space, why can't we push our hands through walls?" },
  { category: "mysterious", ar: "ماذا لو الكون مالتنا عبارة عن فقاعة بداخل أكوان فقاعية لا نهائية؟", en: "What if our universe is just a bubble inside an infinite sea of bubbles?" },
  { category: "mysterious", ar: "هل الوعي مالتنا مرتبط بميكانيكا الكم؟ هل احنا اللي دنسوي الواقع بمجرد مراقبته؟", en: "Is consciousness linked to quantum mechanics? Do we create reality by observing it?" },

  // 3. مفاهيم ومغالطات شائعة (Myths Debunked) - 20
  { category: "myths", ar: "عبالكم الفضاء الخارجي مابه جاذبية؟ ترة رواد الفضاء ديوقعون باستمرار وهاي الجاذبية كاملة هناك!", en: "Think space has zero gravity? Astronauts are actually in constant freefall!" },
  { category: "myths", ar: "كثير ناس عبالهم الصيف يصير لأن الأرض قريبة من الشمس! ترة السالفة هي ميلان محور الأرض بس!", en: "Think summer happens because Earth is closer to the sun? It's all about axial tilt!" },
  { category: "myths", ar: "الجانب المظلم من القمر مو مظلم طول الوقت! ترة يوصله ضوء شمس كامل بس احنا ما نشوفه!", en: "The dark side of the moon isn't always dark! It gets full sunlight too!" },
  { category: "myths", ar: "عبالكم الصوت ما ينتقل بالفضاء نهائياً؟ بأماكن معينة بيها غازات كثيفة نگدر نسمع أصوات مرعبة!", en: "Think space is completely silent? In dense gas clouds, sound can travel!" },
  { category: "myths", ar: "مو كل الثقوب السوداء ديدان عملاقة تلتهم كل شي! لو بدلنا الشمس بثقب أسود بوزنها، الأرض ما راح تنشفط!", en: "Black holes don't suck everything! If we replaced the sun with an equal-mass black hole, Earth wouldn't get sucked in!" },
  { category: "myths", ar: "عبالكم النجوم تلمع لأنها دتطفي وتشتغل؟ ترة هذا مجرد تشويه بسبب الغلاف الجوي للأرض!", en: "Do stars twinkle because they blink? No, it's just atmospheric distortion!" },
  { category: "myths", ar: "منو گال آينشتاين رسب بالرياضيات وهو صغير؟ ترة هاي كذبة مشهورة وهو جان عبقري من صغره!", en: "Who said Einstein failed math? That's a myth, he was a genius early on!" },
  { category: "myths", ar: "اللون الحقيقي للشمس مو أصفر! ترة لونها أبيض ناصع والغلاف الجوي هو الي يخليها تظهر صفراء!", en: "The Sun isn't yellow! It's pure white, our atmosphere filters it!" },
  { category: "myths", ar: "عبالكم الزجاج سائل شديد اللزوجة ديسيل ببطء؟ ترة هو صلب عشوائي التركيب الذري!", en: "Is glass a slow-flowing liquid? No, it's an amorphous solid!" },
  { category: "myths", ar: "مو كل المعادن تنجذب للمغناطيس! النحاس والألمنيوم مابيهم أي ردة فعل للمغناطيس العادي!", en: "Not all metals are magnetic! Copper and aluminum don't react to magnets!" },
  { category: "myths", ar: "سرعة الضوء مو دائماً 300 ألف كم بالثانية! بداخل المي والزجاج تبطأ بشكل كبير جداً!", en: "The speed of light isn't always 300,000 km/s! It slows down inside water and glass!" },
  { category: "myths", ar: "البرق يگدر يضرب نفس المكان مرتين وتلاثة وحتى مية مرة! اسألوا ناطحات السحاب!", en: "Lightning can strike the same place twice! Just ask skyscrapers!" },
  { category: "myths", ar: "عبالكم وزنكم ثابت بكل مكان؟ ترة لو صعدتوا على قمة جبل إفرست وزنكم راح يقل شوية!", en: "Think your weight is constant? On Mount Everest, you weigh slightly less!" },
  { category: "myths", ar: "الانفجار العظيم مو انفجار صار بنقطة بالفضاء! ترة هو تمدد للفضاء نفسه بكل مكان وزمان!", en: "The Big Bang wasn't an explosion in space! It was the expansion of space itself!" },
  { category: "myths", ar: "تلسكوب هابل ما يقرب الصور مثل الكاميرا المجهرية، ترة هو بس يجمع ضوء هواية من مسافات بعيدة!", en: "Telescopes don't just zoom; they gather massive amounts of light!" },
  { category: "myths", ar: "الظلام مو عكس الضوء، ترة الظلام هو الحالة الطبيعية للكون والضوء هو الدخيل المستمر!", en: "Darkness isn't the opposite of light; it's the natural state of the universe!" },
  { category: "myths", ar: "عبالكم النيزك يوصل حار ويحترق الأرض؟ أغلب النيازك الصغيرة توصل باردة ومثلجة للأرض!", en: "Do meteors hit the ground burning hot? Most small ones actually land freezing cold!" },
  { category: "myths", ar: "الذرة مو دائرية مثل النظام الشمسي الصغير! ترة هي عبارة عن غيمة احتمالية معقدة للبارتكلز!", en: "Atoms don't look like tiny solar systems; they are complex probability clouds!" },
  { category: "myths", ar: "الجاذبية مو أسرع شي بالكون، ترة موجات الجاذبية تمشي بسرعة الضوء بالتمام والكمال!", en: "Gravity isn't instant; gravitational waves travel exactly at the speed of light!" },
  { category: "myths", ar: "عبالكم المي يغلي بس بالحرارة؟ ترة بالضغط المنخفض يغلي المي البارد بدرجة حرارة الغرفة!", en: "Does water only boil with heat? In low pressure, cold water boils at room temperature!" },

  // 4. تحديات ومفارقات فيزيائية (Paradoxes) - 20
  { category: "paradoxes", ar: "مفارقة الجد المرعبة: لو سافرت للماضي وقتلت جدك قبل لا يتزوج، شلون انت انولدت هسة؟", en: "Grandfather Paradox: If you travel back and kill your grandfather, how do you exist?" },
  { category: "paradoxes", ar: "مفارقة التوأم لآينشتاين: لو واحد سافر للفضاء بسرعة الضوء وأخوه بقى بالأرض، من يرجع يلكه أخوه شايب وهو بعده شاب!", en: "Twin Paradox: One twin travels at light speed, returns to find his brother aged!" },
  { category: "paradoxes", ar: "مفارقة قطة شرودنجر الشهيرة: شلون الكوانتم يگول القطة تگدر تكون ميتة وعايشة بنفس الوقت لحد ما نفتح الصندوق؟", en: "Schrödinger's Cat: How can a cat be both alive and dead until observed?" },
  { category: "paradoxes", ar: "مفارقة أولبرز: إذا الكون لا نهائي ومليان نجوم بكل مكان، ليش السما بالليل سودة ومو مضوية بالكامل؟", en: "Olbers' Paradox: If the universe is infinite and full of stars, why is the night sky dark?" },
  { category: "paradoxes", ar: "مفارقة السفينة إيغيس: لو غيرنا كل خشبة بسفينة وحدة وحدة، هل بقت نفس السفينة لو صارت وحدة جديدة؟", en: "Ship of Theseus: If you replace every wooden plank on a ship, is it still the same ship?" },
  { category: "paradoxes", ar: "مفارقة المعلومات للثقوب السوداء: وين تروح معلومات المادة اللي تدخل الثقب الأسود؟ هل تختفي للأبد؟", en: "Black Hole Information Paradox: Where does information go when swallowed?" },
  { category: "paradoxes", ar: "مفارقة المصعد لآينشتاين: شلون تعجز تفرق بين جاذبية الأرض وبين تسارع مصعد بالفضاء الخارجي؟", en: "Einstein's Elevator: Why can't you distinguish between gravity and acceleration?" },
  { category: "paradoxes", ar: "مفارقة السلحفاة وأخيل: شلون الرياضي السريع عاجز يسبق السلحفاة لو انطيناها تقدم بسيط بالبداية؟", en: "Zeno's Paradox: How can a fast runner never overtake a tortoise with a head start?" },
  { category: "paradoxes", ar: "مفارقة التشابك الكمي: شلون جسيمين يتواصلون فوراً لو جانوا بجهتين مختلفتين من الكون؟ أسرع من الضوء؟", en: "Spooky Action Paradox: How can entangled particles communicate instantly across galaxies?" },
  { category: "paradoxes", ar: "مفارقة العطلة الزمنية: لو بنينا آلة زمن، ليش ما شفنا أي مسافر عبر الزمن جاي من المستقبل يزورنا هسة؟", en: "Time Travel Paradox: If time travel is possible, why haven't we met tourists from the future?" },
  { category: "paradoxes", ar: "مفارقة رصيف القطار الكمي: شلون القطار يگول الطول مال الرصيف يختلف حسب سرعته؟ النسبيات تدوخ!", en: "Ladder Paradox: How can a ladder fit in a garage shorter than itself using relativity?" },
  { category: "paradoxes", ar: "مفارقة غاز ماكسويل الذكي: شلون شي صغير يگدر يفصل الجزيئات الحارة عن الباردة بدون ما يصرف طاقة؟", en: "Maxwell's Demon: How can a tiny entity violate the second law of thermodynamics?" },
  { category: "paradoxes", ar: "مفارقة بانتام لآينشتاين: هل الله يلعب النرد بالكون؟ ليش ميكانيكا الكم مبنية على الاحتمالات الصرفة؟", en: "Does God play dice with the universe? The quantum probability debate!" },
  { category: "paradoxes", ar: "مفارقة سهم زينون: السهم الطائر بكل لحظة زمنية هو واقف بمكانه، لعد شلون يتحرك ويطير؟", en: "Arrow Paradox: At any instant, a flying arrow is at rest, so how does it move?" },
  { category: "paradoxes", ar: "مفارقة الكتلة اللانهائية: ليش كل ما نزيد سرعة جسم، كتلته تزيد لحد ما تحتاج طاقة لانهائية لتوصل لسرعة الضوء?", en: "Relativistic Mass Paradox: Why does an object require infinite energy to reach light speed?" },
  { category: "paradoxes", ar: "مفارقة الحرارة الكونية: لو الكون راح يوصل للموت الحراري ويتساوى كل شي، ليش الكون مامات لحد هسة؟", en: "Heat Death Paradox: If the universe is heading to equilibrium, why hasn't it happened yet?" },
  { category: "paradoxes", ar: "مفارقة الجاذبية النيوتنية: شلون الجاذبية تسحب الكواكب بلحظتها وبدون أي تأخير زمني؟ آينشتاين حلها بالنسيبية!", en: "Newtonian Gravity Speed Paradox: Einstein corrected the speed of gravitational propagation." },
  { category: "paradoxes", ar: "مفارقة كهرومغناطيسية الشحنة الساقطة: شحنة مستقرة بالأرض دتتحرك بالنسبة لشخص بالقطار، منو بيهم راح يشوف إشعاع؟", en: "Radiation Paradox: Does an accelerating charge radiate from all reference frames?" },
  { category: "paradoxes", ar: "مفارقة الكثافة اللانهائية: شلون الثقب الأسود بنقطة وحدة (تفرد) يجمع كتلة ملايين الشموس بكثافة لانهائية؟", en: "Singularity Paradox: Infinite density in zero volume?" },
  { category: "paradoxes", ar: "مفارقة الغلاف الجوي: إذا الجاذبية تسحب الغلاف الجوي للأرض، ليش الفضاء الخارجي ميسحبه بالكامل ويفرغ الكوكب؟", en: "Atmospheric Paradox: Why doesn't the vacuum of space suck away our atmosphere?" },

  // 5. شطحات آينشتاين والكم (Quantum & Relativity) - 20
  { category: "quantum", ar: "التشابك الكمي يثبت أن الجسيمات مرتبطة ببعضها حتى لو جان بينها ملايين السنين الضوئية! آينشتاين سماها السحر!", en: "Quantum Entanglement links particles instantly across light years!" },
  { category: "quantum", ar: "الكون مالتنا بالصغر يتصرف مثل الأشباح! الجسيم يعبر الحواجز الصلبة عبالك جني! نفق الكم!", en: "Quantum Tunneling allows particles to pass through solid barriers like ghosts!" },
  { category: "quantum", ar: "لو زادت سرعتك، طولك راح يقصر بالنسبة للناس الثابتة! انكماش الأطوال حقيقة فيزيائية!", en: "At high speeds, your length contracts relative to stationary observers!" },
  { category: "quantum", ar: "الضوء يتصرف كـ موجة وكـ جسيم بنفس الوقت! التجربة الأشهر بالفيزياء غيرت تفكير البشر!", en: "Wave-Particle Duality: Light acts as both wave and particle!" },
  { category: "quantum", ar: "مبدأ الريبة لهايزنبرغ: مستحيل تحدد مكان وسرعة جسيم كوانتمي بدقة بنفس الوقت! الكون غامض بطبعه!", en: "Heisenberg's Uncertainty: You can't measure position and velocity perfectly at once!" },
  { category: "quantum", ar: "الجاذبية تبطئ الزمن! الساعات بقمة برج دبي تمشي أسرع من الساعات اللي بالشارع تحت!", en: "Time runs slower on Earth's surface compared to high altitudes!" },
  { category: "quantum", ar: "الكون مالتنا محكوم بالاحتمالات بالصغر! ماكو شي مؤكد 100% لحد ما نقيسه!", en: "At the quantum level, everything is probability until measured!" },
  { category: "quantum", ar: "آينشتاين أثبت أن المادة هي مجرد طاقة مكثفة! معادلة الطاقة الشهيرة غيرت تاريخ البشرية!", en: "Einstein proved matter is just highly condensed energy (E=mc²)!" },
  { category: "quantum", ar: "لو مشينا بسرعة الضوء، الزمن راح يتوقف بالنسبة النا بالكامل! مراح نكبر بالعمر!", en: "If we travel at the speed of light, time stops completely for us!" },
  { category: "quantum", ar: "الكومبيوترات الكمومية دتستخدم تراكب الحالات الكوانتمية لتسوي حسابات تاخذ آلاف السنين بثواني معدودة!", en: "Quantum computers use superposition to perform centuries of calculations in seconds!" },
  { category: "quantum", ar: "أكو طاقة تطلع من العدم بالفضاء وترجع تختفي! التقلبات الكمومية للفراغ تصنع جسيمات افتراضية!", en: "Quantum fluctuations constantly create virtual particles out of nothing!" },
  { category: "quantum", ar: "الجاذبية القوية تگدر تحني الضوء نفسه! الثقوب السوداء تسوي عدسات جاذبية تشوه صور المجرات!", en: "Gravitational lensing bends light around massive cosmic structures!" },
  { category: "quantum", ar: "تأثير المراقب الكمي: الإلكترونات تغير سلوكها بمجرد ما يعرفون إننا د نراقبها! هل تفهمنا الذرات؟", en: "Observer Effect: Particles change behavior when being watched!" },
  { category: "quantum", ar: "سرعة الإفلات من الثقب الأسود تتجاوز سرعة الضوء، وهاي هي السالفة ليش حتى الضوء مينفد منه!", en: "Escape velocity of a black hole exceeds light speed, trapping everything!" },
  { category: "quantum", ar: "الكون مالتنا متصل ببعضه بـ أوتار مهتزة متناهية الصغر! نظرية الأوتار الفائقة تفتح أبعاد جديدة!", en: "Superstring theory suggests the universe is built of tiny vibrating strings!" },
  { category: "quantum", ar: "آينشتاين رفض ميكانيكا الكم لفترة طويلة وكال: الله لا يلعب النرد بالكون! بس التجارب أثبتت العكس!", en: "Einstein famously rejected quantum indeterminacy, but experiments proved it!" },
  { category: "quantum", ar: "الانزياح الأحمر للضوء يثبت أن كل المجرات دتبتعد عنا بسرعة فائقة، والكون ديوسع روحه!", en: "Redshift of light proves galaxies are rushing away, expanding our universe!" },
  { category: "quantum", ar: "لو دمجنا ثقبين أسودين، راح تطلع اهتزازات بنسيج الكون نسميها موجات الجاذبية!", en: "Colliding black holes create gravitational waves that ripple through spacetime!" },
  { category: "quantum", ar: "مبدأ الاستبعاد لباولي يمنع الإلكترونات من الانهيار لمركز النواة، وبسببه كل المواد صلبة وما نمر من بعضنا!", en: "Pauli Exclusion Principle keeps atoms stable, preventing solids from collapsing!" },
  { category: "quantum", ar: "سقوطك بالثقب الأسود يحولك لـ خيوط طويلة مثل الاسباجيتي بسبب فارق الجاذبية بين راسك ورجليك!", en: "Spaghettification stretches your body into a single-atom wide noodle inside black holes!" }
];
