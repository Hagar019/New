import React, { useState, useEffect, useRef } from "react";
import { 
  Upload, 
  Download, 
  Trash2, 
  RotateCw, 
  ArrowUp, 
  ArrowDown, 
  Plus, 
  FileText, 
  FileDown, 
  Settings, 
  Layers, 
  RefreshCw, 
  Check, 
  Eye, 
  Info, 
  Sparkles, 
  FileUp, 
  Type, 
  Maximize, 
  ChevronRight, 
  CheckCircle2, 
  History, 
  FileImage,
  Sliders,
  X
} from "lucide-react";
import { jsPDF } from "jspdf";
import { logWalletTransaction } from "../types";
import { Language } from "../translations";
import { showToast } from "./ToastNotification";

interface PdfMakerEditorProps {
  lang?: Language;
}

interface PdfPage {
  id: string;
  imageSrc: string; // Base64 or object URL
  imageName: string;
  imageSize: string;
  imageType: string;
  rotation: number; // 0, 90, 180, 270
  fitStyle: "contain" | "cover" | "center";
  textOverlay: string;
  textPosition: "top" | "bottom" | "center";
  textColor: string;
  textSize: number;
}

interface ExportedPdfLog {
  id: string;
  title: string;
  author: string;
  pagesCount: number;
  pageSize: string;
  orientation: string;
  timestamp: string;
  simEarnings: number;
}

// Preset galactic images for quick try
const SPACE_PRESETS = [
  {
    id: "preset-carina",
    name: "Carina Nebula Core",
    arName: "سديم القاعدة المذهل",
    url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "preset-orion",
    name: "Orion Stellar Nursery",
    arName: "حاضنة نجوم أوريون",
    url: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "preset-galaxy",
    name: "Milky Way Galaxy Center",
    arName: "مركز مجرة درب التبانة",
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
  }
];

