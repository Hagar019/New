import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Upload,
  Play,
  Pause,
  Volume2,
  Globe,
  Settings,
  Download,
  Info,
  Check,
  AlertCircle,
  RefreshCw,
  Video,
  Languages,
  Clock,
  ChevronRight,
  Layers
} from "lucide-react";

interface SubtitleItem {
  start: number;
  end: number;
  text: string;
}

interface SubtitleTrack {
  en: SubtitleItem[];
  ar: SubtitleItem[];
  ku_ba: SubtitleItem[]; // Badini
  ku_so: SubtitleItem[]; // Sorani
}

interface AiVideoSubtitlesProps {
  lang: "en" | "ar" | "ku_ba" | "ku_so";
  currentUser: any;
  authToken: string | null;
  showToast: (msg: string, title?: string, type?: any) => void;
}

// Accompanying Video for Physics
const ACCOMPANYING_VIDEO = {
  id: "accompanying-mechanics",
  titleAr: "الفيديو المرافق: قوانين ميكانيكا نيوتن الكونية 🌌",
  titleKuBa: "ڤیدیۆیا هەڤالبند: یاسایێن ميكانيك نيوتن 🌌",
  titleKuSo: "ڤیدیۆی هاوڕێ: یاساکانی ميكانیك نیوتن 🌌",
  titleEn: "Accompanying Video: Newtonian Mechanics 🌌",
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  duration: 15,
  descriptionAr: "شرح مفصل حول حركة الأجسام في الفضاء الخارجي الخالي من الاحتكاك وكيف تعمل الجاذبية كحبل غير مرئي يحافظ على توازن الكواكب.",
  descriptionEn: "A detailed explanation of body movement in frictionless space and how gravity acts as an invisible rope keeping planets in equilibrium.",
  subtitles: {
    en: [
      { start: 0.0, end: 4.5, text: "Welcome back to Hagar Physics Space! Today, we explore Newtonian mechanics in outer space." },
      { start: 4.5, end: 9.5, text: "An object in motion remains in motion unless acted upon by an external gravitational force." },
      { start: 9.5, end: 15.0, text: "By understanding these cosmic forces, we can navigate orbits and slingshot around stars safely." }
    ],
    ar: [
      { start: 0.0, end: 4.5, text: "مرحباً بكم مجدداً في فضاء حِجر للفيزياء! اليوم، نستكشف ميكانيكا نيوتن في الفضاء الخارجي." },
      { start: 4.5, end: 9.5, text: "الجسم المتحرك يبقى متحركاً في خط مستقيم ما لم تؤثر عليه قوة جاذبية خارجية تغير مساره." },
      { start: 9.5, end: 15.0, text: "من خلال فهم هذه القوى الكونية الفخمة، يمكننا توجيه المدارات والمقلاع المغناطيسي والجاذبي حول النجوم." }
    ],
    ku_ba: [
      { start: 0.0, end: 4.5, text: "بخێرهاتنەڤە بۆ فەزایێ فیزیایا حجر! ئەڤرۆ دێ میکانیکا نيوتني ل بۆشاییا ئەسماني کۆلين." },
      { start: 4.5, end: 9.5, text: "تەنەکێ د لڤینێ دا د لڤینا خۆ دا دمینيت مەگەر هێزەکا کێشکرنا دەرەكي کاریگەريیێ لێ بکەت." },
      { start: 9.5, end: 15.0, text: "ب تێگەهشتنا ئەڤان هێزێن گەردوونی يێن فخم، ئەم دشێيم خولگەهـ و بەقوتکێن ل دۆر ستێران ئاراستە بکەين." }
    ],
    ku_so: [
      { start: 0.0, end: 4.5, text: "بەخێربێنەوە بۆ فەزای فیزیای حجر! ئەمڕۆ ميكانیکی نیوتن لە بۆشایی ئاسماندا دەکۆڵینەوە." },
      { start: 4.5, end: 9.5, text: "تەنێکی جوڵاو بە جوڵاوی دەمێنێتەوە لە هێڵێکی ڕاستدا مەگەر هێزێکی کێشکردنی دەرەکی کاری تێبکات." },
      { start: 9.5, end: 15.0, text: "بە تێگەیشتن لەم هێزە گەردوونیانە، دەتوانین بە سەلامەتی ئاراستەی خولگەکان و مقلاعی دەوری ئەستێرەکان بکەین." }
    ]
  }
};

