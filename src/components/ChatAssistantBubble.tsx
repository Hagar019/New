import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, 
  Send, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Globe, 
  BookOpen, 
  Tv, 
  Trash2, 
  Bot, 
  ArrowLeftRight,
  Rocket,
  Volume2,
  VolumeX,
  Copy,
  Download,
  Compass,
  Lightbulb,
  Headphones,
  History,
  Share2
} from "lucide-react";
import { showToast } from "./ToastNotification";

interface Message {
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

interface ChatSession {
  id: string;
  title: string;
  messages: { role: "user" | "assistant"; text: string; timestamp: string }[];
  timestamp: string;
}

interface ChatAssistantBubbleProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

export const ChatAssistantBubble: React.FC<ChatAssistantBubbleProps> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "مرحباً بك في فضاء حِجر للفيزياء الفلكية! أنا **مساعد فضاء حِجر الذكي**، رفيقك الرسمي والوحيد للإجابة عن استفساراتك العلمية، المحاكاة الفيزيائية، وتوجيهك الفني داخل المنصة.\n\nلقد تم تزويدي بمعرفة كاملة بكافة أدوات المنصة الفخمة المتاحة لك لمساعدتك وتوجيه مدارك:\n\n1. **[nav:calculator|حاسبة الفيزياء الكونية 🧮]** لحل وفهم المعادلات خطوة بخطوة.\n2. **[nav:gravity-simulator|محاكي الجاذبية والمدارات 3D 🪐]** لخلق الثقوب السوداء ومتابعة انحناء الزمكان.\n3. **[nav:physics-game|ألعاب الآركيد الفيزيائية 🎮]** (تحدي استقرار المدارات ومحاكي التدفق Aero Stream الأنيق).\n4. **جناح المبدعين الكوني**: ويضم أداة توليد **[nav:creator|سيناريوهات الفيديوهات 🎬]**، ومصمم التقارير الفخمة **[nav:pdf-maker|محرر الـ PDF 📄]**، ومولد **[nav:video-subtitles|ترجمات الفيديوهات بالذكاء الاصطناعي 🎤]**.\n\nكيف يمكنني مساعدتك اليوم في رحلتك الاستكشافية الفخمة؟",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [showTip, setShowTip] = useState(false);
  const [activePromptCategory, setActivePromptCategory] = useState<"physics" | "creator" | "support">("physics");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Chat History & Share states
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [showHistoryView, setShowHistoryView] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedShareText, setSelectedShareText] = useState("");

  // Load chat sessions from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("hagar_chat_sessions_v1");
      if (stored) {
        const parsed = JSON.parse(stored) as ChatSession[];
        setSessions(parsed);
      }
    } catch (err) {
      console.error("Error loading chat sessions:", err);
    }
  }, []);

  const saveSession = (updatedMessages: Message[], targetSessionId: string | null) => {
    try {
      let nextSessionId = targetSessionId;
      let updatedSessions = [...sessions];

      // If we don't have an active session, create one
      if (!nextSessionId) {
        nextSessionId = "session_" + Date.now();
        setActiveSessionId(nextSessionId);
        
        // Use the first user message or first general question as the title
        const firstUserMsg = updatedMessages.find(m => m.role === "user");
        const titleText = firstUserMsg 
          ? (firstUserMsg.text.length > 30 ? firstUserMsg.text.substring(0, 30) + "..." : firstUserMsg.text)
          : "محادثة فيزيائية جديدة";

        const newSession: ChatSession = {
          id: nextSessionId,
          title: titleText,
          messages: updatedMessages.map(m => ({
            role: m.role,
            text: m.text,
            timestamp: m.timestamp.toISOString()
          })),
          timestamp: new Date().toISOString()
        };
        updatedSessions = [newSession, ...updatedSessions];
      } else {
        // Update existing session
        updatedSessions = updatedSessions.map(s => {
          if (s.id === nextSessionId) {
            return {
              ...s,
              messages: updatedMessages.map(m => ({
                role: m.role,
                text: m.text,
                timestamp: m.timestamp.toISOString()
              })),
              timestamp: new Date().toISOString()
            };
          }
          return s;
        });
      }

      setSessions(updatedSessions);
      localStorage.setItem("hagar_chat_sessions_v1", JSON.stringify(updatedSessions));
      return nextSessionId;
    } catch (err) {
      console.error("Error saving chat session:", err);
      return targetSessionId;
    }
  };

  const handleLoadSession = (session: ChatSession) => {
    setActiveSessionId(session.id);
    setMessages(session.messages.map(m => ({
      role: m.role,
      text: m.text,
      timestamp: new Date(m.timestamp)
    })));
    setShowHistoryView(false);
    showToast("تم استرجاع محادثتك الفيزيائية بنجاح!", "استرجاع المحادثة", "success");
  };

  const handleStartNewChat = () => {
    setActiveSessionId(null);
    setMessages([
      {
        role: "assistant",
        text: "مرحباً بك في فضاء حِجر للفيزياء الفلكية! أنا **مساعد فضاء حِجر الذكي**، رفيقك الرسمي والوحيد للإجابة عن استفساراتك العلمية، المحاكاة الفيزيائية، وتوجيهك الفني داخل المنصة.\n\nلقد تم تزويدي بمعرفة كاملة بكافة أدوات المنصة الفخمة المتاحة لك لمساعدتك وتوجيه مدارك:\n\n1. **[nav:calculator|حاسبة الفيزياء الكونية 🧮]** لحل وفهم المعادلات خطوة بخطوة.\n2. **[nav:gravity-simulator|محاكي الجاذبية والمدارات 3D 🪐]** لخلق الثقوب السوداء ومتابعة انحناء الزمكان.\n3. **[nav:physics-game|ألعاب الآركيد الفيزيائية 🎮]** (تحدي استقرار المدارات ومحاكي التدفق Aero Stream الأنيق).\n4. **جناح المبدعين الكوني**: ويضم أداة توليد **[nav:creator|سيناريوهات الفيديوهات 🎬]**، ومصمم التقارير الفخمة **[nav:pdf-maker|محرر الـ PDF 📄]**، ومولد **[nav:video-subtitles|ترجمات الفيديوهات بالذكاء الاصطناعي 🎤]**.\n\nكيف يمكنني مساعدتك اليوم في رحلتك الاستكشافية الفخمة؟",
        timestamp: new Date()
      }
    ]);
    setShowHistoryView(false);
    showToast("تم بدء محادثة ذكية جديدة!", "جلسة جديدة", "info");
  };

  const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent loading it
    if (window.confirm("هل أنت متأكد من رغبتك في حذف هذه المحادثة من السجل الكوني؟")) {
      const updated = sessions.filter(s => s.id !== sessionId);
      setSessions(updated);
      localStorage.setItem("hagar_chat_sessions_v1", JSON.stringify(updated));
      
      if (activeSessionId === sessionId) {
        setActiveSessionId(null);
        setMessages([
          {
            role: "assistant",
            text: "مرحباً بك في فضاء حِجر للفيزياء الفلكية! أنا **مساعد فضاء حِجر الذكي**، رفيقك الرسمي والوحيد للإجابة عن استفساراتك العلمية، المحاكاة الفيزيائية، وتوجيهك الفني داخل المنصة.\n\nلقد تم تزويدي بمعرفة كاملة بكافة أدوات المنصة الفخمة المتاحة لك لمساعدتك وتوجيه مدارك:\n\n1. **[nav:calculator|حاسبة الفيزياء الكونية 🧮]** لحل وفهم المعادلات خطوة بخطوة.\n2. **[nav:gravity-simulator|محاكي الجاذبية والمدارات 3D 🪐]** لخلق الثقوب السوداء ومتابعة انحناء الزمكان.\n3. **[nav:physics-game|ألعاب الآركيد الفيزيائية 🎮]** (تحدي استقرار المدارات ومحاكي التدفق Aero Stream الأنيق).\n4. **جناح المبدعين الكوني**: ويضم أداة توليد **[nav:creator|سيناريوهات الفيديوهات 🎬]**، ومصمم التقارير الفخمة **[nav:pdf-maker|محرر الـ PDF 📄]**، ومولد **[nav:video-subtitles|ترجمات الفيديوهات بالذكاء الاصطناعي 🎤]**.\n\nكيف يمكنني مساعدتك اليوم في رحلتك الاستكشافية الفخمة؟",
            timestamp: new Date()
          }
        ]);
      }
      showToast("تم حذف المحادثة من السجل الكوني بنجاح.", "حذف المحادثة", "info");
    }
  };

  // Auto scroll and trigger floating help tip after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTip(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  // Predefined prompts categorized for absolute professional feel
  const promptCategories = [
    { id: "physics", label: "الفيزياء والكون 🌌" },
    { id: "creator", label: "صناعة المحتوى 🎬" },
    { id: "support", label: "الدعم الفني 🛠️" }
  ] as const;

  const physicsPrompts = [
    {
      id: "quantum-quiz",
      label: "تحدي كوانتي سريع 🧠",
      icon: <Sparkles className="w-3.5 h-3.5 ml-1 text-purple-400" />,
      text: "أريد البدء في تحدي كوانتي سريع! اختبر معلوماتي الفيزيائية بسؤال تفاعلي شيق وممتع."
    },
    {
      id: "blackhole",
      label: "كيف أصنع ثقباً أسوداً؟ 🪐",
      icon: <Compass className="w-3.5 h-3.5 ml-1 text-pink-400" />,
      text: "كيف يمكنني استخدام محاكي الجاذبية ثلاثي الأبعاد لخلق ثقب أسود ومتابعة انحناء الزمكان التفاعلي؟"
    },
    {
      id: "time-dilation",
      label: "تمدد الزمن النسبي ⏳",
      icon: <Lightbulb className="w-3.5 h-3.5 ml-1 text-amber-400" />,
      text: "اشرح لي تمدد الزمن في النظرية النسبية الخاصة لأينشتاين بأسلوب ممتع وفخم وسهل الفهم."
    }
  ];

  const creatorPrompts = [
    {
      id: "high-cpc-idea",
      label: "أفكار فيديو فيزياء 🎬",
      icon: <Tv className="w-3.5 h-3.5 ml-1 text-indigo-400" />,
      text: "اقترح علي فكرة فيديو فيزياء فخمة لتبسيط العلوم، بأسلوب بصري تفاعلي مع سيناريو مقترح للبدء."
    },
    {
      id: "pdf-guide",
      label: "كيف أستخدم محرر الـ PDF؟ 📄",
      icon: <BookOpen className="w-3.5 h-3.5 ml-1 text-teal-400" />,
      text: "كيف أستغل أداة محرر ومصمم الـ PDF لكتابة ملخصات فيزيائية وتصديرها باحترافية وتصميم فخم؟"
    },
    {
      id: "translation-tool",
      label: "مترجم الفيديوهات الذكي 🎙️",
      icon: <Layers className="w-3.5 h-3.5 ml-1 text-rose-400" />,
      text: "كيف يمكن لمبدعي المحتوى استغلال أداة ترجمة الفيديوهات ومولد الترجمات بالذكاء الاصطناعي بالمنصة؟"
    }
  ];

  const supportPrompts = [
    {
      id: "dns-ssl",
      label: "تفعيل SSL وربط النطاق 🔒",
      icon: <Globe className="w-3.5 h-3.5 ml-1 text-cyan-400" />,
      text: "كيف أقوم بحل مشاكل تفعيل الـ SSL (الاتصال المشفر) وتعديل سجلات الـ DNS لتوجيه نطاق موقعي؟"
    },
    {
      id: "course-browse",
      label: "تصفح الكورسات الفخمة 📺",
      icon: <Tv className="w-3.5 h-3.5 ml-1 text-purple-400" />,
      text: "كيف أتصفح قنوات الكورسات الفيزيائية المتوفرة في فضاء حِجر وما هي الشروط والمميزات؟"
    },
    {
      id: "data-privacy",
      label: "أمان الخصوصية والبيانات 🛡️",
      icon: <ShieldCheck className="w-3.5 h-3.5 ml-1 text-emerald-400" />,
      text: "ما هي سياسة أمان البيانات وحماية الخصوصية الرقمية والامتثال التي تتبعها منصة فضاء حِجر؟"
    }
  ];

  const getPromptsForCategory = () => {
    switch (activePromptCategory) {
      case "physics": return physicsPrompts;
      case "creator": return creatorPrompts;
      case "support": return supportPrompts;
    }
  };

  // Text-to-speech helpers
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
      
      const isArabic = /[\u0600-\u06FF]/.test(text);
      utterance.lang = isArabic ? "ar-SA" : "en-US";
      utterance.rate = 0.92; // Slightly slower & more dramatic/royal speed
      
      utterance.onend = () => {
        setSpeakingIdx(null);
      };
      utterance.onerror = () => {
        setSpeakingIdx(null);
      };

      setSpeakingIdx(idx);
      window.speechSynthesis.speak(utterance);
    } else {
      showToast("عذراً، متصفحك لا يدعم قراءة النصوص صوتياً.", "ميزة الصوت غير متوفرة", "info");
    }
  };

  // Export chat as raw formatted string to clipboard
  const handleExportChat = () => {
    if (messages.length <= 1) {
      showToast("لا توجد رسائل كافية في السجل الكوني لتصديرها.", "سجل فارغ", "info");
      return;
    }
    
    const formattedChat = messages
      .map(
        (m) =>
          `[${m.timestamp.toLocaleTimeString()}] ${
            m.role === "user" ? "المستكشف الكوني" : "مساعد فضاء حِجر الذكي"
          }:\n${cleanTextForSpeech(m.text)}`
      )
      .join("\n\n-------------------\n\n");
      
    navigator.clipboard.writeText(formattedChat)
      .then(() => {
        showToast("تم نسخ سجل السجل الكوني للمحادثة بنجاح إلى حافظتك!", "تصدير المحادثة ناجح ✨", "success");
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
        showToast("فشل نسخ المحادثة تلقائياً.", "خطأ تقني كوني", "info");
      });
  };

  // cancel speech on unmount
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Auto scroll to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (isOpen && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeakingIdx(null);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };
    
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue("");
    setIsLoading(true);

    // Save/update session with user's message
    const currentSessionId = saveSession(newMessages, activeSessionId);

    try {
      // Map existing messages to history format for backend
      const history = messages.map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        text: m.text
      }));

      const response = await fetch("/api/chat-assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: textToSend,
          history: history,
          activeTab: activeTab
        })
      });

      const data = await response.json();
      
      if (data.success && data.reply) {
        const replyMsg: Message = {
          role: "assistant",
          text: data.reply,
          timestamp: new Date()
        };
        const finalMessages = [...newMessages, replyMsg];
        setMessages(finalMessages);
        saveSession(finalMessages, currentSessionId);
      } else {
        const errorMsg: Message = {
          role: "assistant",
          text: "عذراً، واجهتني مشكلة أثناء الاتصال بالمخدم الكوني. يرجى إعادة المحاولة.",
          timestamp: new Date()
        };
        const finalMessages = [...newMessages, errorMsg];
        setMessages(finalMessages);
        saveSession(finalMessages, currentSessionId);
      }
    } catch (err) {
      console.error("Chat Error:", err);
      const networkErrorMsg: Message = {
        role: "assistant",
        text: "يبدو أن موجات الاتصال الكمي منقطعة حالياً. يرجى التحقق من اتصالك بالإنترنت والمحاولة مجدداً.",
        timestamp: new Date()
      };
      const finalMessages = [...newMessages, networkErrorMsg];
      setMessages(finalMessages);
      saveSession(finalMessages, currentSessionId);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      handleSendMessage(inputValue);
    }
  };

  const handlePromptClick = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const clearChat = () => {
    if (window.confirm("هل ترغب في إعادة ضبط المحادثة ومسح السجل؟")) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingIdx(null);
      setMessages([
        {
          role: "assistant",
          text: "مرحباً بك مجدداً في فضاء حِجر للفيزياء الفلكية! لقد تم مسح سجل المحادثة بنجاح.\n\nكيف يمكنني إرشادك الآن؟",
          timestamp: new Date()
        }
      ]);
    }
  };

  const getTabNameAr = (tabId: string): string => {
    const tabsMap: Record<string, string> = {
      dashboard: "لوحة التحكم الرئيسية",
      calculator: "حاسبة الفيزياء",
      "gravity-simulator": "محاكي الجاذبية والمدارات",
      "physics-game": "ألعاب الآركيد والفيزياء",
      creator: "جناح صناع المحتوى",
      "pdf-maker": "محرر ومصمم الـ PDF",
      "video-subtitles": "مترجم الفيديوهات بالذكاء الاصطناعي",
      monetize: "منصة الإعلانات والتحقيق المالي",
      "user-experiences": "آراء وتجارب المستكشفين",
      "saved-ideas": "الأفكار المحفوظة والمذكرات",
      profile: "الملف الشخصي للمستكشف",
      ambience: "البيئة والموسيقى الفلكية",
      "high-cpc-academy": "أكاديمية صناع المحتوى ذوي التكلفة العالية (High CPC)",
      "physics-quiz": "الاختبارات الفيزيائية الذكية",
      "learning-paths": "المسارات التعليمية",
      "space-news": "أخبار الفضاء والحقائق الكونية",
      "fact-archive": "أرشيف الحقائق اليومية",
      "physics-glossary": "قاموس مصطلحات الفيزياء",
      "calculator-history": "سجل العمليات الحسابية",
      about: "حول منصة فضاء حِجر",
      feedback: "تقديم الملاحظات والاقتراحات",
      security: "لوحة حماية الخصوصية والأمن السيبراني",
      vault: "الخزنة الكمية المشفرة لحفظ البيانات",
      "gmail-integration": "مكامل البريد الإلكتروني (Gmail Integrator)",
      "owner-control": "لوحة تحكم المالك (هاجر)",
      "privacy-policy": "سياسة الخصوصية وأمان البيانات",
      "contact-us": "اتصل بنا"
    };
    return tabsMap[tabId] || tabId;
  };

  // Helper to format reply text (basic parser for bold '**', lists, and navigation links)
  const formatMessageText = (text: string) => {
    return text.split("\n").map((line, lineIdx) => {
      // Clean up lines that might be list items with asterisks
      let cleanLine = line.trim();
      let isListItem = false;
      if (cleanLine.startsWith("* ") || cleanLine.startsWith("- ")) {
        cleanLine = cleanLine.substring(2);
        isListItem = true;
      }

      // Tokenize the line content to handle both **bold** and [nav:tab_id|Label]
      const regex = /(\[nav:[a-zA-Z0-9-]+(?:\|[^\]]+)?\]|\*\*[^*]+\*\*)/g;
      const parts = cleanLine.split(regex);

      const parsedElements = parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          const boldText = part.slice(2, -2);
          return (
            <strong key={idx} className="text-purple-300 font-semibold">
              {boldText}
            </strong>
          );
        } else if (part.startsWith("[nav:") && part.endsWith("]")) {
          const content = part.slice(5, -1); // remove '[nav:' and ']'
          const pipeIdx = content.indexOf("|");
          const tabId = pipeIdx !== -1 ? content.substring(0, pipeIdx) : content;
          const label = pipeIdx !== -1 ? content.substring(pipeIdx + 1) : tabId;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (setActiveTab) {
                  setActiveTab(tabId);
                  showToast(
                    `تم توجيه مدارك الكوني بنجاح إلى: ${getTabNameAr(tabId)}`,
                    "توجيه كوني ناجح",
                    "success"
                  );
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 mx-1 my-1 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-lg shadow-md border border-purple-400/30 hover:border-purple-300 transition-all duration-200 cursor-pointer animate-pulse"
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
          <li key={lineIdx} className="list-disc list-inside mr-4 mb-1 text-gray-200 text-sm leading-relaxed text-right font-sans">
            {parsedElements}
          </li>
        );
      }

      return (
        <p key={lineIdx} className={`mb-2 text-sm leading-relaxed text-right font-sans ${cleanLine === "" ? "h-2" : "text-gray-200"}`}>
          {parsedElements}
        </p>
      );
    });
  };

  return (
    <div id="ai-chat-root" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* 2. Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-chat-window"
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mb-4 w-[380px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[80vh] bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            style={{ direction: "rtl" }}
          >
            {/* Header */}
            <div className="bg-neutral-950 border-b border-neutral-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/50 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                  </div>
                  {/* Status Indicator */}
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-neutral-950 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-white text-sm font-semibold font-sans tracking-wide">
                    مساعد فضاء حِجر الذكي
                  </h3>
                  <p className="text-[10px] text-purple-400 font-sans tracking-wider flex items-center">
                    <ShieldCheck className="w-3 h-3 ml-0.5" />
                    المساعد الرسمي والوحيد للمنصة
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                {/* History Toggler Button */}
                <button
                  onClick={() => setShowHistoryView(!showHistoryView)}
                  className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                    showHistoryView 
                      ? "text-purple-400 bg-purple-600/15" 
                      : "text-neutral-400 hover:text-purple-400 hover:bg-neutral-800"
                  }`}
                  title={showHistoryView ? "الرجوع للمحادثة النشطة" : "سجل محادثاتك الكونية"}
                >
                  <History className="w-4.5 h-4.5" />
                </button>
                {messages.length > 1 && !showHistoryView && (
                  <>
                    <button 
                      onClick={handleExportChat}
                      className="p-1.5 rounded-lg text-neutral-400 hover:text-purple-400 hover:bg-neutral-800 transition-all cursor-pointer"
                      title="نسخ السجل الكوني للمحادثة"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={clearChat}
                      className="p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-neutral-800 transition-all cursor-pointer"
                      title="تفريغ المحادثة"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  onClick={toggleChat}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Body OR History Area */}
            {showHistoryView ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-neutral-900/75 custom-scrollbar text-right">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                  <span className="text-[11px] font-bold text-neutral-400 font-sans">تاريخ محادثاتك السابقة</span>
                  <button
                    onClick={handleStartNewChat}
                    className="px-2.5 py-1 text-[10px] font-bold text-purple-400 bg-purple-600/10 hover:bg-purple-600/20 border border-purple-500/20 rounded-lg transition-all cursor-pointer"
                  >
                    + محادثة جديدة
                  </button>
                </div>

                {sessions.length === 0 ? (
                  <div className="py-16 text-center text-neutral-500 text-xs font-sans">
                    <History className="w-8 h-8 text-neutral-600 mx-auto mb-2 opacity-40" />
                    لا توجد محادثات محفوظة في سجلك الكوني بعد.
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    {sessions.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => handleLoadSession(s)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer text-right flex items-center justify-between ${
                          activeSessionId === s.id
                            ? "bg-purple-600/10 border-purple-500/35"
                            : "bg-neutral-950/40 border-neutral-800/80 hover:bg-neutral-950 hover:border-neutral-750"
                        }`}
                      >
                        <div className="min-w-0 flex-1 leading-tight pl-2">
                          <p className="text-xs font-bold text-gray-200 truncate font-sans">
                            {s.title}
                          </p>
                          <span className="text-[9px] text-neutral-500 font-sans block mt-1">
                            {new Date(s.timestamp).toLocaleDateString("ar-SA", {
                              month: "long",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit"
                            })}
                          </span>
                        </div>
                        <button
                          onClick={(e) => handleDeleteSession(s.id, e)}
                          className="p-1.5 rounded text-neutral-500 hover:text-red-400 hover:bg-neutral-800 transition-colors cursor-pointer mr-2 shrink-0"
                          title="حذف من السجل"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Normal Chat Body & Message Area */
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-900/50 custom-scrollbar">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      msg.role === "user" ? "justify-start" : "justify-end"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-md ${
                        msg.role === "user"
                          ? "bg-purple-600 text-white rounded-tl-none border border-purple-500"
                          : "bg-neutral-950 text-gray-200 rounded-tr-none border border-neutral-800"
                      }`}
                    >
                      {/* Role header */}
                      <div className="flex items-center justify-between mb-1.5 text-[10px] text-neutral-400/80 font-sans">
                        <span className="flex items-center gap-1">
                          {msg.role === "assistant" ? (
                            <>
                              <Bot className="w-3 h-3 text-purple-400 animate-pulse" />
                              <span>مساعد حِجر الذكي</span>
                            </>
                          ) : (
                            <span>مستكشف كوني</span>
                          )}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {msg.role === "assistant" && (
                            <>
                              {/* Speak answer */}
                              <button
                                type="button"
                                onClick={() => handleSpeak(msg.text, index)}
                                className={`p-1 rounded hover:bg-neutral-800 transition-colors cursor-pointer ${
                                  speakingIdx === index ? "text-emerald-400 animate-pulse" : "text-neutral-500 hover:text-neutral-200"
                                }`}
                                title={speakingIdx === index ? "إيقاف النطق" : "استماع للرد بصوت ذكي"}
                              >
                                {speakingIdx === index ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                              </button>
                              
                              {/* Share Answer Button */}
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedShareText(msg.text);
                                  setShowShareModal(true);
                                }}
                                className="p-1 rounded text-neutral-500 hover:text-purple-400 hover:bg-neutral-800 transition-colors cursor-pointer"
                                title="مشاركة الإجابة الذكية"
                              >
                                <Share2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                          <span>
                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>

                      {/* Content text */}
                      <div className="space-y-1">
                        {msg.role === "assistant" ? (
                          formatMessageText(msg.text)
                        ) : (
                          <p className="text-sm leading-relaxed text-right font-sans whitespace-pre-wrap">
                            {msg.text}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Server Loading state */}
                {isLoading && (
                  <div className="flex justify-end">
                    <div className="bg-neutral-950 border border-neutral-800 text-gray-200 rounded-2xl rounded-tr-none px-4 py-3 shadow-md flex flex-col gap-1.5 w-44">
                      <div className="flex items-center gap-1 text-[10px] text-neutral-400/80 font-sans">
                        <Bot className="w-3 h-3 text-purple-400 animate-spin" />
                        <span>يجري موازنة موجات الجاذبية...</span>
                      </div>
                      <div className="flex items-center gap-1.5 py-1 justify-center">
                        <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

            {/* Quick Prompt Category Tabs & Chips */}
            <div className="px-4 py-2 bg-neutral-950/40 border-t border-neutral-800/50">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-[11px] text-neutral-400/80 font-sans text-right font-medium">
                  المحاور المقترحة للمناقشة:
                </p>
                <div className="flex gap-1">
                  {promptCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActivePromptCategory(cat.id)}
                      className={`px-2 py-0.5 rounded text-[9px] font-sans border transition-all cursor-pointer ${
                        activePromptCategory === cat.id
                          ? "bg-purple-600/20 text-purple-300 border-purple-500/50"
                          : "bg-neutral-950 text-neutral-500 border-neutral-800 hover:text-neutral-300"
                      }`}
                    >
                      {cat.label.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-[75px] overflow-y-auto pb-1 justify-start custom-scrollbar">
                {getPromptsForCategory().map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handlePromptClick(p.text)}
                    disabled={isLoading}
                    className="flex items-center text-[11px] bg-neutral-950 hover:bg-purple-600/20 active:bg-purple-600/30 text-neutral-300 hover:text-white border border-neutral-800 hover:border-purple-500/50 rounded-full px-2.5 py-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-sans cursor-pointer whitespace-nowrap"
                  >
                    {p.icon}
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-neutral-950 border-t border-neutral-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="اسألني عن الكورسات، أو المحاكاة، أو ضبط DNS..."
                disabled={isLoading}
                className="flex-1 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 focus:border-purple-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-all duration-200 font-sans text-right"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="w-10 h-10 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 disabled:bg-neutral-800 text-white rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer disabled:cursor-not-allowed shadow-md"
              >
                <Send className="w-4 h-4 transform rotate-180" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal Overlay */}
      <AnimatePresence>
        {showShareModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-sm p-5 space-y-4 text-right overflow-hidden shadow-2xl"
              style={{ direction: "rtl" }}
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-purple-400" />
                  <span>مشاركة الإجابة الذكية ⚛️</span>
                </span>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="p-1 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                انشر المعرفة الفيزيائية الفخمة مع أصدقائك وزملائك عبر منصات التواصل بضغطة زر واحدة:
              </p>

              {/* Preview Box */}
              <div className="bg-neutral-950/90 p-3 rounded-xl border border-neutral-800 max-h-32 overflow-y-auto text-[11px] text-neutral-400 custom-scrollbar font-sans leading-relaxed whitespace-pre-wrap text-right">
                {`💡 إجابة فيزيائية ذكية من منصة فضاء حِجر للفيزياء:\n\n${cleanTextForSpeech(selectedShareText).substring(0, 180)}...\n\n🔗 تصفح المنصة والمحاكيات الفخمة الآن: https://hagarphysicsspace.com`}
              </div>

              <div className="grid grid-cols-2 gap-2 font-sans">
                <button
                  onClick={() => {
                    const text = `💡 إجابة فيزيائية ذكية من منصة فضاء حِجر للفيزياء:\n\n${cleanTextForSpeech(selectedShareText)}\n\n🔗 تصفح المنصة والمحاكيات الفخمة الآن: ${window.location.origin}`;
                    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
                    setShowShareModal(false);
                    showToast("جاري توجيهك للمشاركة عبر واتساب...", "مشاركة واتساب", "success");
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 rounded-xl font-bold text-xs cursor-pointer transition-all"
                >
                  <span>🟢</span>
                  <span>واتساب (WhatsApp)</span>
                </button>
                <button
                  onClick={() => {
                    const text = `💡 إجابة فيزيائية ذكية من منصة فضاء حِجر للفيزياء:\n\n${cleanTextForSpeech(selectedShareText)}\n\n🔗 تصفح المنصة والمحاكيات الفخمة الآن: ${window.location.origin}`;
                    window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent(text)}`, "_blank");
                    setShowShareModal(false);
                    showToast("جاري توجيهك للمشاركة عبر تيليجرام...", "مشاركة تيليجرام", "success");
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 bg-sky-600/10 hover:bg-sky-600/20 border border-sky-500/20 hover:border-sky-500/40 text-sky-400 rounded-xl font-bold text-xs cursor-pointer transition-all"
                >
                  <span>🔵</span>
                  <span>تيليجرام (Telegram)</span>
                </button>
              </div>

              <button
                onClick={() => {
                  const text = `💡 إجابة فيزيائية ذكية من منصة فضاء حِجر للفيزياء:\n\n${cleanTextForSpeech(selectedShareText)}\n\n🔗 تصفح المنصة والمحاكيات الفخمة الآن: ${window.location.origin}`;
                  navigator.clipboard.writeText(text)
                    .then(() => {
                      showToast("تم نسخ النص كاملاً مع رابط المنصة إلى حافظتك الكونية!", "تم النسخ بنجاح ✨", "success");
                      setShowShareModal(false);
                    })
                    .catch(() => {
                      showToast("فشل في نسخ النص.", "خطأ في النسخ", "info");
                    });
                }}
                className="w-full flex items-center justify-center gap-2 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold text-xs cursor-pointer transition-all shadow-lg shadow-purple-500/10 font-sans"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ النص والرابط للمشاركة 🔗</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating attention help tip */}
      <AnimatePresence>
        {!isOpen && showTip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            className="absolute right-16 bottom-2 mr-2 w-64 bg-neutral-950 border border-purple-500/40 text-gray-200 text-xs px-3 py-2 rounded-xl shadow-xl flex items-start gap-1.5 z-50 pointer-events-auto"
            style={{ direction: "rtl" }}
          >
            <div className="flex-1 font-sans text-right leading-relaxed text-xs">
              <span className="font-semibold text-purple-400">مساعد حِجر الذكي: </span>
              أهلاً بك! يمكنك سؤالي عن الكورسات، أو ألعاب الفيزياء، أو تفعيل الـ SSL والـ DNS، أو طلب اختبار تفاعلي! 🛰️
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTip(false);
              }}
              className="text-neutral-500 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Floating Chat Bubble Button */}
      <motion.button
        id="ai-chat-bubble"
        onClick={toggleChat}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 text-white rounded-full flex items-center justify-center cursor-pointer shadow-xl border border-purple-500/30 z-50 transition-all relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative flex items-center justify-center"
            >
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};