export default function PdfMakerEditor({ lang = "en" }: PdfMakerEditorProps) {
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  
  // UI Translations mapping
  const t = {
    title: {
      en: "Cosmic Image to PDF Maker & Editor",
      ar: "صانع ومحرر ملفات PDF من الصور الكونية",
      ku_ba: "دروستکەر و دەستکاریکەرا PDF ژ وێنێن گەردوونی",
      ku_so: "دروستکەر و دەستکاریکەری PDF لە وێنە گەردوونییەکانەوە"
    },
    subtitle: {
      en: "Compile, edit, and organize cosmic images into perfectly typeset, high-fidelity PDF documents directly in your browser.",
      ar: "قم بتجميع الصور الكونية وتحريرها وتنظيمها في ملفات PDF عالية الدقة ومنسقة بشكل مثالي في متصفحك مباشرة.",
      ku_ba: "کۆمکرن و ڕێکخستنا وێنێن گەردوونی بۆ فایلێن PDF یێن کوالتی بلند د ناڤ وێبگەڕێ تە دا.",
      ku_so: "کۆکردنەوە و ڕێکخستنی وێنە گەردوونییەکان بۆ فایلەکانی PDFی کوالێتی بەرز ڕاستەوخۆ لەناو وێبگەڕەکەتدا."
    },
    dragDropText: {
      en: "Drag & drop cosmic images here, or click to browse",
      ar: "اسحب الصور الكونية وأفلتها هنا، أو انقر للتصفح",
      ku_ba: "وێنێن خۆ ب کێشە و بهاڤێژە ڤێرێ، یان کلیک بکە بۆ گەریانێ",
      ku_so: "وێنەکانت بکێشە و لێرە دایبنێ، یان کلیک بکە بۆ گەڕان"
    },
    supportedFormats: {
      en: "Supports PNG, JPEG, WEBP, HEIC (Auto-converted client-side)",
      ar: "يدعم صيغ PNG, JPEG, WEBP, HEIC (تحويل تلقائي في المتصفح)",
      ku_ba: "پشتگیری ژ PNG, JPEG, WEBP, HEIC دکەت (ڤەگوهاستنا خۆکار)",
      ku_so: "پشتیوانی لە PNG, JPEG, WEBP, HEIC دەکات (گۆڕینی خۆکار)"
    },
    presetTry: {
      en: "Or click a cosmic preset image to add instantly:",
      ar: "أو انقر على صورة كونية جاهزة لإضافتها فوراً:",
      ku_ba: "یان کلیک ل سەر وێنەکێ ئامادەکری یێ گەردوونی بکە:",
      ku_so: "یان کلیک لەسەر وێنەیەکی گەردوونی ئامادەکراو بکە بۆ زیادکردنی خێرا:"
    },
    globalSettings: {
      en: "Global PDF Settings",
      ar: "إعدادات PDF العامة",
      ku_ba: "ڕێکخستنێن گشتی یێن PDF",
      ku_so: "ڕێکخستنە گشتییەکانی PDF"
    },
    docTitle: {
      en: "Document Title",
      ar: "عنوان المستند",
      ku_ba: "ناڤونیشانێ بەڵگەنامەیێ",
      ku_so: "ناونیشانی بەڵگەنامەکە"
    },
    docAuthor: {
      en: "Author / Creator",
      ar: "الكاتب / المنشئ",
      ku_ba: "نڤیسەر / دروستکەر",
      ku_so: "نووسەر / دروستکەر"
    },
    pageSizeLabel: {
      en: "Page Size",
      ar: "حجم الصفحة",
      ku_ba: "قەبارێ پەڕەی",
      ku_so: "قەبارەی پەڕە"
    },
    orientationLabel: {
      en: "Orientation Style",
      ar: "نمط الاتجاه",
      ku_ba: "ئاراستەیا پەڕەی",
      ku_so: "ئاراستەی پەڕە"
    },
    orientationAuto: {
      en: "Auto (Match Image Ratio)",
      ar: "تلقائي (مطابقة أبعاد الصورة)",
      ku_ba: "خۆکار (گونجاندن دگەل وێنەی)",
      ku_so: "خۆکار (گونجاندن لەگەڵ وێنەکە)"
    },
    orientationPortrait: {
      en: "Portrait (Vertical)",
      ar: "عمودي (طولي)",
      ku_ba: "ستوونی",
      ku_so: "ستوونی"
    },
    orientationLandscape: {
      en: "Landscape (Horizontal)",
      ar: "أفقي (عرضي)",
      ku_ba: "ئاسۆیی",
      ku_so: "ئاسۆیی"
    },
    marginLabel: {
      en: "Page Margins",
      ar: "حواف الصفحة",
      ku_ba: "لێوارێن پەڕەی",
      ku_so: "لێوارەکانی پەڕە"
    },
    marginNone: { en: "None (Full Bleed)", ar: "بدون حواف (ملء كامل)", ku_ba: "بێ لێوار", ku_so: "بێ لێوار" },
    marginThin: { en: "Thin (5mm)", ar: "ضيقة (5 مم)", ku_ba: "تەنک (5مم)", ku_so: "تەنک (5مم)" },
    marginNormal: { en: "Normal (15mm)", ar: "عادية (15 مم)", ku_ba: "نۆرمال (15مم)", ku_so: "ئاسایی (15مم)" },
    marginThick: { en: "Thick (25mm)", ar: "سميكة (25 مم)", ku_ba: "ستوور (25مم)", ku_so: "ستوور (25مم)" },
    pageNumbersLabel: {
      en: "Include Page Numbers",
      ar: "تضمين أرقام الصفحات",
      ku_ba: "زێدەکرنا ژمارێن پەڕەی",
      ku_so: "زیادکردنی ژمارەی پەڕەکان"
    },
    pageNumbersPos: {
      en: "Page Number Position",
      ar: "موقع رقم الصفحة",
      ku_ba: "جهێ ژمارەیا پەڕەی",
      ku_so: "شوێنی ژمارەی پەڕە"
    },
    posBottomCenter: { en: "Bottom Center", ar: "أسفل المنتصف", ku_ba: "خوارێ ل ناڤەڕاست", ku_so: "خوارەوە لە ناوەڕاست" },
    posBottomRight: { en: "Bottom Right / Left", ar: "أسفل الزاوية", ku_ba: "خوارێ ل لایێ ڕاست/چەپ", ku_so: "خوارەوە لە لای ڕاست/چەپ" },
    posTopCenter: { en: "Top Center", ar: "أعلى المنتصف", ku_ba: "سەری ل ناڤەڕاست", ku_so: "سەرەوە لە ناوەڕاست" },
    imageQuality: {
      en: "Export PDF Quality",
      ar: "جودة تصدير PDF",
      ku_ba: "کوالتیا هنارتنا PDF",
      ku_so: "کوالێتی هەناردەکردنی PDF"
    },
    qualityHigh: { en: "High (Original Detail)", ar: "عالية (التفاصيل الأصلية)", ku_ba: "بلند", ku_so: "بەرز" },
    qualityMedium: { en: "Medium (Compressed)", ar: "متوسطة (مضغوطة)", ku_ba: "ناڤنجی", ku_so: "مامناوەند" },
    qualityLow: { en: "Low (Smallest File)", ar: "منخفضة (أصغر حجم)", ku_ba: "نزم", ku_so: "نزم" },
    compilePdf: {
      en: "Compile Cosmic PDF Document",
      ar: "تجميع وإنتاج ملف PDF",
      ku_ba: "بەرهەمهێنانا فایلا PDF",
      ku_so: "بەرهەمهێنانی فایلی PDF"
    },
    compiling: {
      en: "Compiling high-resolution pages...",
      ar: "جاري تجميع الصفحات بدقة عالية...",
      ku_ba: "بەرهەمهێنانا پەڕان ب کوالتیا بلند...",
      ku_so: "بەرهەمهێنانی پەڕەکان بە کوالێتی بەرز..."
    },
    historyTitle: {
      en: "Your Export History",
      ar: "سجل ملفاتك المصدرة",
      ku_ba: "دیرۆکا هنارتنێن تە",
      ku_so: "مێژووی هەناردەکردنەکانت"
    },
    noHistory: {
      en: "No PDFs generated in this session yet.",
      ar: "لم يتم إنشاء أي ملفات PDF في هذه الجلسة بعد.",
      ku_ba: "هیچ فایلەکا PDF د ڤێ گەڕێ دا نەهاتیە دروستکرن.",
      ku_so: "هیچ فایلێکی PDF لەم خولەدا دروست نەکراوە."
    },
    pageText: {
      en: "Page",
      ar: "صفحة",
      ku_ba: "پەڕە",
      ku_so: "پەڕە"
    },
    pagesCountText: {
      en: "pages",
      ar: "صفحات",
      ku_ba: "پەڕە",
      ku_so: "پەڕە"
    },
    actions: {
      en: "Actions",
      ar: "الإجراءات",
      ku_ba: "کریار",
      ku_so: "کردارەکان"
    },
    rotate: {
      en: "Rotate 90°",
      ar: "تدوير 90°",
      ku_ba: "سووڕاندن 90°",
      ku_so: "سووڕاندن 90°"
    },
    overlayText: {
      en: "Page Annotation Text",
      ar: "نص توضيحي على الصفحة",
      ku_ba: "نڤیسینا ڕوونکردنەوەیێ ل سەر پەڕەی",
      ku_so: "نووسینی ڕوونکردنەوە لەسەر پەڕەکە"
    },
    overlayTextPlaceholder: {
      en: "Type header, caption, or explanation here...",
      ar: "اكتب ترويسة، تعليق، أو شرحاً هنا...",
      ku_ba: "ناڤ یان شروڤەکرنێ ل ڤێرێ بنڤیسە...",
      ku_so: "ناونیشان یان ڕوونکردنەوە لێرە بنووسە..."
    },
    textPositionLabel: {
      en: "Text Position",
      ar: "موضع النص",
      ku_ba: "جهێ نڤیسینێ",
      ku_so: "شوێنی نووسینەکە"
    },
    textSizeLabel: {
      en: "Text Size",
      ar: "حجم الخط",
      ku_ba: "قەبارێ نڤیسینێ",
      ku_so: "قەبارەی نووسینەکە"
    },
    fitStyleLabel: {
      en: "Image Fit Mode",
      ar: "طريقة ملاءمة الصورة",
      ku_ba: "شێوازێ جهبوونا وێنەی",
      ku_so: "شێوازی جێگیربوونی وێنەکە"
    },
    fitContain: {
      en: "Fit Page (Maintain Margins)",
      ar: "ملاءمة الصفحة (مع الهوامش)",
      ku_ba: "کۆمکرن د ناڤ پەڕەی دا",
      ku_so: "کۆکردنەوە لەناو پەڕەکەدا"
    },
    fitCover: {
      en: "Cover Page (Full Stretched)",
      ar: "تغطية الصفحة كاملاً (تمديد)",
      ku_ba: "ملء كامل",
      ku_so: "ملء کامل"
    },
    fitCenter: {
      en: "Center Original Size",
      ar: "توسيط الحجم الأصلي",
      ku_ba: "سەنتەركرنا قەبارێ ڕەسەن",
      ku_so: "سەنتەرکردنی قەبارەی ڕەسەن"
    },
    removePage: {
      en: "Delete Page",
      ar: "حذف الصفحة",
      ku_ba: "ژێبرنا پەڕەی",
      ku_so: "سڕینەوەی پەڕە"
    },
    moveUp: {
      en: "Move Up",
      ar: "نقل لأعلى",
      ku_ba: "برنە سەرێ",
      ku_so: "بردنە سەرەوە"
    },
    moveDown: {
      en: "Move Down",
      ar: "نقل لأسفل",
      ku_ba: "برنە خوارێ",
      ku_so: "بردنە خوارەوە"
    },
    emptyPages: {
      en: "Your PDF document is empty. Upload cosmic images or click presets to begin your creation journey!",
      ar: "مستند PDF الخاص بك فارغ حالياً. قم برفع الصور أو انقر على الإعدادات الجاهزة لبدء رحلة التصميم!",
      ku_ba: "پەڕەیێن تە ڤالانە. وێنان ببارزینە یان کلیک بکە بۆ دەستپێکرنێ!",
      ku_so: "بەڵگەنامەکەت بەتاڵە. وێنەکان باربکە یان کلیک بکە بۆ دەستپێکردن!"
    },
    clearAll: {
      en: "Clear All Pages",
      ar: "مسح جميع الصفحات",
      ku_ba: "پاقژکرنا هەمی پەڕان",
      ku_so: "پاککردنەوەی هەموو پەڕەکان"
    },
    previewTitle: {
      en: "Interactive PDF Outline Preview",
      ar: "معاينة تفاعلية لهيكل صفحات الـ PDF",
      ku_ba: "پێشبینیا پەڕێن PDF",
      ku_so: "پێشبینی لاپەڕەکانی PDF"
    },
    creatorWalletBonus: {
      en: "You earned simulated $10.00 creator revenue!",
      ar: "لقد كسبت 10.00$ عائدات منشئي محاكاة في محفظتك!",
      ku_ba: "تە قازانجەکێ ڕاهێنانا کریەتۆری یێ دەستکرد $10.00 ب دەست خست!",
      ku_so: "تۆ داهاتێکی دەستکردی دروستکەری بە بڕی $10.00 بەدەستهێنا!"
    },
    addTextPage: {
      en: "Add Empty Text Page",
      ar: "إضافة صفحة نصية فارغة",
      ku_ba: "زێدەکرنا پەڕەکێ نڤیسینێ یێ ڤالا",
      ku_so: "زیادکردنی پەڕەیەکی نووسینی بەتاڵ"
    },
    textPagePlaceholder: {
      en: "This is a full text page. You can write equations, reports, cosmic findings, or explanations here to be compiled into the PDF...",
      ar: "هذه صفحة نصية بالكامل. يمكنك كتابة المعادلات والتقارير والاكتشافات الكونية أو الشروحات هنا ليتم تجميعها في ملف الـ PDF...",
      ku_ba: "ڤە پارچە نڤیسینەکە. دشێی هاوکێشە، ڕاپۆرت، یان زانیاریان ل ڤێرێ بنڤیسی دا دگەل فایلی بهێنە کۆمکرن...",
      ku_so: "ئەمە پەڕەیەکی نووسینە. دەتوانی هاوکێشە، ڕاپۆرت، یان زانیاری لێرە بنووسی بۆ بەرهەمهێنان لەگەڵ فایلەکەدا..."
    }
  };

  const [pages, setPages] = useState<PdfPage[]>([]);
  const [docTitle, setDocTitle] = useState("Cosmic Findings Report");
  const [docAuthor, setDocAuthor] = useState("Hijr Space Explorer");
  const [pageSize, setPageSize] = useState<"a4" | "letter" | "a3" | "a5">("a4");
  const [orientation, setOrientation] = useState<"auto" | "portrait" | "landscape">("auto");
  const [margins, setMargins] = useState<"none" | "thin" | "normal" | "thick">("thin");
  const [includePageNumbers, setIncludePageNumbers] = useState(true);
  const [pageNumbersPos, setPageNumbersPos] = useState<"bottom-center" | "bottom-right" | "top-center">("bottom-center");
  const [quality, setQuality] = useState<"high" | "medium" | "low">("high");
  
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileProgress, setCompileProgress] = useState(0);
  const [history, setHistory] = useState<ExportedPdfLog[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("hagar_pdf_export_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error loading PDF history:", e);
    }
  }, []);

  // Save history helper
  const saveHistory = (newLog: ExportedPdfLog) => {
    const updated = [newLog, ...history].slice(0, 15);
    setHistory(updated);
    try {
      localStorage.setItem("hagar_pdf_export_history", JSON.stringify(updated));
    } catch (e) {
      console.error("Error saving PDF history:", e);
    }
  };

  // Format bytes to readable size
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Convert File to Base64 String
  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const newPage: PdfPage = {
          id: `page-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          imageSrc: e.target.result as string,
          imageName: file.name,
          imageSize: formatBytes(file.size),
          imageType: file.type,
          rotation: 0,
          fitStyle: "contain",
          textOverlay: "",
          textPosition: "bottom",
          textColor: "#ffffff",
          textSize: 16
        };
        setPages((prev) => [...prev, newPage]);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      Array.from(e.target.files).forEach((file: File) => {
        if (file.type.startsWith("image/")) {
          processFile(file);
        } else {
          showToast(
            lang === "ar" ? "يرجى اختيار ملفات صور صالحة فقط!" : "Please upload valid image files only!",
            lang === "ar" ? "صيغة غير صالحة" : "Invalid Format",
            "info"
          );
        }
      });
    }
  };

  // Drag and drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      Array.from(e.dataTransfer.files).forEach((file: File) => {
        if (file.type.startsWith("image/")) {
          processFile(file);
        }
      });
    }
  };

  // Quick Preset Add
  const handleAddPreset = async (presetUrl: string, name: string) => {
    try {
      setIsCompiling(true);
      const response = await fetch(presetUrl);
      const blob = await response.blob();
      const file = new File([blob], name, { type: "image/jpeg" });
      processFile(file);
      showToast(
        lang === "ar" ? `تمت إضافة صورة ${name} بنجاح` : `Added preset image ${name} successfully`,
        lang === "ar" ? "تمت الإضافة" : "Added Preset",
        "success"
      );
    } catch (e) {
      console.error(e);
      showToast(
        lang === "ar" ? "فشل تحميل الصورة الجاهزة" : "Failed to load preset image",
        "Error",
        "info"
      );
    } finally {
      setIsCompiling(false);
    }
  };

  // Add empty text page
  const handleAddEmptyTextPage = () => {
    // We create a blank white image as source
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 1100;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    const blankDataUrl = canvas.toDataURL("image/jpeg", 0.1);

    const newPage: PdfPage = {
      id: `text-page-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      imageSrc: blankDataUrl,
      imageName: "Empty Text Page",
      imageSize: "Blank Page",
      imageType: "image/jpeg",
      rotation: 0,
      fitStyle: "contain",
      textOverlay: t.textPagePlaceholder[lang],
      textPosition: "center",
      textColor: "#1e293b",
      textSize: 18
    };
    setPages((prev) => [...prev, newPage]);
  };

  // Rotate page image
  const rotatePage = (id: string) => {
    setPages(pages.map(p => {
      if (p.id === id) {
        return { ...p, rotation: (p.rotation + 90) % 360 };
      }
      return p;
    }));
  };

  // Delete individual page
  const deletePage = (id: string) => {
    setPages(pages.filter(p => p.id !== id));
  };

  // Reordering pages
  const movePage = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === pages.length - 1) return;

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    const updated = [...pages];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setPages(updated);
  };

  // Update specific page text overlay properties
  const updatePageOverlayText = (id: string, text: string) => {
    setPages(pages.map(p => p.id === id ? { ...p, textOverlay: text } : p));
  };

  const updatePageOverlayStyle = (id: string, field: "textPosition" | "textColor" | "textSize" | "fitStyle", value: any) => {
    setPages(pages.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const clearAllPages = () => {
    if (window.confirm(lang === "ar" ? "هل أنت متأكد من مسح جميع الصفحات؟" : "Are you sure you want to clear all pages?")) {
      setPages([]);
    }
  };

  // Load image helper
  const loadImageHelper = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = src;
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
    });
  };

  // Main Compile PDF function using Canvas rendering for perfect ligature
  const compileAndDownloadPdf = async () => {
    if (pages.length === 0) return;

    setIsCompiling(true);
    setCompileProgress(10);

    try {
      // Define page sizes in mm
      const PAGE_SIZES_MM = {
        a4: { w: 210, h: 297 },
        letter: { w: 215.9, h: 279.4 },
        a3: { w: 297, h: 420 },
        a5: { w: 148, h: 210 }
      };

      const baseSize = PAGE_SIZES_MM[pageSize];

      // Create jsPDF instance
      // We'll initialize with auto settings, and then set page sizes dynamically
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: pageSize
      });

      // Clear the default first page jsPDF creates so we can add them in loop
      // Or we will just overwrite the first page and then add pages.
      let firstPageDone = false;

      // Define margin size in mm
      let mmMargin = 0;
      if (margins === "thin") mmMargin = 5;
      else if (margins === "normal") mmMargin = 15;
      else if (margins === "thick") mmMargin = 25;

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        setCompileProgress(Math.floor(10 + (i / pages.length) * 80));

        // 1. Load image
        let imgEl: HTMLImageElement;
        try {
          imgEl = await loadImageHelper(page.imageSrc);
        } catch (err) {
          console.error("Error loading image for page", i, err);
          continue; // Skip failed images
        }

        // 2. Determine orientation & dimensions for this page
        let pageW = baseSize.w;
        let pageH = baseSize.h;
        let pOrientation: "p" | "l" = "p";

        if (orientation === "landscape") {
          pageW = baseSize.h;
          pageH = baseSize.w;
          pOrientation = "l";
        } else if (orientation === "portrait") {
          pageW = baseSize.w;
          pageH = baseSize.h;
          pOrientation = "p";
        } else {
          // Auto orientation - match image dimensions (factoring in rotation)
          const isRotated90 = page.rotation === 90 || page.rotation === 270;
          const currentImgW = isRotated90 ? imgEl.height : imgEl.width;
          const currentImgH = isRotated90 ? imgEl.width : imgEl.height;

          if (currentImgW > currentImgH) {
            pageW = baseSize.h;
            pageH = baseSize.w;
            pOrientation = "l";
          } else {
            pageW = baseSize.w;
            pageH = baseSize.h;
            pOrientation = "p";
          }
        }

        // Add or use active page
        if (!firstPageDone) {
          // Re-set format of first page
          pdf.deletePage(1); // delete default
          pdf.addPage([pageW, pageH], pOrientation);
          firstPageDone = true;
        } else {
          pdf.addPage([pageW, pageH], pOrientation);
        }

        // 3. Render Canvas for compiling image + rotation + overlays + text
        // High-res rendering: A4 is 210mm x 297mm. At 200 DPI, 1mm = ~7.87 pixels
        // Let's use 6 pixels per mm (around 150 DPI) for excellent balance of detail & file size
        const pxScale = 6; 
        const canvasW = Math.round(pageW * pxScale);
        const canvasH = Math.round(pageH * pxScale);
        const marginPx = Math.round(mmMargin * pxScale);

        const renderCanvas = document.createElement("canvas");
        renderCanvas.width = canvasW;
        renderCanvas.height = canvasH;
        const ctx = renderCanvas.getContext("2d");

        if (ctx) {
          // A. Draw white background
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvasW, canvasH);

          // B. Draw margins if margin is selected (visual outline)
          const printW = canvasW - (marginPx * 2);
          const printH = canvasH - (marginPx * 2);

          // C. Compute rotated image dimensions
          const isRotated90 = page.rotation === 90 || page.rotation === 270;
          const rotatedW = isRotated90 ? imgEl.height : imgEl.width;
          const rotatedH = isRotated90 ? imgEl.width : imgEl.height;

          // Compute size of image to fit in printable area
          let drawW = printW;
          let drawH = printH;
          let drawX = marginPx;
          let drawY = marginPx;

          if (page.fitStyle === "contain") {
            const scale = Math.min(printW / rotatedW, printH / rotatedH);
            drawW = rotatedW * scale;
            drawH = rotatedH * scale;
            drawX = marginPx + (printW - drawW) / 2;
            drawY = marginPx + (printH - drawH) / 2;
          } else if (page.fitStyle === "cover") {
            const scale = Math.max(printW / rotatedW, printH / rotatedH);
            drawW = rotatedW * scale;
            drawH = rotatedH * scale;
            drawX = marginPx + (printW - drawW) / 2;
            drawY = marginPx + (printH - drawH) / 2;
          } else if (page.fitStyle === "center") {
            // Drawn as original sizes but scaled to pixel density if too large
            const scale = Math.min(1, Math.min(printW / rotatedW, printH / rotatedH));
            drawW = rotatedW * scale;
            drawH = rotatedH * scale;
            drawX = marginPx + (printW - drawW) / 2;
            drawY = marginPx + (printH - drawH) / 2;
          }

          // Draw rotated image on canvas
          ctx.save();
          // Translate to the center of the target drawing rectangle
          ctx.translate(drawX + drawW / 2, drawY + drawH / 2);
          // Apply rotation
          ctx.rotate((page.rotation * Math.PI) / 180);
          // Draw image centered at 0, 0 (since translated)
          // Draw with dimensions swap if rotated by 90/270
          if (isRotated90) {
            ctx.drawImage(imgEl, -drawH / 2, -drawW / 2, drawH, drawW);
          } else {
            ctx.drawImage(imgEl, -drawW / 2, -drawH / 2, drawW, drawH);
          }
          ctx.restore();

          // D. Draw Text Overlay with native RTL support!
          if (page.textOverlay.trim()) {
            ctx.save();
            // Set font parameters
            const fontPx = Math.round(page.textSize * (pxScale / 2));
            ctx.font = `bold ${fontPx}px "Space Grotesk", "Inter", sans-serif`;
            ctx.fillStyle = page.textColor;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            // Multi-line text splitting
            const lines = page.textOverlay.split("\n");
            const lineHeight = fontPx * 1.3;
            
            let textY = canvasH - marginPx - 100; // default bottom
            if (page.textPosition === "top") {
              textY = marginPx + 100;
            } else if (page.textPosition === "center") {
              textY = canvasH / 2 - (lines.length - 1) * lineHeight / 2;
            }

            // Draw a semi-transparent text background box for readability if text overlay is on top of image
            const boxPadding = 15;
            const maxLineWidth = Math.max(...lines.map(line => ctx.measureText(line).width));
            
            ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
            const boxHeight = lines.length * lineHeight + boxPadding * 2;
            const boxY = textY - lineHeight / 2 - boxPadding;
            const boxWidth = Math.min(canvasW - marginPx * 2, maxLineWidth + boxPadding * 4);
            
            // Draw rounded background box for high legibility
            ctx.beginPath();
            ctx.roundRect(canvasW / 2 - boxWidth / 2, boxY, boxWidth, boxHeight, 15);
            ctx.fill();

            // Render characters nicely (RTL automatically handled by browser canvas drawing text)
            ctx.fillStyle = page.textColor;
            lines.forEach((line, index) => {
              ctx.fillText(line, canvasW / 2, textY + index * lineHeight);
            });

            ctx.restore();
          }

          // E. Draw Page Number if globally toggled
          if (includePageNumbers) {
            ctx.save();
            const pageNumSize = Math.round(11 * (pxScale / 2));
            ctx.font = `medium ${pageNumSize}px "JetBrains Mono", monospace`;
            ctx.fillStyle = "#475569"; // slate-600
            
            const numText = `${i + 1} / ${pages.length}`;
            let numX = canvasW / 2;
            let numY = canvasH - pageNumSize * 2;

            if (pageNumbersPos === "bottom-right") {
              numX = isRtl ? pageNumSize * 4 : canvasW - pageNumSize * 4;
              numY = canvasH - pageNumSize * 2;
            } else if (pageNumbersPos === "top-center") {
              numX = canvasW / 2;
              numY = pageNumSize * 3;
            }

            // Simple micro-background for page number
            ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
            ctx.beginPath();
            ctx.roundRect(numX - 50, numY - 15, 100, 30, 6);
            ctx.fill();

            ctx.fillStyle = "#334155";
            ctx.textAlign = "center";
            ctx.fillText(numText, numX, numY + 2);
            ctx.restore();
          }
        }

        // 4. Compress and add to jsPDF
        const compressionQuality = quality === "high" ? 0.95 : quality === "medium" ? 0.75 : 0.50;
        const pageDataUrl = renderCanvas.toDataURL("image/jpeg", compressionQuality);
        
        pdf.addImage(pageDataUrl, "JPEG", 0, 0, pageW, pageH, undefined, "FAST");
      }

      setCompileProgress(95);

      // 5. Add Document metadata info
      pdf.setProperties({
        title: docTitle,
        author: docAuthor,
        subject: "Generated Cosmic Compilation",
        creator: "Hijr Physics Platform"
      });

      // 6. Download file
      const cleanedFileName = docTitle.trim().replace(/[^a-z0-9]/gi, "_").toLowerCase() || "cosmic_report";
      pdf.save(`${cleanedFileName}.pdf`);

      // 7. Log simulated earnings and add transactions
      const earningsValue = 10.00;
      saveHistory({
        id: `pdf-${Date.now()}`,
        title: docTitle,
        author: docAuthor,
        pagesCount: pages.length,
        pageSize: pageSize.toUpperCase(),
        orientation: orientation === "auto" ? t.orientationAuto[lang] : orientation === "portrait" ? t.orientationPortrait[lang] : t.orientationLandscape[lang],
        timestamp: new Date().toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-US", { hour: "2-digit", minute: "2-digit" }) + " " + new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US"),
        simEarnings: earningsValue
      });

      // Reward creator
      logWalletTransaction(
        "earn", 
        earningsValue, 
        `Simulated Creator Bonus: Compiled PDF Document with ${pages.length} pages`, 
        `مكافأة المنشئ: تم إنشاء وتجميع ملف PDF بـ ${pages.length} صفحات`
      );

      // Trigger global event so parent components (like wallet) updates dynamically
      window.dispatchEvent(new Event("hagar_stats_updated"));

      showToast(
        lang === "ar" ? `تم تصدير ملف الـ PDF بنجاح! كسبت 10.00$ محاكاة!` : `PDF compiled successfully! Earned simulated $10.00!`,
        lang === "ar" ? "اكتمل التصوير" : "Compilation Success",
        "success"
      );

      setCompileProgress(100);
    } catch (e) {
      console.error(e);
      showToast(
        lang === "ar" ? "حدث خطأ أثناء تجميع ملف الـ PDF." : "An error occurred during PDF compilation.",
        "Error",
        "info"
      );
    } finally {
      setTimeout(() => {
        setIsCompiling(false);
        setCompileProgress(0);
      }, 800);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-100" id="pdf-maker-suite">
      
      {/* Intro Header Card */}
      <div className="cosmic-panel p-6 rounded-2xl border border-indigo-500/10 flex flex-col md:flex-row items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white glow-cyan shrink-0">
          <FileText className="w-8 h-8" />
        </div>
        <div className={`space-y-1 text-center md:text-left ${isRtl ? "md:text-right" : ""}`}>
          <h3 className="text-xl font-display font-extrabold text-white">
            {t.title[lang]}
          </h3>
          <p className="text-xs text-slate-400">
            {t.subtitle[lang]}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Controls & Settings */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* 1. UPLOADER ZONE */}
          <div className="cosmic-panel p-6 rounded-2xl space-y-4">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              <Upload className="w-4.5 h-4.5 text-cyan-400" />
              <span>{lang === "ar" ? "1. رفع وتحديد الصور" : "1. Upload & Select Images"}</span>
            </h4>

            {/* Drag & Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-800 hover:border-cyan-500/50 bg-slate-950/20 rounded-2xl p-8 text-center cursor-pointer transition-all hover:bg-slate-950/45 group relative overflow-hidden"
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                multiple
                className="hidden"
              />
              <FileUp className="w-10 h-10 text-slate-500 group-hover:text-cyan-400 mx-auto mb-3 animate-pulse" />
              <p className="text-xs text-slate-300 font-medium leading-relaxed max-w-xs mx-auto">
                {t.dragDropText[lang]}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">
                {t.supportedFormats[lang]}
              </p>
            </div>

            {/* Empty Text Page Addition */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handleAddEmptyTextPage}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>{t.addTextPage[lang]}</span>
              </button>
            </div>

            {/* Presets Grid */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-bold">
                {t.presetTry[lang]}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {SPACE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleAddPreset(preset.url, preset.name)}
                    disabled={isCompiling}
                    className="relative rounded-lg overflow-hidden h-14 border border-slate-900 hover:border-cyan-500/40 group cursor-pointer transition-all active:scale-95 text-left"
                  >
                    <img 
                      src={preset.url} 
                      alt={preset.name} 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-110 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-slate-950/50 group-hover:bg-slate-950/20 transition-all" />
                    <span className="absolute bottom-1 left-1.5 right-1.5 text-[9px] text-white font-semibold truncate bg-slate-950/85 px-1 py-0.5 rounded">
                      {isRtl ? preset.arName : preset.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2. GLOBAL PDF SETTINGS */}
          <div className="cosmic-panel p-6 rounded-2xl space-y-4">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              <Settings className="w-4.5 h-4.5 text-indigo-400" />
              <span>{t.globalSettings[lang]}</span>
            </h4>

            {/* Metadata Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  {t.docTitle[lang]}
                </label>
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500/50 text-white"
                />
              </div>
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  {t.docAuthor[lang]}
                </label>
                <input
                  type="text"
                  value={docAuthor}
                  onChange={(e) => setDocAuthor(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-cyan-500/50 text-white"
                />
              </div>
            </div>

            {/* Layout Options */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  {t.pageSizeLabel[lang]}
                </label>
                <select
                  value={pageSize}
                  onChange={(e: any) => setPageSize(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-500/50 text-white"
                >
                  <option value="a4">A4 (210 x 297 mm)</option>
                  <option value="letter">Letter (8.5 x 11 in)</option>
                  <option value="a3">A3 (297 x 420 mm)</option>
                  <option value="a5">A5 (148 x 210 mm)</option>
                </select>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  {t.orientationLabel[lang]}
                </label>
                <select
                  value={orientation}
                  onChange={(e: any) => setOrientation(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-500/50 text-white"
                >
                  <option value="auto">{t.orientationAuto[lang]}</option>
                  <option value="portrait">{t.orientationPortrait[lang]}</option>
                  <option value="landscape">{t.orientationLandscape[lang]}</option>
                </select>
              </div>
            </div>

            {/* Margins & Compression */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  {t.marginLabel[lang]}
                </label>
                <select
                  value={margins}
                  onChange={(e: any) => setMargins(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-500/50 text-white"
                >
                  <option value="none">{t.marginNone[lang]}</option>
                  <option value="thin">{t.marginThin[lang]}</option>
                  <option value="normal">{t.marginNormal[lang]}</option>
                  <option value="thick">{t.marginThick[lang]}</option>
                </select>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  {t.imageQuality[lang]}
                </label>
                <select
                  value={quality}
                  onChange={(e: any) => setQuality(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-500/50 text-white"
                >
                  <option value="high">{t.qualityHigh[lang]}</option>
                  <option value="medium">{t.qualityMedium[lang]}</option>
                  <option value="low">{t.qualityLow[lang]}</option>
                </select>
              </div>
            </div>

            {/* Page Numbering Options */}
            <div className="border-t border-slate-900 pt-3 space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={includePageNumbers}
                  onChange={(e) => setIncludePageNumbers(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-indigo-500 focus:ring-0 cursor-pointer"
                />
                <span>{t.pageNumbersLabel[lang]}</span>
              </label>

              {includePageNumbers && (
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                    {t.pageNumbersPos[lang]}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "bottom-center", label: t.posBottomCenter[lang] },
                      { id: "bottom-right", label: t.posBottomRight[lang] },
                      { id: "top-center", label: t.posTopCenter[lang] }
                    ].map((posOption) => (
                      <button
                        key={posOption.id}
                        type="button"
                        onClick={() => setPageNumbersPos(posOption.id as any)}
                        className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                          pageNumbersPos === posOption.id
                            ? "bg-indigo-500/10 border-indigo-500/45 text-indigo-400"
                            : "bg-slate-950/40 border-slate-900 text-slate-400 hover:text-slate-300"
                        }`}
                      >
                        {posOption.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Compile Actions */}
            <div className="pt-2">
              <button
                onClick={compileAndDownloadPdf}
                disabled={pages.length === 0 || isCompiling}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:opacity-95 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/10 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all text-xs"
              >
                {isCompiling ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{t.compiling[lang]} ({compileProgress}%)</span>
                  </>
                ) : (
                  <>
                    <FileDown className="w-4.5 h-4.5" />
                    <span>{t.compilePdf[lang]}</span>
                  </>
                )}
              </button>

              {isCompiling && (
                <div className="w-full bg-slate-950 rounded-full h-1.5 mt-3 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-1.5 rounded-full transition-all duration-300" 
                    style={{ width: `${compileProgress}%` }}
                  />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Page List & Preview */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="cosmic-panel p-6 rounded-2xl space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                <Layers className="w-4.5 h-4.5 text-cyan-400" />
                <span>{t.previewTitle[lang]} ({pages.length} {t.pagesCountText[lang]})</span>
              </h4>

              {pages.length > 0 && (
                <button
                  onClick={clearAllPages}
                  className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg text-[10px] font-mono hover:text-rose-300 transition-all cursor-pointer flex items-center gap-1 border border-rose-500/15"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.clearAll[lang]}</span>
                </button>
              )}
            </div>

            {pages.length === 0 ? (
              <div className="py-12 px-6 text-center text-slate-500 font-sans border-2 border-dashed border-slate-900/60 rounded-2xl flex flex-col items-center justify-center space-y-4">
                <FileImage className="w-12 h-12 text-slate-600 animate-pulse" />
                <p className="text-xs leading-relaxed max-w-sm">
                  {t.emptyPages[lang]}
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
                {pages.map((page, index) => {
                  const isRotated90 = page.rotation === 90 || page.rotation === 270;
                  return (
                    <div 
                      key={page.id} 
                      className="p-4 bg-slate-950/40 rounded-2xl border border-slate-900/60 flex flex-col md:flex-row gap-4 relative hover:border-slate-800 transition-all"
                    >
                      {/* Page Index Badge */}
                      <span className="absolute top-3 left-3 bg-indigo-500/25 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono px-2 py-0.5 rounded-full z-10 font-bold">
                        {t.pageText[lang]} {index + 1}
                      </span>

                      {/* Image Thumbnail with Rotation */}
                      <div className="w-full md:w-36 h-36 bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center border border-slate-900 shrink-0 relative p-1">
                        <img
                          src={page.imageSrc}
                          alt={page.imageName}
                          style={{ transform: `rotate(${page.rotation}deg)` }}
                          className={`max-w-full max-h-full transition-transform duration-300 ${
                            page.fitStyle === "contain" ? "object-contain" : page.fitStyle === "cover" ? "object-cover w-full h-full" : "object-none"
                          }`}
                        />
                      </div>

                      {/* Metadata & Inline Controls */}
                      <div className="flex-1 space-y-3 text-left">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <p className="text-xs font-semibold text-white truncate max-w-[200px]" title={page.imageName}>
                              {page.imageName}
                            </p>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                              {page.imageSize} &bull; {page.imageType.split("/")[1]?.toUpperCase()}
                            </p>
                          </div>

                          {/* Quick Shift buttons */}
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => movePage(index, "up")}
                              disabled={index === 0}
                              className="p-1.5 bg-slate-900 hover:bg-slate-850 rounded-lg text-slate-400 hover:text-white transition-all disabled:opacity-40 cursor-pointer"
                              title={t.moveUp[lang]}
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => movePage(index, "down")}
                              disabled={index === pages.length - 1}
                              className="p-1.5 bg-slate-900 hover:bg-slate-850 rounded-lg text-slate-400 hover:text-white transition-all disabled:opacity-40 cursor-pointer"
                              title={t.moveDown[lang]}
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Fit Style Select & Rotation Controls */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">
                              {t.fitStyleLabel[lang]}
                            </label>
                            <select
                              value={page.fitStyle}
                              onChange={(e: any) => updatePageOverlayStyle(page.id, "fitStyle", e.target.value)}
                              className="w-full py-1 px-1.5 bg-slate-900/60 border border-slate-900 rounded-lg text-[10px] text-slate-300 focus:outline-none"
                            >
                              <option value="contain">{t.fitContain[lang]}</option>
                              <option value="cover">{t.fitCover[lang]}</option>
                              <option value="center">{t.fitCenter[lang]}</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">
                              {t.rotate[lang]}
                            </label>
                            <button
                              onClick={() => rotatePage(page.id)}
                              className="w-full py-1.5 px-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-900 rounded-lg text-[10px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all"
                            >
                              <RotateCw className="w-3 h-3 text-cyan-400" />
                              <span>{page.rotation}°</span>
                            </button>
                          </div>
                        </div>

                        {/* Text Annotations Inputs */}
                        <div className="space-y-1.5">
                          <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block flex items-center gap-1">
                            <Type className="w-3 h-3 text-indigo-400" />
                            <span>{t.overlayText[lang]}</span>
                          </label>
                          <textarea
                            value={page.textOverlay}
                            onChange={(e) => updatePageOverlayText(page.id, e.target.value)}
                            placeholder={t.overlayTextPlaceholder[lang]}
                            rows={1}
                            className="w-full px-2.5 py-1.5 bg-slate-900/70 border border-slate-900 focus:border-cyan-500/40 rounded-xl text-xs font-semibold focus:outline-none text-white max-h-24 min-h-[36px]"
                          />
                        </div>

                        {/* Text Position & Size Panel (visible only when annotation exists) */}
                        {page.textOverlay.trim().length > 0 && (
                          <div className="grid grid-cols-3 gap-2 bg-slate-950/50 p-2 rounded-xl border border-slate-900/60 animate-fade-in">
                            <div>
                              <span className="text-[8px] font-mono text-slate-500 block uppercase">{t.textPositionLabel[lang]}</span>
                              <select
                                value={page.textPosition}
                                onChange={(e: any) => updatePageOverlayStyle(page.id, "textPosition", e.target.value)}
                                className="w-full bg-slate-900 border-none text-[9px] text-slate-300 mt-0.5 rounded px-1 py-0.5"
                              >
                                <option value="top">Top</option>
                                <option value="center">Center</option>
                                <option value="bottom">Bottom</option>
                              </select>
                            </div>
                            <div>
                              <span className="text-[8px] font-mono text-slate-500 block uppercase">{t.textSizeLabel[lang]}</span>
                              <input
                                type="number"
                                min={8}
                                max={48}
                                value={page.textSize}
                                onChange={(e) => updatePageOverlayStyle(page.id, "textSize", parseInt(e.target.value) || 12)}
                                className="w-full bg-slate-900 border-none text-[9px] text-slate-300 mt-0.5 rounded px-1 py-0.5 font-mono"
                              />
                            </div>
                            <div>
                              <span className="text-[8px] font-mono text-slate-500 block uppercase">Color</span>
                              <div className="flex items-center gap-1 mt-0.5">
                                <input
                                  type="color"
                                  value={page.textColor}
                                  onChange={(e) => updatePageOverlayStyle(page.id, "textColor", e.target.value)}
                                  className="w-4 h-4 rounded border-none cursor-pointer bg-transparent"
                                />
                                <span className="text-[8px] font-mono text-slate-400">{page.textColor.toUpperCase()}</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Page Action Footer */}
                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => deletePage(page.id)}
                            className="text-[9px] text-rose-500 hover:text-rose-400 flex items-center gap-1 cursor-pointer transition-all"
                            title={t.removePage[lang]}
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>{t.removePage[lang]}</span>
                          </button>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. EXPORT LOG HISTORY */}
          <div className="cosmic-panel p-6 rounded-2xl space-y-4">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              <History className="w-4.5 h-4.5 text-cyan-400" />
              <span>{t.historyTitle[lang]}</span>
            </h4>

            {history.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 italic text-left">
                {t.noHistory[lang]}
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {history.map((log) => (
                  <div 
                    key={log.id} 
                    className="p-3 bg-slate-950/50 rounded-xl border border-slate-900 text-xs flex items-center justify-between gap-4 hover:border-slate-800 transition-all"
                  >
                    <div className="text-left space-y-0.5 truncate">
                      <p className="font-semibold text-slate-200 truncate">
                        {log.title}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {log.pagesCount} {t.pagesCountText[lang]} &bull; {log.pageSize} &bull; {log.timestamp}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/15 px-2 py-0.5 rounded font-mono">
                        +${log.simEarnings.toFixed(2)}
                      </span>
                      <span className="p-1 bg-slate-900 rounded-lg text-indigo-400 border border-slate-800">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