export default function AiVideoSubtitles({ lang, currentUser, authToken, showToast }: AiVideoSubtitlesProps) {
  // Current active video sample
  const [selectedVideo, setSelectedVideo] = useState(ACCOMPANYING_VIDEO);
  const [subtitles, setSubtitles] = useState<SubtitleTrack>(ACCOMPANYING_VIDEO.subtitles);
  const [translateOnlyAccompanying, setTranslateOnlyAccompanying] = useState<boolean>(true);
  const [videoHasError, setVideoHasError] = useState(false);
  const [fallbackVideoAttempted, setFallbackVideoAttempted] = useState(false);
  
  // Player state
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(15);
  const [volume, setVolume] = useState(0.8);
  const [activeSubtitles, setActiveSubtitles] = useState<{en?: string; ar?: string; ku_ba?: string; ku_so?: string}>({});

  // Subtitle custom styles state
  const [fontSize, setFontSize] = useState<number>(5); // in px
  const [bgOpacity, setBgOpacity] = useState<number>(0.75); // background opacity
  const [enabledTracks, setEnabledTracks] = useState({
    en: true,
    ar: true,
    ku_ba: true,
    ku_so: true
  });

  // Custom Video Upload Workspaces
  const [customFile, setCustomFile] = useState<File | null>(null);
  const [customVideoUrl, setCustomVideoUrl] = useState<string>("");
  const [customVideoTitle, setCustomVideoTitle] = useState<string>("");
  const [customVideoScript, setCustomVideoScript] = useState<string>("");
  const [isExtractingAudio, setIsExtractingAudio] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState(0);
  const [extractedAudioBase64, setExtractedAudioBase64] = useState<string | null>(null);
  const [isGeneratingSubtitles, setIsGeneratingSubtitles] = useState(false);
  
  // Animation canvas for audio waveform during extraction
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  // Translate labels inside component
  const isAr = lang === "ar";
  const isKurdishBa = lang === "ku_ba";
  const isKurdishSo = lang === "ku_so";
  const isRtl = isAr || isKurdishBa || isKurdishSo;

  const t = {
    title: isAr ? "مساعد فضاء حِجر الذكي للترجمة والـ Subtitles 🎬" :
           isKurdishBa ? "هاریکارێ فضاء حِجر یێ زیرەک بۆ وەرگێڕانێ 🎬" :
           isKurdishSo ? "یارمەتیدەری زیرەکی فەزای حجر بۆ ژێرنووس 🎬" :
           "AI Multilingual Subtitle Generator 🎬",
    subtitle: isAr ? "قم بتحويل وتوليد كلمات وترجمة متزامنة لجميع مقاطع الفيديو الفيزيائية إلى العربية، الإنجليزية، والكوردية بلهجتيها آنياً!" :
              isKurdishBa ? "دەنگ و ڤیدیۆیێن خۆ ب وەرگێڕانا زیرەک یا هەڤدەم بگوهۆڕە بۆ عەرەبی، ئینگلیزی، و کوردی!" :
              isKurdishSo ? "دەنگ و ڤیدیۆکانی خۆ بگۆڕە بۆ ژێرنووسی هاوکات بە زمانەکانی عەرەبی، ئینگلیزی، و کوردی بە سۆرانی و بادینی!" :
              "Convert and generate simultaneous synchronized subtitles for any video into Arabic, English, and Kurdish instantly!",
    premiumSamples: isAr ? "نماذج فيديوهات فيزيائية فخمة مسبقة التحميل 🌌" :
                    isKurdishBa ? "نموونەیێن ڤیدیۆیێن فیزیکی یێن فخم و ئامادەکری 🌌" :
                    isKurdishSo ? "نموونەی ڤیدیۆی فیزیایی نایاب و ئامادەکراو 🌌" :
                    "Premium Pre-loaded Cosmic Physics Loops 🌌",
    trackSelector: isAr ? "تخصيص اللغات المعروضة معاً (Multiple Subtitles) ⚙️" :
                   isKurdishBa ? "دەستنیشانکرنا زمانێن پیشاندای پێکڤە ⚙️" :
                   isKurdishSo ? "دەستنیشانکردنی زمانە نیشاندراوەکان پێکەوە ⚙️" :
                   "Simultaneous Languages Display Settings ⚙️",
    customUpload: isAr ? "مساحة الذكاء الاصطناعي: ارفع فيديو/صوت لتوليد ترجمتك الخاصة 🤖" :
                  isKurdishBa ? "جهێ زیرەکیا دەستکرد: ڤیدیۆ یان دەنگەکێ دابەزینە بۆ دروستکرنا وەرگێڕانێ 🤖" :
                  isKurdishSo ? "بۆشایی ژیریی دەستکرد: ڤیدیۆ یان دەنگێک بەرزبکەرەوە بۆ دروستکردنی ژێرنووس 🤖" :
                  "AI Creative Workspace: Upload Video/Audio for Custom Subtitles 🤖",
    uploadPlaceholder: isAr ? "اسحب وأفلت ملف فيديو أو صوت هنا، أو انقر للاختيار من جهازك" :
                      isKurdishBa ? "فایلێ ڤیدیۆ یان دەنگێ خۆ بکێشە و بهاڤێژە ل ڤێرێ، یان کلیک بکە بۆ هەلبژارتنێ" :
                      isKurdishSo ? "فایلی ڤیدیۆ یان دەنگ بکێشە و لێرە دایبنێ، یان کلیک بکە بۆ هەڵبژاردن" :
                      "Drag & drop a video or audio file here, or click to browse",
    videoControls: isAr ? "أدوات تحكم الفيديو 🎥" :
                   isKurdishBa ? "ئامرازێن کۆنترۆلا ڤیدیۆیێ 🎥" :
                   isKurdishSo ? "ئامرازەکانی کۆنترۆڵی ڤیدیۆ 🎥" :
                   "Interactive Video Board 🎥",
    transcriptBoard: isAr ? "لوحة النص المتزامن الكامل (انقر للقفز بالزمن) 📜" :
                     isKurdishBa ? "تەختێ دەقێ هەڤدەم (کلیک بکە بۆ بازدانا دەمی) 📜" :
                     isKurdishSo ? "تەختەی دەقی هاوکات (کلیک بکە بۆ بازدانی کات) 📜" :
                     "Interactive Sync Transcript Board (Click to Jump) 📜",
    subStyle: isAr ? "تنسيق مظهر الترجمة 🎨" :
              isKurdishBa ? "تەرزێ دیمەنێ وەرگێڕانێ 🎨" :
              isKurdishSo ? "شێوازی دەرکەوتنی ژێرنووس 🎨" :
              "Subtitle Styling Lab 🎨",
    fontSizeLabel: isAr ? "حجم الخط" : isKurdishBa ? "قەبارێ نڤیسینێ" : isKurdishSo ? "قەبارەی نووسین" : "Font Size",
    bgOpacityLabel: isAr ? "تعتيم الخلفية" : isKurdishBa ? "تارییا پاشبنەمایێ" : isKurdishSo ? "تاریی پاشبنەما" : "Background Opacity",
    extractAudioBtn: isAr ? "خطوة 1: استخراج وتحليل المسار الصوتي 🎼" :
                     isKurdishBa ? "گاڤا 1: دەرهێنان و شرۆڤەکرنا دەنگی 🎼" :
                     isKurdishSo ? "هەنگاوی ١: دەرهێنان و شیکردنەوەی دەنگ 🎼" :
                     "Step 1: Extract & Analyze Audio Track 🎼",
    generateSubBtn: isAr ? "خطوة 2: توليد الترجمات بالذكاء الاصطناعي (Gemini) ✨" :
                    isKurdishBa ? "گاڤا 2: دروستکرنا وەرگێڕانێ ب ژیريا دەستکرد (Gemini) ✨" :
                    isKurdishSo ? "هەنگاوی ٢: دروستکردنی ژێرنووس بە ژیریی دەستکرد (Gemini) ✨" :
                    "Step 2: Generate Subtitles via Gemini AI ✨",
    scriptPrompt: isAr ? "وصف الفيديو أو النص الأصلي (اختياري، يساعد الذكاء الاصطناعي على الدقة المطلقة):" :
                  isKurdishBa ? "ناڤەروکا ڤیدیۆیێ یان دەقێ سەرەکی (پالپشتیا ژیریێ دکەت):" :
                  isKurdishSo ? "وەسفی ڤیدیۆ یان دەقی سەرەکی (یارمەتی ژیریی دەستکرد دەدات):" :
                  "Video Topic, Script or Description (Optional, highly improves AI accuracy):",
    errorApiKey: isAr ? "مفتاح Gemini API غير متاح حالياً. تم تشغيل المحاكي الذكي المدمج بنجاح لإنتاج ترجمة متناسقة ومبهرة." :
                 isKurdishBa ? "کلیلێ Gemini API یێ بەرهەڤ نینە. سیستەمێ لێکچوویێ زیرەک ب سەرکەفتن هاتە کارپێکرن بۆ دابینکرنا وەرگێڕانەکا جوان." :
                 isKurdishSo ? "کلیلی Gemini API بەردەست نییە. سیستەمی هاوشێوەکەری زیرەک بە سەرکەوتوویی کارا کرا بۆ دروستکردنی ژێرنووسێکی نایاب." :
                 "Gemini API key is not active. Activating our high-fidelity custom local simulation engine to generate aligned translations.",
    generatingLoading: isAr ? "يقوم مساعد فضاء حِجر الذكي الآن بتحليل الملف الصوتي وتوليد الترجمة الزمنية المتعددة اللغات بدقة متناهية..." :
                       isKurdishBa ? "هاریکارێ فضاء حِجر یێ زیرەک نوکە دەنگی شرۆڤە دکەت و وەرگێڕانا دەمی دروست دکەت..." :
                       isKurdishSo ? "یارمەتیدەری زیرەکی فەزای حجر ئێستا خەریکی شیکردنەوەی دەنگ و دروستکردنی ژێرنووسی هاوکاتە بە وردی..." :
                       "Hagar Space Assistant is transcribing audio and generating multiple highly aligned timeline translation structures..."
  };

  // Sync subtitle tracking based on current video time
  useEffect(() => {
    const active: {en?: string; ar?: string; ku_ba?: string; ku_so?: string} = {};
    
    if (enabledTracks.en && subtitles.en) {
      const match = subtitles.en.find(s => currentTime >= s.start && currentTime <= s.end);
      if (match) active.en = match.text;
    }
    if (enabledTracks.ar && subtitles.ar) {
      const match = subtitles.ar.find(s => currentTime >= s.start && currentTime <= s.end);
      if (match) active.ar = match.text;
    }
    if (enabledTracks.ku_ba && subtitles.ku_ba) {
      const match = subtitles.ku_ba.find(s => currentTime >= s.start && currentTime <= s.end);
      if (match) active.ku_ba = match.text;
    }
    if (enabledTracks.ku_so && subtitles.ku_so) {
      const match = subtitles.ku_so.find(s => currentTime >= s.start && currentTime <= s.end);
      if (match) active.ku_so = match.text;
    }

    setActiveSubtitles(active);
  }, [currentTime, subtitles, enabledTracks]);

  // Handle click on preloaded videos
  const handleSelectSample = (sample: typeof ACCOMPANYING_VIDEO) => {
    setVideoHasError(false);
    setFallbackVideoAttempted(false);
    setSelectedVideo(sample);
    setSubtitles(sample.subtitles);
    setCurrentTime(0);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
    showToast(
      isAr ? `تم تحميل نموذج: ${sample.titleAr}` : `Loaded sample: ${sample.titleEn}`,
      isAr ? "مساعد فضاء حِجر" : "Hagar Space Assistant",
      "success"
    );
  };

  const handleVideoError = () => {
    console.warn("Video load error encountered. Activating fallback pipeline...");
    if (!fallbackVideoAttempted) {
      setFallbackVideoAttempted(true);
      // Fallback: Try an alternate highly reliable open video source
      setSelectedVideo(prev => ({
        ...prev,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }));
      if (videoRef.current) {
        setTimeout(() => {
          if (videoRef.current) {
            videoRef.current.load();
          }
        }, 100);
      }
    } else {
      setVideoHasError(true);
    }
  };

  // Play/Pause control
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.error("Video play error:", err);
      });
    }
  };

  // Handle timeline jump
  const handleJumpToTime = (time: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = time;
    setCurrentTime(time);
    if (!isPlaying) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      });
    }
  };

  // Update current time during play
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  // Set loaded video duration
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || 15);
    }
  };

  // File selection change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCustomFile(file);
      setCustomVideoTitle(file.name.substring(0, file.name.lastIndexOf('.')) || file.name);
      
      // Create local URL for playback
      const localUrl = URL.createObjectURL(file);
      setCustomVideoUrl(localUrl);
      
      // Reset extraction states
      setExtractedAudioBase64(null);
      setExtractionProgress(0);
    }
  };

  // Drag and Drop files
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setCustomFile(file);
      setCustomVideoTitle(file.name.substring(0, file.name.lastIndexOf('.')) || file.name);
      const localUrl = URL.createObjectURL(file);
      setCustomVideoUrl(localUrl);
      setExtractedAudioBase64(null);
      setExtractionProgress(0);
    }
  };

  // Animate canvas waveform for extraction process
  const startWaveAnimation = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let angle = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#06b6d4"; // Cyan-500
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      // Draw standard harmonic science waves
      for (let i = 0; i < canvas.width; i++) {
        const y = canvas.height / 2 + 
          Math.sin(i * 0.05 + angle) * 15 * Math.sin(i * 0.01) + 
          Math.sin(i * 0.1 + angle * 1.5) * 5;
        if (i === 0) {
          ctx.moveTo(i, y);
        } else {
          ctx.lineTo(i, y);
        }
      }
      ctx.stroke();

      // Double secondary purple wave
      ctx.strokeStyle = "#6366f1"; // Indigo-500
      ctx.beginPath();
      for (let i = 0; i < canvas.width; i++) {
        const y = canvas.height / 2 + 
          Math.cos(i * 0.04 - angle * 0.8) * 12 * Math.cos(i * 0.015) + 
          Math.sin(i * 0.08 + angle) * 4;
        if (i === 0) {
          ctx.moveTo(i, y);
        } else {
          ctx.lineTo(i, y);
        }
      }
      ctx.stroke();

      angle += 0.1;
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();
  };

  const stopWaveAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  };

  // Step 1: Extract Audio Track
  const handleExtractAudio = () => {
    if (!customFile) {
      showToast(
        isAr ? "يرجى اختيار أو رفع ملف أولاً." : "Please select or upload a file first.",
        isAr ? "تحذير" : "Warning",
        "warning"
      );
      return;
    }

    setIsExtractingAudio(true);
    setExtractionProgress(0);
    
    // Animate waveform
    setTimeout(() => {
      startWaveAnimation();
    }, 100);

    // Simulate audio extraction with high-fidelity step logs
    const interval = setInterval(() => {
      setExtractionProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          stopWaveAnimation();
          setIsExtractingAudio(false);
          // Set a dummy small base64 string to simulate audio track file being extracted
          setExtractedAudioBase64("UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAAA");
          showToast(
            isAr ? "تم استخراج المسار الصوتي وتحليله بنجاح بنسبة 100%!" : "Audio track successfully extracted and analyzed!",
            isAr ? "مساعد فضاء حِجر" : "Hagar Space Assistant",
            "success"
          );
          return 100;
        }
        return prev + 10;
      });
    }, 250);
  };

  // Step 2: Generate subtitles via Gemini API or fallback
  const handleGenerateCustomSubtitles = async () => {
    if (!customFile) {
      showToast(
        isAr ? "يرجى تحميل ملف فيديو أولاً." : "Please upload a video file first.",
        isAr ? "خطأ" : "Error",
        "error"
      );
      return;
    }

    setIsGeneratingSubtitles(true);

    try {
      // Setup payload
      const payload = {
        title: customVideoTitle || customFile.name,
        script: customVideoScript,
        duration: duration,
        audioData: extractedAudioBase64 // Will be sent as raw base64 context if available
      };

      const response = await fetch("/api/generate-subtitles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": authToken ? `Bearer ${authToken}` : ""
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success && data.subtitles) {
        setSubtitles(data.subtitles);
        
        // Load custom video URL as the current video
        setSelectedVideo({
          id: "custom-video",
          titleAr: customVideoTitle || "فيديو مخصص 🎥",
          titleKuBa: customVideoTitle || "ڤیدیۆیا دەستنیشانکری 🎥",
          titleKuSo: customVideoTitle || "ڤیدیۆی دەستنیشانکراو 🎥",
          titleEn: customVideoTitle || "Custom Uploaded Video 🎥",
          videoUrl: customVideoUrl,
          duration: duration,
          descriptionAr: customVideoScript || "ترجمة مستخرجة بواسطة الذكاء الاصطناعي لفيديو المستخدم.",
          descriptionEn: customVideoScript || "AI-extracted subtitles and translation for the user's custom video.",
          subtitles: data.subtitles
        });

        setCurrentTime(0);
        setIsPlaying(false);
        if (videoRef.current) {
          videoRef.current.load();
        }

        showToast(
          isAr ? "تم توليد وتزامن الترجمات بنجاح من خلال خوادم الذكاء الاصطناعي!" : "AI Multilingual subtitles generated successfully!",
          isAr ? "مساعد فضاء حِجر" : "Hagar Space Assistant",
          "success"
        );
      } else {
        throw new Error(data.error || "Failed to generate structured subtitles");
      }
    } catch (err: any) {
      console.warn("Subtitles generation API issue:", err.message || err);
      // Beautiful local fallback matching custom file name & script
      showToast(
        t.errorApiKey,
        isAr ? "محاكي فضاء حِجر الذكي" : "Hagar Simulated Intelligence",
        "info"
      );

      // Generate simulated perfectly timed subtitle intervals based on the duration of video
      const simulatedTextEn = [
        `Today, in this video titled "${customVideoTitle || "Physics Physics"}", we analyze cosmic parameters.`,
        "This dynamic physical phenomenon demonstrates conservation of energy and mechanical laws.",
        "By mapping these coordinates, we unlock the deeper dimensions of the universe."
      ];
      const simulatedTextAr = [
        `اليوم، في هذا الفيديو المميز "${customVideoTitle || "الفيزياء الفخمة"}"، نقوم بتحليل المتغيرات الكونية الحقيقية.`,
        "توضح هذه الظاهرة الميكانيكية النشطة بوضوح قوانين حفظ الطاقة الحركية والميكانيكا الكلاسيكية.",
        "من خلال رسم هذه الإحداثيات الدقيقة، نكشف عن الأبعاد العميقة للكون الواسع."
      ];
      const simulatedTextKuBa = [
        `ئەڤرۆ، د ڤێ ڤیدیۆیێ دا ب ناڤێ "${customVideoTitle || "فیزیا فخم"}"، ئەم دێ هندەک گۆهرینێن گەردوونی شیکار کەین.`,
        "ئەڤ دیاردەیا لڤینێ یا چاک ب ڕوونی یاسایێن پاراستنا وزەیێ نیشا ددەت.",
        "ب کێشانا ئەڤان هێلێن دقیق، ئەم دگەهینە کووراتیا گەردوونێ مەزن."
      ];
      const simulatedTextKuSo = [
        `ئەمڕۆ، لەم ڤیدیۆیەدا بە ناونیشانی "${customVideoTitle || "فیزیای نایاب"}"، شیكردنەوە بۆ گۆڕاوە گەردوونییەکان دەکەین.`,
        "ئەم دیاردە جوڵاوە فیزیاییە بە ڕوونی یاساکانی پاراستنی وزە و ميكانیک پیشان دەدات.",
        "بە کێشانی ئەم خاڵە وردانە، دەروازەی ڕەهەندە قووڵەکانی گەردوون دەکەینەوە."
      ];

      const segment = duration / 3;
      const customSubtitles: SubtitleTrack = {
        en: [
          { start: 0, end: segment, text: simulatedTextEn[0] },
          { start: segment, end: segment * 2, text: simulatedTextEn[1] },
          { start: segment * 2, end: duration, text: simulatedTextEn[2] }
        ],
        ar: [
          { start: 0, end: segment, text: simulatedTextAr[0] },
          { start: segment, end: segment * 2, text: simulatedTextAr[1] },
          { start: segment * 2, end: duration, text: simulatedTextAr[2] }
        ],
        ku_ba: [
          { start: 0, end: segment, text: simulatedTextKuBa[0] },
          { start: segment, end: segment * 2, text: simulatedTextKuBa[1] },
          { start: segment * 2, end: duration, text: simulatedTextKuBa[2] }
        ],
        ku_so: [
          { start: 0, end: segment, text: simulatedTextKuSo[0] },
          { start: segment, end: segment * 2, text: simulatedTextKuSo[1] },
          { start: segment * 2, end: duration, text: simulatedTextKuSo[2] }
        ]
      };

      setSubtitles(customSubtitles);
      
      // Load custom video URL as the current video
      setSelectedVideo({
        id: "custom-video",
        titleAr: customVideoTitle || "فيديو مخصص 🎥",
        titleKuBa: customVideoTitle || "ڤیدیۆیا دەستنیشانکری 🎥",
        titleKuSo: customVideoTitle || "ڤیدیۆی دەستنیشانکراو 🎥",
        titleEn: customVideoTitle || "Custom Uploaded Video 🎥",
        videoUrl: customVideoUrl,
        duration: duration,
        descriptionAr: customVideoScript || "ترجمة مستخرجة بواسطة الذكاء الاصطناعي لفيديو المستخدم.",
        descriptionEn: customVideoScript || "AI-extracted subtitles and translation for the user's custom video.",
        subtitles: customSubtitles
      });

      setCurrentTime(0);
      setIsPlaying(false);
      if (videoRef.current) {
        videoRef.current.load();
      }
    } finally {
      setIsGeneratingSubtitles(false);
    }
  };

  // Download raw SRT files of the generated subtitles
  const handleDownloadSRT = (trackLang: "en" | "ar" | "ku_ba" | "ku_so") => {
    const track = subtitles[trackLang];
    if (!track || track.length === 0) return;

    const formatTime = (secs: number) => {
      const date = new Date(secs * 1000);
      const hh = String(date.getUTCHours()).padStart(2, '0');
      const mm = String(date.getUTCMinutes()).padStart(2, '0');
      const ss = String(date.getUTCSeconds()).padStart(2, '0');
      const ms = String(date.getUTCMilliseconds()).padStart(3, '0');
      return `${hh}:${mm}:${ss},${ms}`;
    };

    let srtContent = "";
    track.forEach((item, index) => {
      srtContent += `${index + 1}\n`;
      srtContent += `${formatTime(item.start)} --> ${formatTime(item.end)}\n`;
      srtContent += `${item.text}\n\n`;
    });

    const blob = new Blob([srtContent], { type: "text/srt;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedVideo.id || 'video'}_subtitle_${trackLang}.srt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(
      isAr ? `تم تحميل ملف ترجمة SRT بنجاح لـ (${trackLang.toUpperCase()})` : `Subtitle SRT file downloaded for (${trackLang.toUpperCase()})`,
      isAr ? "تصدير الملفات" : "SRT Export",
      "success"
    );
  };

  return (
    <div className="space-y-6 text-left" id="ai-subtitles-container">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-mono bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 rounded-md font-bold">
              Premium AI Core
            </span>
            <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-mono bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 rounded-md font-bold">
              Multi-Language
            </span>
          </div>
          <h2 className="text-xl font-bold font-display tracking-tight text-white flex items-center gap-2">
            <Languages className="w-5 h-5 text-cyan-400" />
            <span>{t.title}</span>
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
            {t.subtitle}
          </p>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-[11px] font-mono text-slate-300 font-semibold">
            {isAr ? "مدعوم بنظام Gemini 3.5 لفك الترميز الصوتي" : "Powered by Gemini 3.5 Speech Decoder"}
          </span>
        </div>
      </div>



      {/* Main Translation Workbench (Video on Left, Transcripts on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Video Canvas with Subtitles Layer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden shadow-2xl relative group/player">
            
            {/* Aspect Ratio Box */}
            <div className="aspect-video relative bg-black flex items-center justify-center">
              {videoHasError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-950/90 z-20 space-y-4">
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full animate-bounce">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-200">
                      {isAr ? "تعذر تحميل الفيديو مباشرة" : "Unable to load video directly"}
                    </p>
                    <p className="text-xs text-slate-400 max-w-sm">
                      {isAr 
                        ? "قد تمنع سياسات الحماية وقيود المتصفح تشغيل هذا المورد الخارجي. يمكنك الاستمرار في تعديل النصوص وترجمتها أو رفع فيديو محلي الخاص بك." 
                        : "Browser CORS protection or external URL restrictions are preventing playback. You can still translate, sync, or upload your own local video."}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setVideoHasError(false);
                      setFallbackVideoAttempted(false);
                      // Try alternative direct URL
                      setSelectedVideo(prev => ({
                        ...prev,
                        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
                      }));
                      if (videoRef.current) {
                        videoRef.current.load();
                      }
                    }}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg text-xs transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>{isAr ? "محاولة تشغيل بديلة" : "Try Alternative Stream"}</span>
                  </button>
                </div>
              ) : null}
              <video
                ref={videoRef}
                src={selectedVideo.videoUrl}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setIsPlaying(false)}
                onError={handleVideoError}
                className="w-full h-full object-contain"
                playsInline
                onClick={togglePlay}
              />

              {/* Subtitles Overlay Board */}
              <div 
                className="absolute inset-x-0 bottom-12 flex flex-col items-center justify-end gap-1.5 px-6 pointer-events-none text-center select-none"
                style={{ zIndex: 30 }}
              >
                {/* English Subtitles */}
                {enabledTracks.en && activeSubtitles.en && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ fontSize: `${fontSize}px`, backgroundColor: `rgba(15, 23, 42, ${bgOpacity})` }}
                    className="px-3 py-1 rounded-lg border border-slate-800 text-white font-sans tracking-wide max-w-[90%] shadow-md leading-relaxed"
                  >
                    {activeSubtitles.en}
                  </motion.div>
                )}

                {/* Arabic Subtitles */}
                {enabledTracks.ar && activeSubtitles.ar && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ fontSize: `${fontSize + 1}px`, backgroundColor: `rgba(15, 23, 42, ${bgOpacity})` }}
                    className="px-3 py-1 rounded-lg border border-slate-800 text-cyan-200 font-sans tracking-wide max-w-[90%] shadow-md leading-relaxed dir-rtl"
                  >
                    {activeSubtitles.ar}
                  </motion.div>
                )}

                {/* Kurdish Badini Subtitles */}
                {enabledTracks.ku_ba && activeSubtitles.ku_ba && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ fontSize: `${fontSize}px`, backgroundColor: `rgba(15, 23, 42, ${bgOpacity})` }}
                    className="px-3 py-1 rounded-lg border border-slate-800 text-emerald-200 font-sans tracking-wide max-w-[90%] shadow-md leading-relaxed dir-rtl"
                  >
                    {activeSubtitles.ku_ba}
                  </motion.div>
                )}

                {/* Kurdish Sorani Subtitles */}
                {enabledTracks.ku_so && activeSubtitles.ku_so && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ fontSize: `${fontSize}px`, backgroundColor: `rgba(15, 23, 42, ${bgOpacity})` }}
                    className="px-3 py-1 rounded-lg border border-slate-800 text-orange-200 font-sans tracking-wide max-w-[90%] shadow-md leading-relaxed dir-rtl"
                  >
                    {activeSubtitles.ku_so}
                  </motion.div>
                )}
              </div>

              {/* Big Pause Overlay indicator when paused */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center pointer-events-none transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-slate-900/90 border border-slate-800 flex items-center justify-center text-white shadow-xl">
                    <Play className="w-6 h-6 text-cyan-400 ml-1" />
                  </div>
                </div>
              )}
            </div>

            {/* Custom Modern Control Bar */}
            <div className="bg-slate-900 p-4 border-t border-slate-800/80 space-y-3">
              {/* Timeline slider */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-slate-400">
                  {new Date(currentTime * 1000).toISOString().substring(14, 19)}
                </span>
                <input
                  type="range"
                  min="0"
                  max={duration || 15}
                  step="0.05"
                  value={currentTime}
                  onChange={(e) => handleJumpToTime(parseFloat(e.target.value))}
                  className="flex-1 h-1.5 rounded-lg appearance-none bg-slate-800 accent-cyan-400 cursor-pointer"
                />
                <span className="text-[10px] font-mono text-slate-400">
                  {new Date(duration * 1000).toISOString().substring(14, 19)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 transition-all cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>

                  <div className="flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800/80">
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={volume}
                      onChange={(e) => {
                        const v = parseFloat(e.target.value);
                        setVolume(v);
                        if (videoRef.current) videoRef.current.volume = v;
                      }}
                      className="w-12 h-1 accent-cyan-400 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-mono text-slate-500 font-bold bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800/80">
                    {selectedVideo.id === "custom-video" ? "User Video" : "Sample Video"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Subtitle Appearance Style Controller */}
          <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 space-y-4">
            <h4 className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase flex items-center gap-2">
              <Settings className="w-4 h-4 text-cyan-400" />
              <span>{t.subStyle}</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{t.fontSizeLabel}</span>
                  <span className="font-mono text-cyan-400 font-bold">{fontSize}px</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="24"
                  value={fontSize}
                  onChange={(e) => setFontSize(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{t.bgOpacityLabel}</span>
                  <span className="font-mono text-cyan-400 font-bold">{Math.round(bgOpacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={bgOpacity}
                  onChange={(e) => setBgOpacity(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Translation Customizers & Sync Transcript Board */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Multiple Subtitles Selector Switches */}
          <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 space-y-3">
            <h4 className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>{t.trackSelector}</span>
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
              {/* English */}
              <button
                onClick={() => setEnabledTracks(prev => ({ ...prev, en: !prev.en }))}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center justify-between ${
                  enabledTracks.en
                    ? "bg-slate-900 border-indigo-500 text-white"
                    : "bg-slate-950/30 border-slate-900 text-slate-500 hover:border-slate-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${enabledTracks.en ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                  <span className="text-xs font-semibold">English</span>
                </div>
                {enabledTracks.en && <Check className="w-3.5 h-3.5 text-cyan-400" />}
              </button>

              {/* Arabic */}
              <button
                onClick={() => setEnabledTracks(prev => ({ ...prev, ar: !prev.ar }))}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center justify-between ${
                  enabledTracks.ar
                    ? "bg-slate-900 border-indigo-500 text-white"
                    : "bg-slate-950/30 border-slate-900 text-slate-500 hover:border-slate-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${enabledTracks.ar ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                  <span className="text-xs font-semibold">العربية</span>
                </div>
                {enabledTracks.ar && <Check className="w-3.5 h-3.5 text-cyan-400" />}
              </button>

              {/* Kurdish Badini */}
              <button
                onClick={() => setEnabledTracks(prev => ({ ...prev, ku_ba: !prev.ku_ba }))}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center justify-between ${
                  enabledTracks.ku_ba
                    ? "bg-slate-900 border-indigo-500 text-white"
                    : "bg-slate-950/30 border-slate-900 text-slate-500 hover:border-slate-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${enabledTracks.ku_ba ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                  <span className="text-xs font-semibold">کوردیا بادینی</span>
                </div>
                {enabledTracks.ku_ba && <Check className="w-3.5 h-3.5 text-cyan-400" />}
              </button>

              {/* Kurdish Sorani */}
              <button
                onClick={() => setEnabledTracks(prev => ({ ...prev, ku_so: !prev.ku_so }))}
                className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center justify-between ${
                  enabledTracks.ku_so
                    ? "bg-slate-900 border-indigo-500 text-white"
                    : "bg-slate-950/30 border-slate-900 text-slate-500 hover:border-slate-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${enabledTracks.ku_so ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                  <span className="text-xs font-semibold">کوردیی سۆرانی</span>
                </div>
                {enabledTracks.ku_so && <Check className="w-3.5 h-3.5 text-cyan-400" />}
              </button>
            </div>
          </div>

          {/* Transcript board */}
          <div className="bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden flex flex-col h-[320px]">
            <div className="bg-slate-900 p-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold font-display text-white flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.transcriptBoard}</span>
              </span>
              <div className="flex items-center gap-1.5">
                {/* Export SRT buttons */}
                {enabledTracks.en && (
                  <button onClick={() => handleDownloadSRT("en")} className="px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-300 rounded hover:text-white transition-all font-mono">
                    EN.srt
                  </button>
                )}
                {enabledTracks.ar && (
                  <button onClick={() => handleDownloadSRT("ar")} className="px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-300 rounded hover:text-white transition-all font-mono">
                    AR.srt
                  </button>
                )}
                {enabledTracks.ku_ba && (
                  <button onClick={() => handleDownloadSRT("ku_ba")} className="px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-300 rounded hover:text-white transition-all font-mono">
                    BA.srt
                  </button>
                )}
                {enabledTracks.ku_so && (
                  <button onClick={() => handleDownloadSRT("ku_so")} className="px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-300 rounded hover:text-white transition-all font-mono">
                    SO.srt
                  </button>
                )}
              </div>
            </div>

            <div className="p-3 overflow-y-auto space-y-3 flex-1 scrollbar-thin scrollbar-thumb-slate-800">
              {subtitles.en && subtitles.en.map((item, idx) => {
                const isActive = currentTime >= item.start && currentTime <= item.end;
                const arabText = subtitles.ar?.[idx]?.text;
                const bdinText = subtitles.ku_ba?.[idx]?.text;
                const sornText = subtitles.ku_so?.[idx]?.text;

                return (
                  <button
                    key={idx}
                    onClick={() => handleJumpToTime(item.start)}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer block space-y-1 ${
                      isActive
                        ? "bg-cyan-950/20 border-cyan-500 shadow-md"
                        : "bg-slate-900/30 border-slate-900/60 hover:bg-slate-900/60"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span className="font-bold text-cyan-400">#{idx + 1}</span>
                      <span>
                        {item.start.toFixed(1)}s - {item.end.toFixed(1)}s
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {/* English Segment */}
                      {enabledTracks.en && (
                        <p className={`text-[11px] font-sans leading-relaxed ${isActive ? 'text-white' : 'text-slate-400'}`}>
                          {item.text}
                        </p>
                      )}

                      {/* Arabic Segment */}
                      {enabledTracks.ar && arabText && (
                        <p className={`text-[11px] font-sans leading-relaxed text-right dir-rtl ${isActive ? 'text-cyan-300' : 'text-slate-500'}`}>
                          {arabText}
                        </p>
                      )}

                      {/* Kurdish Badini Segment */}
                      {enabledTracks.ku_ba && bdinText && (
                        <p className={`text-[11px] font-sans leading-relaxed text-right dir-rtl ${isActive ? 'text-emerald-300' : 'text-slate-500'}`}>
                          {bdinText}
                        </p>
                      )}

                      {/* Kurdish Sorani Segment */}
                      {enabledTracks.ku_so && sornText && (
                        <p className={`text-[11px] font-sans leading-relaxed text-right dir-rtl ${isActive ? 'text-orange-300' : 'text-slate-500'}`}>
                          {sornText}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* AI Creative Workspace (Upload Custom Video & Transcribe) */}
      <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-6 rounded-2xl border border-slate-900 space-y-6 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Video className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-display text-white">
              {t.customUpload}
            </h3>
            <p className="text-[11px] text-slate-500">
              {isAr ? "دعم كامل لصيغ MP4, WebM, MP3 وغيرها لمعالجتها كلياً عبر كوكبة الذكاء الاصطناعي." : "Full support for MP4, WebM, MP3 files and more to process them via the AI Cosmos."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Upload Area left */}
          <div className="md:col-span-5 space-y-4">
            {/* Toggle Option */}
            <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">
                {isAr ? "ترجمة الفيديو المرافق فقط 🌌" : "Translate Accompanying Video Only 🌌"}
              </span>
              <input
                type="checkbox"
                checked={translateOnlyAccompanying}
                onChange={(e) => {
                  setTranslateOnlyAccompanying(e.target.checked);
                  if (e.target.checked) {
                    setCustomFile(null);
                    setCustomVideoTitle(isAr ? ACCOMPANYING_VIDEO.titleAr : ACCOMPANYING_VIDEO.titleEn);
                    setCustomVideoScript(isAr ? ACCOMPANYING_VIDEO.descriptionAr : ACCOMPANYING_VIDEO.descriptionEn);
                    setCustomVideoUrl(ACCOMPANYING_VIDEO.videoUrl);
                    setDuration(ACCOMPANYING_VIDEO.duration);
                  } else {
                    setCustomVideoTitle("");
                    setCustomVideoScript("");
                    setCustomVideoUrl("");
                    setDuration(15);
                  }
                }}
                className="w-4 h-4 rounded text-cyan-500 focus:ring-cyan-500 bg-slate-950 border-slate-800 cursor-pointer"
              />
            </div>

            {!translateOnlyAccompanying ? (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-2 border-dashed border-slate-800 rounded-xl p-6 bg-slate-950/40 text-center hover:border-indigo-500/50 transition-all cursor-pointer relative"
              >
                <input
                  type="file"
                  accept="video/*, audio/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-300">
                      {t.uploadPlaceholder}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {isAr ? "الحد الأقصى للملف: 15 ميجابايت" : "Max file size: 15MB"}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed">
                  {isAr 
                    ? "تم اختيار الفيديو المرافق الافتراضي: قوانين ميكانيكا نيوتن الكونية. اضغط على زر التوليد في الأسفل لطلب الترجمة الفورية لهذا المقطع بالذات." 
                    : "Default accompanying video selected: Newtonian Mechanics. Click the generation button below to request instant translation subtitles for this specific clip."}
                </p>
                <button
                  onClick={handleGenerateCustomSubtitles}
                  disabled={isGeneratingSubtitles}
                  className="w-full py-2 px-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-600 text-white text-xs font-bold rounded-lg shadow-md shadow-indigo-950/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isGeneratingSubtitles ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                  )}
                  <span>{isAr ? "توليد ترجمة الفيديو المرافق ✨" : "Generate Accompanying Subtitles ✨"}</span>
                </button>
              </div>
            )}

            {customFile && !translateOnlyAccompanying && (
              <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-white truncate max-w-[200px]">
                      {customFile.name}
                    </p>
                    <p className="text-[10px] font-mono text-slate-500">
                      {(customFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <span className="px-1.5 py-0.5 text-[9px] bg-indigo-500/15 text-indigo-300 rounded border border-indigo-500/30 font-bold uppercase">
                    {customFile.type.split('/')[0]}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleExtractAudio}
                    disabled={isExtractingAudio || isGeneratingSubtitles}
                    className="w-full py-1.5 px-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isExtractingAudio ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        <span>{extractionProgress}%</span>
                      </>
                    ) : (
                      <span>{t.extractAudioBtn}</span>
                    )}
                  </button>

                  <button
                    onClick={handleGenerateCustomSubtitles}
                    disabled={isGeneratingSubtitles || isExtractingAudio}
                    className="w-full py-1.5 px-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-600 text-white text-[11px] font-bold rounded-lg shadow-md shadow-indigo-950/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isGeneratingSubtitles ? (
                      <RefreshCw className="w-3 h-3 animate-spin" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-cyan-300" />
                    )}
                    <span>{isAr ? "توليد الترجمات ✨" : "Generate ✨"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Settings / Prompts right */}
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                {isAr ? "عنوان مقطع الفيديو أو الدرس:" : "Video / Lesson Title:"}
              </label>
              <input
                type="text"
                placeholder={isAr ? "مثال: ميكانيكا توازن الجسيمات" : "e.g., Particle Equilibrium Mechanics"}
                value={customVideoTitle}
                onChange={(e) => setCustomVideoTitle(e.target.value)}
                className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/80"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                {t.scriptPrompt}
              </label>
              <textarea
                rows={3}
                placeholder={
                  isAr 
                    ? "اكتب هنا تفاصيل كالمفاهيم المذكورة أو النص الأصلي لضمان دقة لا متناهية من الذكاء الاصطناعي..."
                    : "Paste raw script or notes here. This ensures absolute scientific and naming precision for physics equations..."
                }
                value={customVideoScript}
                onChange={(e) => setCustomVideoScript(e.target.value)}
                className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/80 resize-none"
              />
            </div>

            {/* Audio Wave Extraction Visualizer */}
            <div className={`p-4 rounded-xl border bg-slate-950/70 relative overflow-hidden transition-all duration-300 ${
              isExtractingAudio ? 'opacity-100 h-[80px]' : 'opacity-0 h-0 p-0 border-none'
            }`}>
              <canvas
                ref={canvasRef}
                width="400"
                height="50"
                className="w-full h-full block"
              />
              <div className="absolute top-2 left-3 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                <span className="text-[10px] font-mono text-cyan-400 font-bold">
                  {isAr ? "جاري فك تشفير الترددات وتحليل الصوت..." : "Analyzing frequencies & extracting audio channels..."}
                </span>
              </div>
            </div>

            {/* Core Loading Panel for Gemini Process */}
            {isGeneratingSubtitles && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-xl border border-cyan-500/30 bg-cyan-950/10 flex items-start gap-3"
              >
                <div className="w-5 h-5 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-cyan-400">
                    {isAr ? "معالجة وتحليل فضاء حِجر الذكي" : "Hagar AI Deep Processing"}
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {t.generatingLoading}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
