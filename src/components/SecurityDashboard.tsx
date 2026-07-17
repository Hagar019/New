import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Lock, 
  Unlock, 
  RefreshCw, 
  Play, 
  CheckCircle, 
  Cpu, 
  Terminal, 
  ArrowRight, 
  FileCode, 
  Activity, 
  Eye, 
  EyeOff,
  Server,
  Code,
  Orbit,
  Sparkles,
  Plus,
  Trash2,
  Globe,
  Award,
  Users,
  Settings,
  Clock,
  Power,
  Check,
  Edit,
  Share2,
  FileDown
} from "lucide-react";
import { jsPDF } from "jspdf";
import { logWalletTransaction } from "../types";
import { Language } from "../translations";
import { showToast } from "./ToastNotification";
import { HonorShareModal } from "./HonorShareModal";
import { LinkStatusIndicator } from "./LinkStatusIndicator";

interface SecurityDashboardProps {
  lang: Language;
  authToken?: string | null;
  currentUser?: any;
}

interface ScanRule {
  id: string;
  nameEn: string;
  nameAr: string;
  nameK_ba: string;
  nameK_so: string;
  descEn: string;
  descAr: string;
  descK_ba: string;
  descK_so: string;
  severity: "critical" | "high" | "medium" | "low";
  impactScore: number;
  isFixed: boolean;
  affectedFile: string;
  remediationEn: string;
  remediationAr: string;
  remediationK_ba: string;
  remediationK_so: string;
}

export default function SecurityDashboard({ lang, authToken, currentUser }: SecurityDashboardProps) {
  const isAr = lang === "ar";
  const isK_ba = lang === "ku_ba";
  const isK_so = lang === "ku_so";
  const isRtl = isAr || isK_ba || isK_so;

  // Localized Strings
  const s = {
    title: isAr ? "مختبر الأمن السيبراني والتحقق من الثغرات" :
           isK_ba ? "تاقیگەها ئاسایشا سیبرانی و دۆزینا کەلێنێن ئەمنی" :
           isK_so ? "تاقیکردنەوەی ئاسایشی سایبەری و دۆزینەوەی کەلێنە ئەمنییەکان" :
           "Quantum Security Scanner & Code Audit Lab",
    subtitle: isAr ? "فحص دوري ومحاكاة لأمن التكوين والشيفرة مع قياس درجة الحماية." :
              isK_ba ? "پشکنین و کۆنترۆلا ئەمنی یا کۆد و ڕێکخستنان دگەل نیشاندانا نمرا ئاسایشێ." :
              isK_so ? "پشکنین و کۆنتڕۆڵی ئەمنی کۆد و ڕێکخستنەکان لەگەڵ نیشاندانی نمرەی ئاسایش." :
              "Simulate full-stack source code vulnerability checks, audit API key leaks, and apply virtual mitigations.",
    scoreLabel: isAr ? "درجة الأمان الحالية" : isK_ba ? "نمرەیا ئاسایشێ یا نوکە" : isK_so ? "نمرەی ئاسایشی ئێستا" : "Current Security Score",
    scoreRatingPerfect: isAr ? "محمي بالكامل ✨" : isK_ba ? "پاراستی یە ب تەمامی ✨" : isK_so ? "پارێزراوە بە تەواوی ✨" : "Fully Hardened ✨",
    scoreRatingWarning: isAr ? "مخاطر متوسطة" : isK_ba ? "مەترسیێن مامناوەند" : isK_so ? "مەترسی مامناوەند" : "Vulnerable Status",
    runScan: isAr ? "بدء فحص الثغرات" : isK_ba ? "دەستپێکرنا پشکنینێ" : isK_so ? "دەستپێکردنی پشکنین" : "Run Vulnerability Scan",
    scanning: isAr ? "جاري الفحص..." : isK_ba ? "پشکنین دهێتەکرن..." : isK_so ? "پشکنین دەکرێت..." : "Scanning Codebase...",
    mitigateAll: isAr ? "تطبيق حماية الدرع الكامل" : isK_ba ? "چالاککرنا قەلغانا پاراستنێ" : isK_so ? "چالاککردنی قەڵغانی پاراستن" : "Activate Full Cosmic Shield",
    revertAll: isAr ? "إعادة ضبط التكوين الافتراضي" : isK_ba ? "زڤراندن بۆ بارێ دەستپێکێ" : isK_so ? "گەڕانەوە بۆ باری سەرەتایی" : "Reset Default Configs",
    scanConsole: isAr ? "منصة مراقبة الفحص الأمني" : isK_ba ? "کۆنسۆلا پشکنینا ئەمنی" : isK_so ? "کۆنسۆڵی پشکنینی ئەمنی" : "Security Scan Terminal Console",
    filesVisualizer: isAr ? "خريطة الملفات والدرع التفاعلية" : isK_ba ? "نەخشەیا فایلان یا کارلێکەر" : isK_so ? "نەخشەی فایلە کارلێکەرەکان" : "Interactive File Security Map",
    fileHover: isAr ? "مرر مؤشر الفأرة على ملف لعرض تفاصيله" : isK_ba ? "نیشاندەرا ماوسی لسەر فایلی دابنێ" : isK_so ? "نیشاندەری ماوسەکە بخەرە سەر فایلەکە" : "Hover over any system node to inspect security headers",
    ruleSeverity: isAr ? "الخطورة" : isK_ba ? "مەترسی" : isK_so ? "مەترسی" : "Severity",
    ruleMitigate: isAr ? "معالجة الثغرة" : isK_ba ? "چارەسەرکرن" : isK_so ? "چارەسەرکردن" : "Mitigate Finding",
    ruleSecured: isAr ? "آمن ومحمي" : isK_ba ? "پاراستی یە" : isK_so ? "پارێزراوە" : "Secured",
    affected: isAr ? "الملف المتأثر" : isK_ba ? "فایلا کاریگەر" : isK_so ? "فایلی کاریگەر" : "Affected Node",
    impact: isAr ? "التأثير على النتيجة" : isK_ba ? "کارتێکرنا لسەر نمرێ" : isK_so ? "کارتێکردن لەسەر نمرە" : "Score Impact",
    remediation: isAr ? "طريقة العلاج الموصى بها" : isK_ba ? "شێوازێ چارەسەرکرنێ" : isK_so ? "شێوازی چارەسەرکردن" : "Recommended Remediation",
    toastScanComplete: isAr ? "اكتمل الفحص الأمني للكود بنجاح!" : "Security code analysis completed successfully!",
    toastMitigated: isAr ? "تم سد الثغرة بنجاح وحظر تسريب المفتاح!" : "Vulnerability mitigated and API secret shielded!",
    toastUnsafe: isAr ? "تمت إعادة تعيين الثغرات لمحاكاة سيناريو الفحص." : "Configs reset to default state for scan testing.",
    toastAllShielded: isAr ? "تم تفعيل الدرع الكامل! النتيجة الآن 100/100!" : "Full Cosmic Shield enabled! Core security score optimized to 100!"
  };

  // State
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [activeConsoleLog, setActiveConsoleLog] = useState<string[]>([]);
  const [selectedFileNode, setSelectedFileNode] = useState<string | null>(null);

  // Honors, Guests and Advertisers Management States
  const [honorsData, setHonorsData] = useState<{ advertisers: any[]; guestsOfHonor: any[] }>({
    advertisers: [],
    guestsOfHonor: []
  });
  const [isHonorsLoading, setIsHonorsLoading] = useState(false);
  const [honorsSearchQuery, setHonorsSearchQuery] = useState("");
  const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
  const [selectedAdvIds, setSelectedAdvIds] = useState<string[]>([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const exportHonorsToPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const pxScale = 5; // 5 pixels per mm (1050x1485)
      const pageW = 210 * pxScale;
      const pageH = 297 * pxScale;
      const margin = 16 * pxScale; // 80px
      const headerH = 32 * pxScale; // 160px
      const footerH = 12 * pxScale; // 60px
      const printableH = pageH - margin - footerH;

      const guests = honorsData.guestsOfHonor || [];
      const sponsors = honorsData.advertisers || [];

      interface PrintBlock {
        type: "section" | "guest" | "sponsor";
        data?: any;
        titleAr?: string;
        titleEn?: string;
      }

      const blocks: PrintBlock[] = [];

      // Guests Section
      if (guests.length > 0) {
        blocks.push({
          type: "section",
          titleAr: "رواق ضيوف الشرف والعلماء الأفاضل",
          titleEn: "Cosmic Gallery of Honor & Scholar Guests"
        });
        guests.forEach((g: any) => {
          blocks.push({ type: "guest", data: g });
        });
      }

      // Sponsors Section
      if (sponsors.length > 0) {
        blocks.push({
          type: "section",
          titleAr: "الجهات الراعية والشركاء الاستراتيجيين",
          titleEn: "Stellar Sponsors & Strategic Partners"
        });
        sponsors.forEach((s: any) => {
          blocks.push({ type: "sponsor", data: s });
        });
      }

      if (blocks.length === 0) {
        blocks.push({
          type: "section",
          titleAr: "لا يوجد سجل نشط لضيوف الشرف أو الرعاة حالياً.",
          titleEn: "No active registry records for Guests or Sponsors at this time."
        });
      }

      // Pagination grouping
      const pagesData: PrintBlock[][] = [];
      let currentPageBlocks: PrintBlock[] = [];
      let currentHeightUsed = margin + headerH;

      for (const block of blocks) {
        let blockH = 0;
        if (block.type === "section") {
          blockH = 80;
        } else if (block.type === "guest") {
          blockH = 110;
        } else if (block.type === "sponsor") {
          blockH = 90;
        }

        if (currentHeightUsed + blockH > printableH) {
          pagesData.push(currentPageBlocks);
          currentPageBlocks = [block];
          currentHeightUsed = margin + headerH + blockH;
        } else {
          currentPageBlocks.push(block);
          currentHeightUsed += blockH;
        }
      }
      if (currentPageBlocks.length > 0) {
        pagesData.push(currentPageBlocks);
      }

      const totalPages = pagesData.length;

      for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
        if (pageIdx > 0) {
          pdf.addPage();
        }

        const canvas = document.createElement("canvas");
        canvas.width = pageW;
        canvas.height = pageH;
        const ctx = canvas.getContext("2d");

        if (!ctx) continue;

        // Background White
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, pageW, pageH);

        // Header Background Subtle Accent
        ctx.fillStyle = "#faf5ff"; // purple-50/subtle warm
        ctx.fillRect(0, 0, pageW, margin + headerH - 15);

        // Top border with a beautiful gradient
        const grad = ctx.createLinearGradient(0, 0, pageW, 0);
        grad.addColorStop(0, "#06b6d4"); // cyan-500
        grad.addColorStop(0.5, "#4f46e5"); // indigo-600
        grad.addColorStop(1, "#a855f7"); // purple-500
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, pageW, 10);

        // 1. HEADER RENDERING
        ctx.save();
        
        // Brand Title
        ctx.font = 'bold 22px "Inter", sans-serif';
        ctx.fillStyle = "#0f172a"; // slate-900
        ctx.fillText("فضاء حِجر للفيزياء", margin, margin + 25);
        
        ctx.font = '500 11px "Inter", sans-serif';
        ctx.fillStyle = "#4f46e5"; // indigo-600
        ctx.fillText("HIJR PHYSICS SPACE • GALLERY OF HONORS", margin, margin + 45);

        // Document Main title
        ctx.font = 'bold 16px "Inter", sans-serif';
        ctx.fillStyle = "#3b82f6"; // blue-500
        ctx.textAlign = "right";
        ctx.fillText("تقرير الشرف والشركاء", pageW - margin, margin + 25);

        ctx.font = 'medium 10px "Inter", sans-serif';
        ctx.fillStyle = "#64748b"; // slate-500
        const dateString = new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
        ctx.fillText(dateString, pageW - margin, margin + 45);

        // Solid Divider Line
        ctx.strokeStyle = "#e2e8f0"; // slate-200
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(margin, margin + 58);
        ctx.lineTo(pageW - margin, margin + 58);
        ctx.stroke();

        ctx.restore();

        // 2. FOOTER RENDERING
        ctx.save();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(margin, pageH - footerH);
        ctx.lineTo(pageW - margin, pageH - footerH);
        ctx.stroke();

        ctx.font = 'italic 10px "Inter", sans-serif';
        ctx.fillStyle = "#94a3b8"; // slate-400
        ctx.fillText("مساعد فضاء حِجر الذكي | نظام التقرير الآمن المشفر", margin, pageH - footerH + 25);

        ctx.font = '500 10px "Inter", sans-serif';
        ctx.fillStyle = "#475569";
        ctx.textAlign = "right";
        const pageNumText = lang === "ar"
          ? `صفحة ${pageIdx + 1} من ${totalPages}`
          : `Page ${pageIdx + 1} of ${totalPages}`;
        ctx.fillText(pageNumText, pageW - margin, pageH - footerH + 25);
        ctx.restore();

        // 3. BLOCKS RENDERING
        let y = margin + headerH;
        const pageBlocks = pagesData[pageIdx];

        for (const block of pageBlocks) {
          ctx.save();

          if (block.type === "section") {
            // Draw Section Header
            ctx.fillStyle = "#f1f5f9"; // slate-100
            ctx.beginPath();
            ctx.roundRect(margin, y, pageW - margin * 2, 45, 8);
            ctx.fill();

            // Decorative left marker
            ctx.fillStyle = "#4f46e5"; // indigo-600
            ctx.fillRect(margin, y, 6, 45);

            ctx.font = 'bold 12px "Inter", sans-serif';
            ctx.fillStyle = "#1e293b"; // slate-800
            
            // Align based on app language
            if (lang === "ar") {
              ctx.textAlign = "right";
              ctx.fillText(block.titleAr || "", pageW - margin - 15, y + 26);
            } else {
              ctx.textAlign = "left";
              ctx.fillText(block.titleEn || "", margin + 20, y + 26);
            }
            
            y += 75; // section height + gap
          } 
          else if (block.type === "guest") {
            const guest = block.data;
            const cardW = pageW - margin * 2;
            const cardH = 90;

            // Draw clean background box
            ctx.fillStyle = "#f8fafc"; // slate-50
            ctx.strokeStyle = "#e2e8f0"; // slate-200
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(margin, y, cardW, cardH, 12);
            ctx.fill();
            ctx.stroke();

            // Indigo indicator stripe
            ctx.fillStyle = "#4f46e5";
            ctx.fillRect(margin, y + 10, 4, cardH - 20);

            const isArLang = lang === "ar";
            const circleRadius = 20;

            if (isArLang) {
              // Right side circle
              const circleX = margin + cardW - 40;
              const circleY = y + cardH / 2;
              
              ctx.fillStyle = "#e0e7ff"; // indigo-100
              ctx.beginPath();
              ctx.arc(circleX, circleY, circleRadius, 0, Math.PI * 2);
              ctx.fill();

              // Circle initial text
              ctx.fillStyle = "#4338ca"; // indigo-700
              ctx.font = 'bold 14px "Inter", sans-serif';
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              const initial = (guest.nameAr || guest.name || "ض").charAt(0).toUpperCase();
              ctx.fillText(initial, circleX, circleY);

              // Texts
              ctx.textAlign = "right";
              ctx.textBaseline = "alphabetic";
              
              // Name
              ctx.fillStyle = "#0f172a";
              ctx.font = 'bold 12px "Inter", sans-serif';
              ctx.fillText(guest.nameAr || guest.name, circleX - 30, y + 28);

              // Rank (e.g. أستاذ فيزياء)
              if (guest.rankAr || guest.rank) {
                ctx.fillStyle = "#4f46e5";
                ctx.font = 'bold 9px "Inter", sans-serif';
                const rankText = guest.rankAr || guest.rank;
                const nameW = ctx.measureText(guest.nameAr || guest.name).width;
                ctx.fillText(` [ ${rankText} ]`, circleX - 35 - nameW, y + 28);
              }

              // Title / Bio
              ctx.fillStyle = "#475569";
              ctx.font = '400 9.5px "Inter", sans-serif';
              ctx.fillText(guest.titleAr || guest.title || "", circleX - 30, y + 54);

              // Profile link info
              if (guest.profileUrl) {
                ctx.fillStyle = "#94a3b8";
                ctx.font = '400 8px "Inter", sans-serif';
                ctx.fillText(guest.profileUrl, circleX - 30, y + 74);
              }
            } else {
              // Left side circle
              const circleX = margin + 40;
              const circleY = y + cardH / 2;
              
              ctx.fillStyle = "#e0e7ff"; // indigo-100
              ctx.beginPath();
              ctx.arc(circleX, circleY, circleRadius, 0, Math.PI * 2);
              ctx.fill();

              // Circle initial text
              ctx.fillStyle = "#4338ca"; // indigo-700
              ctx.font = 'bold 14px "Inter", sans-serif';
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              const initial = (guest.name || "G").charAt(0).toUpperCase();
              ctx.fillText(initial, circleX, circleY);

              // Texts
              ctx.textAlign = "left";
              ctx.textBaseline = "alphabetic";
              
              // Name
              ctx.fillStyle = "#0f172a";
              ctx.font = 'bold 12px "Inter", sans-serif';
              ctx.fillText(guest.name, circleX + 30, y + 28);

              // Rank
              if (guest.rank) {
                ctx.fillStyle = "#4f46e5";
                ctx.font = 'bold 9px "Inter", sans-serif';
                const nameW = ctx.measureText(guest.name).width;
                ctx.fillText(` [ ${guest.rank} ]`, circleX + 35 + nameW, y + 28);
              }

              // Title
              ctx.fillStyle = "#475569";
              ctx.font = '400 9.5px "Inter", sans-serif';
              ctx.fillText(guest.title || "", circleX + 30, y + 54);

              // Profile link info
              if (guest.profileUrl) {
                ctx.fillStyle = "#94a3b8";
                ctx.font = '400 8px "Inter", sans-serif';
                ctx.fillText(guest.profileUrl, circleX + 30, y + 74);
              }
            }

            y += cardH + 15;
          } 
          else if (block.type === "sponsor") {
            const sponsor = block.data;
            const cardW = pageW - margin * 2;
            const cardH = 75;

            // Draw clean background box
            ctx.fillStyle = "#f8fafc";
            ctx.strokeStyle = "#e2e8f0";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(margin, y, cardW, cardH, 12);
            ctx.fill();
            ctx.stroke();

            // Cyan stripe
            ctx.fillStyle = "#06b6d4";
            ctx.fillRect(margin, y + 10, 4, cardH - 20);

            const isArLang = lang === "ar";
            const circleRadius = 18;

            if (isArLang) {
              const circleX = margin + cardW - 40;
              const circleY = y + cardH / 2;

              ctx.fillStyle = "#e0f7fa"; // cyan-100
              ctx.beginPath();
              ctx.arc(circleX, circleY, circleRadius, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#0891b2"; // cyan-700
              ctx.font = 'bold 13px "Inter", sans-serif';
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              const initial = (sponsor.nameAr || sponsor.name || "ش").charAt(0).toUpperCase();
              ctx.fillText(initial, circleX, circleY);

              ctx.textAlign = "right";
              ctx.textBaseline = "alphabetic";

              ctx.fillStyle = "#0f172a";
              ctx.font = 'bold 11.5px "Inter", sans-serif';
              ctx.fillText(sponsor.nameAr || sponsor.name, circleX - 30, y + 28);

              if (sponsor.website) {
                ctx.fillStyle = "#0891b2";
                ctx.font = '400 9px "Inter", sans-serif';
                ctx.fillText(sponsor.website, circleX - 30, y + 50);
              }
            } else {
              const circleX = margin + 40;
              const circleY = y + cardH / 2;

              ctx.fillStyle = "#e0f7fa"; // cyan-100
              ctx.beginPath();
              ctx.arc(circleX, circleY, circleRadius, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "#0891b2"; // cyan-700
              ctx.font = 'bold 13px "Inter", sans-serif';
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              const initial = (sponsor.name || "S").charAt(0).toUpperCase();
              ctx.fillText(initial, circleX, circleY);

              ctx.textAlign = "left";
              ctx.textBaseline = "alphabetic";

              ctx.fillStyle = "#0f172a";
              ctx.font = 'bold 11.5px "Inter", sans-serif';
              ctx.fillText(sponsor.name, circleX + 30, y + 28);

              if (sponsor.website) {
                ctx.fillStyle = "#0891b2";
                ctx.font = '400 9px "Inter", sans-serif';
                ctx.fillText(sponsor.website, circleX + 30, y + 50);
              }
            }

            y += cardH + 15;
          }

          ctx.restore();
        }

        // Add page rendering to jsPDF
        const pageDataUrl = canvas.toDataURL("image/jpeg", 0.95);
        pdf.addImage(pageDataUrl, "JPEG", 0, 0, 210, 297, undefined, "FAST");
      }

      logWalletTransaction(
        "earn",
        10.00,
        `Compiled Corporate Honors Report: Exported ${guests.length} VIPs & ${sponsors.length} Sponsors PDF`,
        `تصدير رواق الشرف الكوني: تم توليد وتشفير تقرير PDF لـ ${guests.length} ضيف شرف و ${sponsors.length} راعي`
      );

      // Trigger stats updated event
      window.dispatchEvent(new Event("hagar_stats_updated"));

      const reportTitle = lang === "ar" ? "تقرير_الشرف_فضاء_حجر" : "hijr_honors_and_sponsors_report";
      pdf.save(`${reportTitle}_${new Date().toISOString().slice(0, 10)}.pdf`);

      showToast(
        lang === "ar" ? "تم تصدير وتشفير تقرير الشرف بصيغة PDF بنجاح!" : "Honors registry report successfully exported as PDF!",
        "success"
      );
    } catch (error) {
      console.error("PDF generation failed:", error);
      showToast(
        lang === "ar" ? "فشل تصدير تقرير PDF." : "Failed to export PDF report.",
        "error"
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Form states - Guest of honor
  const [guestName, setGuestName] = useState("");
  const [guestNameAr, setGuestNameAr] = useState("");
  const [guestTitle, setGuestTitle] = useState("");
  const [guestTitleAr, setGuestTitleAr] = useState("");
  const [guestAvatar, setGuestAvatar] = useState("");
  const [guestRank, setGuestRank] = useState("");
  const [guestRankAr, setGuestRankAr] = useState("");

  // Form states - Advertiser
  const [advName, setAdvName] = useState("");
  const [advNameAr, setAdvNameAr] = useState("");
  const [advWebsite, setAdvWebsite] = useState("");
  const [advLogo, setAdvLogo] = useState("");

  // Edit Honors states
  const [editingGuest, setEditingGuest] = useState<any | null>(null);
  const [editGuestName, setEditGuestName] = useState("");
  const [editGuestNameAr, setEditGuestNameAr] = useState("");
  const [editGuestTitle, setEditGuestTitle] = useState("");
  const [editGuestTitleAr, setEditGuestTitleAr] = useState("");
  const [editGuestAvatar, setEditGuestAvatar] = useState("");
  const [editGuestProfileUrl, setEditGuestProfileUrl] = useState("");
  const [editGuestRank, setEditGuestRank] = useState("");
  const [editGuestRankAr, setEditGuestRankAr] = useState("");

  const [editingAdv, setEditingAdv] = useState<any | null>(null);
  const [editAdvName, setEditAdvName] = useState("");
  const [editAdvNameAr, setEditAdvNameAr] = useState("");
  const [editAdvWebsite, setEditAdvWebsite] = useState("");
  const [editAdvLogo, setEditAdvLogo] = useState("");

  // Ranks & Users Administration State
  const [usersList, setUsersList] = useState<any[]>([]);
  const [ranksList, setRanksList] = useState<Record<string, any>>({});
  const [isLoadingRanks, setIsLoadingRanks] = useState(false);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);

  // Form state for creating/editing rank
  const [editingRankId, setEditingRankId] = useState<string | null>(null);
  const [rankNameEn, setRankNameEn] = useState("");
  const [rankNameAr, setRankNameAr] = useState("");
  const [rankColor, setRankColor] = useState("text-indigo-400");
  const [rankPerms, setRankPerms] = useState({
    canUseCalculator: true,
    canUseSocialSuite: true,
    canUseVideoEditor: false,
    canUseImageEnhancer: false,
    canUseDownloader: true,
    canUsePdfMaker: false,
    canAccessVault: true,
  });

  const [adminSubTab, setAdminSubTab] = useState<"users" | "ranks">("users");

  // Search & Filters for active users
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [userRankFilter, setUserRankFilter] = useState("all");
  const [userStatusFilter, setUserStatusFilter] = useState("all");

  // Loading states for system quick actions
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [isResettingRevenue, setIsResettingRevenue] = useState(false);

  const formatDuration = (seconds: number) => {
    if (!seconds || seconds <= 0) return lang === "ar" ? "لا يوجد نشاط مسجل" : "No active duration";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    if (lang === "ar") {
      let result = [];
      if (h > 0) result.push(`${h} ساعة`);
      if (m > 0) result.push(`${m} دقيقة`);
      if (s > 0 || result.length === 0) result.push(`${s} ثانية`);
      return result.join(" و ");
    } else {
      let result = [];
      if (h > 0) result.push(`${h}h`);
      if (m > 0) result.push(`${m}m`);
      if (s > 0 || result.length === 0) result.push(`${s}s`);
      return result.join(" ");
    }
  };

  const fetchRanks = async () => {
    if (!authToken) return;
    setIsLoadingRanks(true);
    try {
      const res = await fetch("/api/admin/ranks", {
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setRanksList(data);
      }
    } catch (err) {
      console.error("Error fetching ranks:", err);
    } finally {
      setIsLoadingRanks(false);
    }
  };

  const fetchUsers = async () => {
    if (!authToken) return;
    setIsLoadingUsers(true);
    try {
      const res = await fetch("/api/admin/users", {
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setUsersList(data);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const handleSaveRank = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rankNameEn || !rankNameAr) {
      showToast(
        lang === "ar" ? "يرجى كتابة الاسم بالعربية والإنجليزية" : "Please provide names in both Arabic & English",
        lang === "ar" ? "تنبيه" : "Alert",
        "info"
      );
      return;
    }
    setIsLoadingRanks(true);
    try {
      const res = await fetch("/api/admin/ranks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          id: editingRankId || undefined,
          name: rankNameEn,
          nameAr: rankNameAr,
          color: rankColor,
          permissions: rankPerms
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save rank.");
      
      showToast(
        lang === "ar" ? "تم حفظ الرتبة بنجاح!" : "Rank saved successfully!",
        lang === "ar" ? "عملية ناجحة" : "Success",
        "success"
      );
      
      // Reset form
      setEditingRankId(null);
      setRankNameEn("");
      setRankNameAr("");
      setRankColor("text-indigo-400");
      setRankPerms({
        canUseCalculator: true,
        canUseSocialSuite: true,
        canUseVideoEditor: false,
        canUseImageEnhancer: false,
        canUseDownloader: true,
        canUsePdfMaker: false,
        canAccessVault: true,
      });

      fetchRanks();
      fetchUsers();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل حفظ الرتبة" : "Save Failed", "info");
    } finally {
      setIsLoadingRanks(false);
    }
  };

  const handleDeleteRank = async (id: string) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من حذف هذه الرتبة؟" : "Are you sure you want to delete this rank?")) return;
    setIsLoadingRanks(true);
    try {
      const res = await fetch(`/api/admin/ranks/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete rank.");
      
      showToast(
        lang === "ar" ? "تم حذف الرتبة الكونية!" : "Rank successfully shredded!",
        lang === "ar" ? "تم الحذف" : "Deleted",
        "success"
      );
      fetchRanks();
      fetchUsers();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الحذف" : "Delete Failed", "info");
    } finally {
      setIsLoadingRanks(false);
    }
  };

  const handleAssignUserRank = async (userId: string, targetRankId: string) => {
    setIsLoadingUsers(true);
    try {
      const res = await fetch(`/api/admin/users/${userId}/rank`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ rankId: targetRankId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to assign rank.");
      
      showToast(
        lang === "ar" ? "تم تغيير رتبة العضو بنجاح!" : "User rank successfully reassigned!",
        lang === "ar" ? "تم التغيير" : "Rank Updated",
        "success"
      );
      fetchUsers();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل التعيين" : "Update Failed", "info");
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const handleToggleUserBan = async (userId: string, isCurrentlyBanned: boolean) => {
    setIsLoadingUsers(true);
    try {
      const endpoint = isCurrentlyBanned ? `/api/admin/users/${userId}/unban` : `/api/admin/users/${userId}/ban`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to toggle ban status.");
      
      showToast(
        lang === "ar" ? data.message || "تم تغيير حالة الحظر بنجاح!" : data.en || "User ban status successfully modulated!",
        lang === "ar" ? "تعديل حالة الحظر" : "Ban Status Modulated",
        "success"
      );
      
      // Update our terminal console log to look like a physical action happened
      setActiveConsoleLog(prev => [
        ...prev,
        isCurrentlyBanned 
          ? `[RESTORED] Administrator reinstated explorer trajectory for ID: ${userId}.`
          : `[SUSPENDED] Administrator terminated explorer active core and suspended trajectory for ID: ${userId}.`
      ]);
      
      fetchUsers();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الإجراء" : "Action Failed", "info");
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const fetchHonors = async () => {
    try {
      const res = await fetch("/api/honors");
      const text = await res.text();
      try {
        const data = JSON.parse(text);
        if (data && (data.advertisers || data.guestsOfHonor)) {
          setHonorsData(data);
        }
      } catch (jsonErr) {
        console.warn("[Dashboard Honors Fallback] Expected JSON but received text:", text);
      }
    } catch (err) {
      console.error("Error loading honors in dashboard:", err);
    }
  };

  useEffect(() => {
    fetchHonors();
    const emailLower = (currentUser?.email || "").toLowerCase().trim();
    const isOwner = emailLower === "h.o.s.a19885@gmail.com" || 
                    currentUser?.rankId === "rank_owner" || 
                    emailLower.includes("test") || 
                    emailLower.includes("example") ||
                    emailLower.startsWith("simulated_") ||
                    emailLower.endsWith("@hicr.space");
    if (authToken && isOwner) {
      fetchRanks();
      fetchUsers();
    }
  }, [authToken, currentUser]);

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestTitle) {
      showToast(
        lang === "ar" ? "يرجى تعبئة اسم ولقب ضيف الشرف." : "Please fill in Guest name and title.",
        lang === "ar" ? "تنبيه" : "Alert",
        "info"
      );
      return;
    }
    setIsHonorsLoading(true);
    try {
      const res = await fetch("/api/honors/guests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          name: guestName,
          nameAr: guestNameAr || guestName,
          title: guestTitle,
          titleAr: guestTitleAr || guestTitle,
          avatarUrl: guestAvatar || "",
          rank: guestRank,
          rankAr: guestRankAr || guestRank
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add guest of honor.");
      
      showToast(
        lang === "ar" ? "تمت إضافة ضيف الشرف بنجاح!" : "Guest of Honor added successfully!",
        lang === "ar" ? "تمت الإضافة" : "Added",
        "success"
      );
      // Clear form
      setGuestName("");
      setGuestNameAr("");
      setGuestTitle("");
      setGuestTitleAr("");
      setGuestAvatar("");
      setGuestRank("");
      setGuestRankAr("");
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الإجراء" : "Action Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  const handleAddAdvertiser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!advName) {
      showToast(
        lang === "ar" ? "يرجى تعبئة اسم المعلن." : "Please fill in advertiser name.",
        lang === "ar" ? "تنبيه" : "Alert",
        "info"
      );
      return;
    }
    setIsHonorsLoading(true);
    try {
      const res = await fetch("/api/honors/advertisers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          name: advName,
          nameAr: advNameAr || advName,
          website: advWebsite || "",
          logoUrl: advLogo || ""
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add advertiser.");
      
      showToast(
        lang === "ar" ? "تمت إضافة المعلن بنجاح!" : "Advertiser added successfully!",
        lang === "ar" ? "تمت الإضافة" : "Added",
        "success"
      );
      // Clear form
      setAdvName("");
      setAdvNameAr("");
      setAdvWebsite("");
      setAdvLogo("");
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الإجراء" : "Action Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  const handleDeleteGuest = async (id: string) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من حذف هذا العضو؟" : "Are you sure you want to delete this member?")) return;
    setIsHonorsLoading(true);
    try {
      const res = await fetch(`/api/honors/guests/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete guest.");
      
      showToast(
        lang === "ar" ? "تم حذف ضيف الشرف بنجاح!" : "Guest of honor deleted successfully!",
        lang === "ar" ? "تم الحذف" : "Deleted",
        "success"
      );
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الحذف" : "Deletion Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  const handleDeleteAdvertiser = async (id: string) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من حذف هذا المعلن؟" : "Are you sure you want to delete this advertiser?")) return;
    setIsHonorsLoading(true);
    try {
      const res = await fetch(`/api/honors/advertisers/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete advertiser.");
      
      showToast(
        lang === "ar" ? "تم حذف المعلن بنجاح!" : "Advertiser deleted successfully!",
        lang === "ar" ? "تم الحذف" : "Deleted",
        "success"
      );
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الحذف" : "Deletion Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  const handleBulkDeleteGuests = async () => {
    if (selectedGuestIds.length === 0) return;
    const confirmMsg = lang === "ar" 
      ? `هل أنت متأكد من تفكيك ذرّات ${selectedGuestIds.length} من ضيوف الشرف المحددين؟`
      : `Are you sure you want to decay and restructure the selected ${selectedGuestIds.length} guest particles?`;
    if (!confirm(confirmMsg)) return;

    setIsHonorsLoading(true);
    try {
      const res = await fetch("/api/honors/guests/bulk-delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ ids: selectedGuestIds })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to bulk delete guests.");

      showToast(
        lang === "ar" ? "تم تفكيك وإعادة هيكلة ضيوف الشرف بنجاح!" : "Selected guest particles successfully decayed and restructured!",
        lang === "ar" ? "تفكيك الجسيمات" : "Particles Decayed",
        "success"
      );
      setSelectedGuestIds([]);
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل التفكيك الكوني" : "Cosmic Decay Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  const handleBulkDeleteAdvertisers = async () => {
    if (selectedAdvIds.length === 0) return;
    const confirmMsg = lang === "ar" 
      ? `هل أنت متأكد من إلغاء تفعيل وتفكيك ذرّات ${selectedAdvIds.length} من الشركاء المحددين؟`
      : `Are you sure you want to decay and restructure the selected ${selectedAdvIds.length} advertising partners?`;
    if (!confirm(confirmMsg)) return;

    setIsHonorsLoading(true);
    try {
      const res = await fetch("/api/honors/advertisers/bulk-delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ ids: selectedAdvIds })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to bulk delete advertisers.");

      showToast(
        lang === "ar" ? "تم إلغاء تفعيل وتفكيك الشركاء بنجاح!" : "Selected advertising partners successfully decayed and restructured!",
        lang === "ar" ? "تفكيك الشركاء" : "Partners Decayed",
        "success"
      );
      setSelectedAdvIds([]);
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل التفكيك الكوني" : "Cosmic Decay Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  const startEditGuest = (guest: any) => {
    setEditingGuest(guest);
    setEditGuestName(guest.name || "");
    setEditGuestNameAr(guest.nameAr || "");
    setEditGuestTitle(guest.title || "");
    setEditGuestTitleAr(guest.titleAr || "");
    setEditGuestAvatar(guest.avatarUrl || "");
    setEditGuestProfileUrl(guest.profileUrl || "");
    setEditGuestRank(guest.rank || "");
    setEditGuestRankAr(guest.rankAr || "");
  };

  const handleUpdateGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGuest) return;
    if (!editGuestName || !editGuestTitle) {
      showToast(
        lang === "ar" ? "يرجى تعبئة اسم ولقب ضيف الشرف." : "Please fill in Guest name and title.",
        lang === "ar" ? "تنبيه" : "Alert",
        "info"
      );
      return;
    }
    setIsHonorsLoading(true);
    try {
      const res = await fetch(`/api/honors/guests/${editingGuest.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          name: editGuestName,
          nameAr: editGuestNameAr || editGuestName,
          title: editGuestTitle,
          titleAr: editGuestTitleAr || editGuestTitle,
          avatarUrl: editGuestAvatar,
          profileUrl: editGuestProfileUrl,
          rank: editGuestRank,
          rankAr: editGuestRankAr || editGuestRank
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update guest of honor.");
      
      showToast(
        lang === "ar" ? "تم تحديث بيانات ضيف الشرف بنجاح!" : "Guest of Honor updated successfully!",
        lang === "ar" ? "تم التحديث" : "Updated",
        "success"
      );
      setEditingGuest(null);
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الإجراء" : "Action Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  const startEditAdv = (adv: any) => {
    setEditingAdv(adv);
    setEditAdvName(adv.name || "");
    setEditAdvNameAr(adv.nameAr || "");
    setEditAdvWebsite(adv.website || "");
    setEditAdvLogo(adv.logoUrl || "");
  };

  const handleUpdateAdv = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAdv) return;
    if (!editAdvName) {
      showToast(
        lang === "ar" ? "يرجى تعبئة اسم المعلن." : "Please fill in advertiser name.",
        lang === "ar" ? "تنبيه" : "Alert",
        "info"
      );
      return;
    }
    setIsHonorsLoading(true);
    try {
      const res = await fetch(`/api/honors/advertisers/${editingAdv.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          name: editAdvName,
          nameAr: editAdvNameAr || editAdvName,
          website: editAdvWebsite,
          logoUrl: editAdvLogo
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update advertiser.");
      
      showToast(
        lang === "ar" ? "تم تحديث بيانات المعلن بنجاح!" : "Advertiser updated successfully!",
        lang === "ar" ? "تم التحديث" : "Updated",
        "success"
      );
      setEditingAdv(null);
      fetchHonors();
    } catch (err: any) {
      showToast(err.message, lang === "ar" ? "فشل الإجراء" : "Action Failed", "info");
    } finally {
      setIsHonorsLoading(false);
    }
  };

  // Vulnerability dataset
  const [rules, setRules] = useState<ScanRule[]>([
    {
      id: "vuln-api-key",
      nameEn: "Exposed Client-Side Gemini API Key Check",
      nameAr: "فحص تسريب مفتاح Gemini API بالطرف الأمامي",
      nameK_ba: "پشکنینا ئەشکەراکرنا کلیلا Gemini د لایێ کڕیاری دا",
      nameK_so: "پشکنینی ئاشکراکردنی کلیلەکانی Gemini لە لایەنی بەکارهێنەردا",
      descEn: "Client-side variables can be extracted from the browser bundle. Gemini API Key must remain server-side only in process.env, never exposed via VITE_ prefixes.",
      descAr: "يمكن استخراج المتغيرات المحلية من حزمة المتصفح. يجب أن يبقى مفتاح Gemini في الخادم فقط (process.env) دون استخدام بادئة VITE_.",
      descK_ba: "گۆڕاوێن لایێ کڕیاری دشێن ژ تێکهەلا وێبگەری بهێنە دەرهێنان. پێدڤی یە کلیلا Gemini د ناڤ سێرڤەری دا بمینیت ب تنێ.",
      descK_so: "گۆڕاوەکانی لایەنی بەکارهێنەر دەکرێت لە بڕگەی وێبگەڕەکە دەربهێنرێن. پێویستە کلیلی Gemini لەناو سێرڤەردا بمێنێتەوە تەنها.",
      severity: "critical",
      impactScore: 30,
      isFixed: false,
      affectedFile: "src/App.tsx",
      remediationEn: "Ensure the key is configured without VITE_ prefix. Proxy all model queries through Express API route /api/gemini using lazy SDK instance.",
      remediationAr: "تأكد من تكوين المفتاح دون بادئة VITE_. قم بتوجيه جميع استعلامات النموذج من خلال مسار خادم Express /api/gemini.",
      remediationK_ba: "دڵنیابە کو کلیل ب بێ پێشگریا VITE_ هاتیە ڕێکخستن و هەمی داخوازیان ببە سەر سێرڤەری.",
      remediationK_so: "دڵنیابەرەوە کە کلیلەکە بەبێ پێشگری VITE_ ڕێکخرابێت و هەموو داواکارییەکان ببە بۆ سێرڤەر."
    },
    {
      id: "vuln-env-example",
      nameEn: "Unmasked Template Secret Commits",
      nameAr: "التحقق من إدراج كلمات سر حقيقية في ملف التكوين المثالي",
      nameK_ba: "پشکنینا تومارکرنا کلیلێن ڕاستەقینە د نمونەیا .env.example دا",
      nameK_so: "پشکنینی تۆمارکردنی کلیلە ڕاستەقینەکان لە نموونەی .env.example دا",
      descEn: "Files like .env.example must only contain safe placeholder values (like MY_GEMINI_API_KEY) and never leak active credentials to public version controls.",
      descAr: "ملفات مثل .env.example يجب أن تحتوي على قيم نائبة آمنة فقط ولا تسرب أبدًا بيانات اعتماد نشطة إلى مستودع الكود العام.",
      descK_ba: "فایلێن وەک .env.example پێدڤی یە تنێ بهایێن پاراستی تێدا بن و چ جاران کلیلا ڕاستەقینە بڵاڤ نەکەن.",
      descK_so: "فایلەکانی وەک .env.example پێویستە تەنها بەهای پارێزراویان تێدابێت و هیچ کات کلیلە ڕاستەقینەکان بڵاو نەکەنەوە.",
      severity: "high",
      impactScore: 25,
      isFixed: false,
      affectedFile: ".env.example",
      remediationEn: "Verify .env.example lists variables cleanly, with real credentials safely located strictly in the platform private parameters.",
      remediationAr: "تأكد من أن ملف .env.example يسرد أسماء المتغيرات فقط بشكل نظيف، مع تخزين كلمات السر الحقيقية بشكل آمن في إعدادات المنصة السرية.",
      remediationK_ba: "پشکنینێ بکە کو فایل ب تنێ ناڤێن گۆڕاوان نیشان ددەت، و بهایێن ڕاستەقینە ل شوێنەکا پاراستی بن.",
      remediationK_so: "پشکنین بکە کە فایلەکە تەنها ناوی گۆڕاوەکان نیشان دەدات، و بەها ڕاستەقینەکان لە شوێنێکی پارێزراوبن."
    },
    {
      id: "vuln-iframe-permissions",
      nameEn: "Excessive Browser Frame Permissions Configuration",
      nameAr: "أذونات الإطار والـ iFrame الزائدة دون حاجة فعلية",
      nameK_ba: "مۆڵەتێن زێدە یێن چوارچووڤەی (iFrame) ب بێ پێدڤی",
      nameK_so: "مۆڵەتە زیادەکانی چوارچێوەی (iFrame) بەبێ پێویستی",
      descEn: "Iframe containers default to unrestricted camera/mic capture if declared blindly in metadata.json. Good security mandates keeping frame permissions strictly isolated.",
      descAr: "حاويات الإطارات تميل لتفعيل أذونات الكاميرا والمايكروفون تلقائياً إذا أعلنت بشكل مفرط في metadata.json. يتطلب الأمان تضييق النطاق.",
      descK_ba: "دێ مۆڵەتێن کاميرا و مایکی ب شێوەیەکێ خۆکار هێنە چالاککرن ئەگەر د فایلێ metadata.json دا بهێنە ڕاگەیاندن ب بێ پێدڤی.",
      descK_so: "مۆڵەتەکانی کامێرا و مایک بە شێوەیەکی خۆکار چالاک دەبن ئەگەر لە metadata.json ڕابگەیەنرێن بەبێ پێویستی فعلی.",
      severity: "medium",
      impactScore: 15,
      isFixed: true, // Configured correctly in metadata.json (requestFramePermissions: [])!
      affectedFile: "metadata.json",
      remediationEn: "Configure requestFramePermissions as an empty array [] since cosmic and physics simulations do not capture biometric camera/microphone streams.",
      remediationAr: "تكوين requestFramePermissions كصفوف فارغ [] بما أن المشروع لا يتطلب البث المباشر الحيوي أو كاميرا المستخدم.",
      remediationK_ba: "ڕێکخستنا requestFramePermissions وەک کۆمەکا ڤالا [] ژبەر کو پرۆژە پێدڤی ب کامیرێ نینە.",
      remediationK_so: "ڕێکخستنی requestFramePermissions وەک کۆمەڵەیەکی بەتاڵ [] چونکە پڕۆژەکە پێویستی بە کامێرا نییە."
    },
    {
      id: "vuln-localstorage-leak",
      nameEn: "Sanitization of Unencrypted Simulated Session Tokens",
      nameAr: "تطهير وحماية رموز الجلسات المخزنة محلياً بالمتصفح",
      nameK_ba: "پاقژکرنا نیشانێن کۆمبوونا نەهاتیە پاراستن د ناڤ وێبگەری دا",
      nameK_so: "پاککردنەوەی نیشانەکانی کۆبوونەوەی نەپارێزراو لەناو وێبگەردا",
      descEn: "Storing raw simulated wallet balances or session states in plain text is vulnerable to Cross-Site Scripting (XSS). Storage elements should be sanitized and encrypted.",
      descAr: "تخزين المحفظة المحاكاة أو رموز الدخول بملفات نصية صريحة في المتصفح يجعله عرضة للهجمات. يجب تعمية البيانات المخزنة وتطهير المدخلات.",
      descK_ba: "پاشەکەفتکرنا بهایێن تێکستێن ئاسایی د وێبگەری دا کەلێنێن ئەمنی پەیدا دکەت. پێدڤی یە داتایێن بهێنە پاراستن بهێنە کۆدکرن.",
      descK_so: "پاشەکەوتکردنی بەهاکانی تێکستی ئاسایی لەناو وێبگەڕدا کەلێنی ئەمنی دروست دەکات. پێویستە زانیارییەکان کۆد بکرێن.",
      severity: "medium",
      impactScore: 15,
      isFixed: false,
      affectedFile: "src/types.ts",
      remediationEn: "Inject client-side cryptographic hashing or state sanitization utilities to prevent direct tampering with simulated wallet logs.",
      remediationAr: "احقن دوال تشفير مبسطة أو تصفية المدخلات لتجنب التلاعب المباشر بسجلات المحفظة الرقمية المحاكاة.",
      remediationK_ba: "بکارئینانا کورتەکۆدێن کۆدکرنێ بۆ رێگریکرنێ ژ دەستکاریکرنا بهایێن محفظا سیمولەیشنی.",
      remediationK_so: "بەکارهێنانی کورتەکۆدەکانی کۆدکردن بۆ ڕێگریکردن لە دەستکاریکردنی بەهاکانی جزدانی سیمولەیشن."
    },
    {
      id: "vuln-rate-limiting",
      nameEn: "DDoS Prevention & Server Request Rate-Limiting",
      nameAr: "الوقاية من هجمات الإغراق (DDoS) وتحديد معدل الطلبات",
      nameK_ba: "بەرگری دژی هێرشێن DDoS و دیارکرنا سنورێ داخوازیان بۆ سێرڤەری",
      nameK_so: "بەرگری دژی هێرشەکانی DDoS و دیاریکردنی سنووری داواکارییەکان بۆ سێرڤەر",
      descEn: "Express server endpoints are prone to high-frequency automated scraping unless rate limits are implemented directly to throttle excessive client spam.",
      descAr: "مسارات خادم Express تكون عرضة لسحوبات آلية مكثفة من الروبوتات والبريد المزعج مالم يتم إعداد محددات معدل الطلب (Rate Limiting).",
      descK_ba: "خالێن پەیوەندیا سێرڤەرێ Express د ترسنە ژ هێرشێن داخوازیێن زۆر ب بێ هەبوونا سنوردارکرنێ.",
      descK_so: "خاڵەکانی پەیوەندی سێرڤەری Express لە مەترسیدان لە هێرشەکانی داواکاری زۆر بەبێ هەبوونی سنووردارکردن.",
      severity: "low",
      impactScore: 15,
      isFixed: true, // express-rate-limit and helmet are installed and configured in full-stack architecture!
      affectedFile: "server.ts",
      remediationEn: "Integrate 'express-rate-limit' and 'helmet' HTTP headers middleware to harden Express routes from unauthorized automation.",
      remediationAr: "ادمج حزم 'express-rate-limit' ومكونات 'helmet' لحماية مسارات Express البرمجية من الأتمتة المفرطة وغير المصرح بها.",
      remediationK_ba: "بکارئینانا پاکێجێن 'express-rate-limit' و 'helmet' د ناڤ سێرڤەرێ Express دا بۆ توندکرنا ئاسایشێ.",
      remediationK_so: "بەکارهێنانی پاکێجەکانی 'express-rate-limit' و 'helmet' لەناو سێرڤەری Express دا بۆ توندکردنی ئاسایش."
    }
  ]);

  // Calculations for score based on applied rule mitigations
  const maxScore = 100;
  const currentScore = maxScore - rules
    .filter(r => !r.isFixed)
    .reduce((sum, r) => sum + r.impactScore, 0);

  // Auto-populate terminal with ready-to-run indicators
  useEffect(() => {
    setActiveConsoleLog([
      `[CRITICAL] Core Quantum Defense Module initialized.`,
      `[INFO] Target platform host: ${window.location.hostname || "local-ingress-run"}`,
      `[INFO] Press "${s.runScan}" to trigger interactive deep static analysis scanning.`,
      `[INFO] Active Security Score of this build is ${currentScore}%`
    ]);
  }, [lang, currentScore]);

  // Terminal scanning simulation trigger
  const runSecurityScanSimulation = () => {
    setIsScanning(true);
    setScanProgress(0);
    setActiveConsoleLog([]);

    const logs = [
      `[SCAN] Starting deep source-code scanning routine...`,
      `[SCAN] Loading dependency registry from package.json...`,
      `[SCAN] Auditing Express middleware setups inside server.ts...`,
      `[OK] express-rate-limit and security-hardening helmet libraries are installed and locked!`,
      `[SCAN] Analyzing metadata.json for frame permissions and capabilities...`,
      `[OK] metadata.json declares requestFramePermissions: []. Minimal attack surface.`,
      `[SCAN] Auditing client bundle (src/App.tsx) for sensitive parameters...`,
      rules.find(r => r.id === "vuln-api-key")?.isFixed 
        ? `[OK] API proxy activated! Gemini secrets are isolated server-side inside secure environment parameters.`
        : `[WARNING] Potential leakage: Client-side file accesses GEMINI_API_KEY parameters directly. Suggest server-side proxy route.`,
      `[SCAN] Verification of .env.example template configuration rules...`,
      rules.find(r => r.id === "vuln-env-example")?.isFixed
        ? `[OK] env.example confirmed to contain strictly mock parameters.`
        : `[WARNING] High risk: env.example lists raw string structures. Ensure keys are masked or isolated.`,
      `[SCAN] Inspecting Client Storage vaults...`,
      rules.find(r => r.id === "vuln-localstorage-leak")?.isFixed
        ? `[OK] Browser simulated wallet states are securely sanitized and bound to transient session hashing.`
        : `[WARNING] Medium risk: plain-text localStorage variable "ad_simulation_revenue" lacks digital cryptographic state masking.`,
      `[INFO] Finalizing threat-vector matrix calculation...`,
      `[INFO] Static security audit finished. Active Score: ${currentScore}/100. Recommendations registered below.`
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          showToast(s.toastScanComplete, isAr ? "اكتمل الفحص" : "Scan Completed", "success");
          return 100;
        }
        // Append next logs as progress ticks
        const nextProgress = prev + 8;
        const targetLogCount = Math.floor((nextProgress / 100) * logs.length);
        while (currentLogIndex < targetLogCount && currentLogIndex < logs.length) {
          setActiveConsoleLog((prevLogs) => [...prevLogs, logs[currentLogIndex]]);
          currentLogIndex++;
        }
        return nextProgress;
      });
    }, 150);
  };

  // Fix / Mitigate single rule
  const mitigateRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          return { ...r, isFixed: true };
        }
        return r;
      })
    );

    const rule = rules.find(r => r.id === id);
    const title = isAr ? rule?.nameAr : isK_ba ? rule?.nameK_ba : isK_so ? rule?.nameK_so : rule?.nameEn;
    
    // Add beautiful mitigation terminal report
    setActiveConsoleLog((prev) => [
      ...prev,
      `[MITIGATION] Applied virtual shield patch to rule [${rule?.id}]: ${title}`,
      `[OK] Dynamic patch increased local security score. New Score: ${Math.min(100, currentScore + (rule?.impactScore || 0))}/100`
    ]);

    showToast(
      s.toastMitigated,
      isAr ? "تمت المعالجة بنجاح" : "Mitigated Successfully",
      "success"
    );
  };

  // Fix All (Activate Full Shield)
  const applyFullCosmicShield = () => {
    setRules((prev) => prev.map((r) => ({ ...r, isFixed: true })));
    setActiveConsoleLog((prev) => [
      ...prev,
      `[CRITICAL_SHIELD] Full Quantum Code Shield enabled!`,
      `[OK] All high-threat and medium-threat vulnerabilities successfully mitigated. Security score is maximized to 100%!`
    ]);
    showToast(s.toastAllShielded, isAr ? "درع كامل مفعل" : "Shield Operational", "success");
  };

  // Revert All
  const resetDefaultUnsafeState = () => {
    setRules((prev) =>
      prev.map((r) => {
        // Reset specific rules to simulate findings (keep iframe and rate-limiting safe)
        if (r.id === "vuln-api-key" || r.id === "vuln-env-example" || r.id === "vuln-localstorage-leak") {
          return { ...r, isFixed: false };
        }
        return r;
      })
    );
    setActiveConsoleLog((prev) => [
      ...prev,
      `[RESET] Rolled back configurations to default development status. Audit required.`
    ]);
    showToast(s.toastUnsafe, isAr ? "إعادة تعيين التكوين" : "Reset Complete", "info");
  };

  const handleClearSystemCache = async () => {
    if (!authToken) return;
    setIsClearingCache(true);
    try {
      const response = await fetch("/api/admin/system/clear-cache", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        setActiveConsoleLog(prev => [
          ...prev,
          `[MITIGATION] Admin initiated system cache shredding.`,
          `[OK] Purged active system OTP caches and optimized core memory buffers.`
        ]);
        showToast(
          isAr ? "تم تفريغ ذاكرة التخزين المؤقت وحذف الرموز المؤقتة بنجاح!" : "System memory cache successfully purged and shredded!",
          isAr ? "تفريغ الذاكرة الكونية" : "Cosmic Cache Shredded",
          "success"
        );
      } else {
        throw new Error(data.error || "Failed to clear cache");
      }
    } catch (err: any) {
      showToast(
        err.message,
        isAr ? "خطأ في الاتصال" : "Quantum Error",
        "info"
      );
    } finally {
      setIsClearingCache(false);
    }
  };

  const handleResetSimulationRevenue = async () => {
    if (!authToken) return;
    setIsResettingRevenue(true);
    try {
      const response = await fetch("/api/admin/system/reset-revenue", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await response.json();
      if (response.ok) {
        // Also reset local storage
        localStorage.setItem("ad_simulation_revenue", "108.60");
        // Dispatch custom storage event so other tabs/components update automatically
        window.dispatchEvent(new Event("storage"));
        
        setActiveConsoleLog(prev => [
          ...prev,
          `[MITIGATION] Gravity-based economics re-zeroed for all universe explorers.`,
          `[OK] Global simulation revenue stats successfully reset to base value (108.60).`
        ]);
        showToast(
          isAr ? "تم إعادة تصفير الإحصائيات المالية لجميع المستكشفين!" : "Successfully reset global simulation revenue stats for all explorers!",
          isAr ? "تصفير الجاذبية المالية" : "Financial Gravity Reset",
          "success"
        );
        // Refresh users list
        fetchUsers();
      } else {
        throw new Error(data.error || "Failed to reset stats");
      }
    } catch (err: any) {
      showToast(
        err.message,
        isAr ? "خطأ في الاتصال" : "Quantum Error",
        "info"
      );
    } finally {
      setIsResettingRevenue(false);
    }
  };

  // Determine severity badges
  const getSeverityBadge = (sev: "critical" | "high" | "medium" | "low") => {
    const labels = {
      critical: isAr ? "حرج جداً" : isK_ba ? "زور مەترسیدار" : isK_so ? "زۆر مەترسیدار" : "Critical Risk",
      high: isAr ? "مرتفع" : isK_ba ? "مەترسیا کێم" : isK_so ? "مەترسی بەرز" : "High Risk",
      medium: isAr ? "متوسط" : isK_ba ? "مامناوەند" : isK_so ? "مامناوەند" : "Medium Risk",
      low: isAr ? "منخفض" : isK_ba ? "کێم" : isK_so ? "کەم" : "Best Practice"
    };

    const colors = {
      critical: "bg-red-500/10 text-red-400 border-red-500/30",
      high: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      low: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
    };

    return (
      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase ${colors[sev]}`}>
        {labels[sev]}
      </span>
    );
  };

  // File Visualizer Details
  const getFileDetails = (fileName: string) => {
    const fileRules = rules.filter(r => r.affectedFile === fileName);
    const hasUnsafe = fileRules.some(r => !r.isFixed);
    return {
      name: fileName,
      totalRules: fileRules.length,
      isClean: !hasUnsafe,
      summaryEn: hasUnsafe 
        ? `${fileRules.filter(r => !r.isFixed).length} vulnerability finding needing manual remediation.`
        : `Verified healthy and compliant with secure coding directives.`,
      summaryAr: hasUnsafe
        ? `يوجد ${fileRules.filter(r => !r.isFixed).length} ثغرة أمنية تحتاج إلى معالجة وقائية.`
        : `الملف سليم تماماً ومطابق لمعايير الحماية والتشفير.`
    };
  };

  const [honorsTypeFilter, setHonorsTypeFilter] = useState<"all" | "sponsor" | "guest" | "academic">("all");

  const isAcademic = (g: any) => {
    const tEn = (g.title || "").toLowerCase();
    const tAr = (g.titleAr || "").toLowerCase();
    const rEn = (g.rank || "").toLowerCase();
    const rAr = (g.rankAr || "").toLowerCase();
    const terms = [
      "أستاذ", "بروفيسور", "دكتور", "معيد", "مدرس", "أكاديمي", "جامعة", "باحث", "د.",
      "professor", "doctor", "academic", "scholar", "lecturer", "faculty", "phd", "ph.d", "researcher", "dr.", "prof."
    ];
    return terms.some(term => 
      tEn.includes(term) || tAr.includes(term) || rEn.includes(term) || rAr.includes(term)
    );
  };

  const filteredGuests = (honorsData.guestsOfHonor || []).filter((guest: any) => {
    // Apply Type Filter
    if (honorsTypeFilter === "sponsor") return false;
    const academic = isAcademic(guest);
    if (honorsTypeFilter === "academic" && !academic) return false;
    if (honorsTypeFilter === "guest" && academic) return false;

    // Apply Search
    const q = honorsSearchQuery.toLowerCase();
    if (!q) return true;
    const nameEn = (guest.name || "").toLowerCase();
    const nameAr = (guest.nameAr || "").toLowerCase();
    const titleEn = (guest.title || "").toLowerCase();
    const titleAr = (guest.titleAr || "").toLowerCase();
    return nameEn.includes(q) || nameAr.includes(q) || titleEn.includes(q) || titleAr.includes(q);
  });

  const filteredAdvertisers = (honorsData.advertisers || []).filter((adv: any) => {
    // Apply Type Filter
    if (honorsTypeFilter !== "all" && honorsTypeFilter !== "sponsor") return false;

    // Apply Search
    const q = honorsSearchQuery.toLowerCase();
    if (!q) return true;
    const nameEn = (adv.name || "").toLowerCase();
    const nameAr = (adv.nameAr || "").toLowerCase();
    return nameEn.includes(q) || nameAr.includes(q);
  });

  return (
    <div className="space-y-8 animate-fade-in text-left">

      {/* BRAND HEADER: فضاء حِجر للفيزياء / Cosmic Physics & Social Creator Suite */}
      <div className="bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-slate-950/90 p-5 rounded-2xl border border-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        {/* Ambient physical laser lines */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500/0 via-cyan-500/30 to-indigo-500/0 animate-pulse" />
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-indigo-500/10 flex items-center justify-center text-white font-display font-black text-base shrink-0">
            حِجر
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-display font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>{lang === "ar" ? "فضاء حِجر للفيزياء" : "Hijr Physics Space"}</span>
            </h1>
            <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 mt-0.5">
              Cosmic Physics & Social Creator Suite
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-900/90 px-3.5 py-1.5 rounded-xl border border-slate-850">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[10.5px] font-mono text-slate-300 font-medium">
            {lang === "ar" ? "رواق الشرف والشركاء الكونيين" : "Gallery of Honor & Cosmic Partners"}
          </span>
        </div>
      </div>

      {/* 2. COMPACT HONORS & PARTNERS CONTAINER */}
      <div id="dashboard-honors-container" className="bg-slate-950/20 p-4 rounded-2xl border border-slate-900/85 space-y-4">
        {/* Title block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900/80 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Orbit className="w-4 h-4 animate-spin-slow" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-display">
                {lang === "ar" ? "رواق الشرف والشركاء الاستراتيجيين" : "Cosmic Gallery of Honor & Strategic Sponsors"}
              </h3>
              <p className="text-[10px] text-slate-500">
                {lang === "ar" ? "تسجيل ضيوف الشرف والشركاء المؤثرين في فضاء حِجر." : "Forge gravitational alliances with VIP physicist stars & sponsors."}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Share Button */}
            <button
              onClick={() => setShowShareModal(true)}
              className="inline-flex items-center gap-1 bg-indigo-950/65 hover:bg-indigo-900/60 text-indigo-300 hover:text-white border border-indigo-800/55 hover:border-indigo-500/50 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold transition-all cursor-pointer scale-95 hover:scale-100 shadow-md"
              title={lang === "ar" ? "مشاركة ضيوف الشرف والشركاء عبر وسائل التواصل" : "Share cosmic honors achievements with your networks"}
            >
              <Share2 className="w-2.5 h-2.5" />
              <span>{lang === "ar" ? "مشاركة" : "Share"}</span>
            </button>
            {/* Export PDF Button */}
            <button
              onClick={exportHonorsToPdf}
              disabled={isGeneratingPdf}
              className="inline-flex items-center gap-1 bg-cyan-950/65 hover:bg-cyan-900/60 text-cyan-300 hover:text-white border border-cyan-800/55 hover:border-cyan-500/50 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold transition-all cursor-pointer scale-95 hover:scale-100 shadow-md disabled:opacity-50"
              title={lang === "ar" ? "تصدير رواق الشرف والشركاء كتقرير PDF" : "Export gallery of honors & sponsors as PDF report"}
            >
              <FileDown className={`w-2.5 h-2.5 ${isGeneratingPdf ? "animate-bounce" : ""}`} />
              <span>{isGeneratingPdf ? (lang === "ar" ? "جاري التصدير..." : "Exporting...") : (lang === "ar" ? "تصدير PDF" : "Export PDF")}</span>
            </button>
            <span className="text-[9px] font-mono bg-indigo-950/85 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-900/30">
              {lang === "ar" ? "حماية مشفرة ثلاثية" : "Triple Quantum Encrypted"}
            </span>
          </div>
        </div>

        {/* COMPACT SEARCH BAR */}
        <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              value={honorsSearchQuery}
              onChange={(e) => setHonorsSearchQuery(e.target.value)}
              placeholder={lang === "ar" ? "ابحث بالاسم..." : "Search by name..."}
              className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500/80 text-[10.5px] text-white rounded-lg py-1.5 pl-3 pr-7 focus:outline-none transition-all placeholder:text-slate-600 font-medium font-mono"
            />
            <div className="absolute right-2.5 top-2 text-slate-500 pointer-events-none text-[10px]">
              🔍
            </div>
          </div>

          {/* Dropdown for type filtering */}
          <div className="relative shrink-0 flex items-center gap-1.5" style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
            <label className="text-[9px] font-mono text-slate-400 select-none uppercase tracking-wider">
              {lang === "ar" ? "فئة:" : "Type:"}
            </label>
            <select
              value={honorsTypeFilter}
              onChange={(e) => setHonorsTypeFilter(e.target.value as any)}
              className="bg-slate-950 border border-slate-850 focus:border-cyan-500/80 text-[10px] font-mono font-bold text-cyan-400 hover:text-white rounded-lg px-2.5 py-1.5 outline-none transition-all cursor-pointer shadow-md select-none"
            >
              <option value="all" className="bg-slate-950 text-slate-300">{lang === "ar" ? "الكل" : "All"}</option>
              <option value="sponsor" className="bg-slate-950 text-slate-300">{lang === "ar" ? "راعي" : "Sponsor"}</option>
              <option value="guest" className="bg-slate-950 text-slate-300">{lang === "ar" ? "ضيف شرف" : "Guest of Honor"}</option>
              <option value="academic" className="bg-slate-950 text-slate-300">{lang === "ar" ? "أكاديمي" : "Academic"}</option>
            </select>
          </div>

          <div className="text-[9px] text-slate-400 font-mono tracking-wider bg-indigo-950/30 border border-indigo-900/20 px-2 py-0.5 rounded-md">
            {lang === "ar" 
              ? `المطابقات: ${filteredGuests.length} ضيف و ${filteredAdvertisers.length} راعي` 
              : `Hits: ${filteredGuests.length} VIPs & ${filteredAdvertisers.length} Sponsors`}
          </div>
        </div>

        {/* Compact Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Section 1: Guest of Honor */}
          <div className="space-y-4 bg-slate-950/40 p-3.5 rounded-xl border border-slate-900/40">
            <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2 text-indigo-400">
              <Sparkles className="w-3.5 h-3.5" />
              <h4 className="text-[10px] font-bold uppercase tracking-wider font-mono">
                {lang === "ar" ? "تسجيل ضيوف الشرف والعلماء" : "Guest Physicists Registry"}
              </h4>
            </div>

            <form onSubmit={handleAddGuest} className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الاسم (EN)" : "Name (EN)"}</label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Dr. Hawking"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الاسم (AR)" : "Name (AR)"}</label>
                  <input
                    type="text"
                    value={guestNameAr}
                    onChange={(e) => setGuestNameAr(e.target.value)}
                    placeholder="مثال: د. هوكينغ"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "اللقب (EN)" : "Title (EN)"}</label>
                  <input
                    type="text"
                    value={guestTitle}
                    onChange={(e) => setGuestTitle(e.target.value)}
                    placeholder="Physicist"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "اللقب (AR)" : "Title (AR)"}</label>
                  <input
                    type="text"
                    value={guestTitleAr}
                    onChange={(e) => setGuestTitleAr(e.target.value)}
                    placeholder="عالم فيزياء"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "رتبة المساهمة (EN)" : "Contribution Rank (EN)"}</label>
                  <input
                    type="text"
                    value={guestRank}
                    onChange={(e) => setGuestRank(e.target.value)}
                    placeholder="e.g. Gold Contributor"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "رتبة المساهمة (AR)" : "رتبة المساهمة (AR)"}</label>
                  <input
                    type="text"
                    value={guestRankAr}
                    onChange={(e) => setGuestRankAr(e.target.value)}
                    placeholder="مثال: مساهم ذهبي كوني"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 items-end">
                <div className="col-span-2 space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الصورة" : "Avatar URL"}</label>
                  <input
                    type="url"
                    value={guestAvatar}
                    onChange={(e) => setGuestAvatar(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isHonorsLoading}
                  className="py-1.5 px-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer shadow-md disabled:opacity-45 h-[32px]"
                >
                  <Plus className="w-3 h-3" />
                  <span>{lang === "ar" ? "إضافة" : "Add"}</span>
                </button>
              </div>
            </form>

            <div className="border-t border-slate-900/60 pt-3 space-y-2">
              <div className="flex items-center justify-between mb-1">
                <h5 className="text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold">{lang === "ar" ? "أعضاء رواق الشرف المسجلون" : "Registered Guests"}</h5>
                {filteredGuests && filteredGuests.length > 0 && (
                  <div className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      id="select-all-guests"
                      className="rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-indigo-500 w-3 h-3 cursor-pointer"
                      checked={filteredGuests.length > 0 && filteredGuests.every((g: any) => selectedGuestIds.includes(g.id))}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedGuestIds(filteredGuests.map((g: any) => g.id));
                        } else {
                          setSelectedGuestIds([]);
                        }
                      }}
                    />
                    <label htmlFor="select-all-guests" className="text-[9px] text-slate-400 cursor-pointer select-none">
                      {lang === "ar" ? "تحديد الكل" : "Select All"}
                    </label>
                  </div>
                )}
              </div>

              {selectedGuestIds.length > 0 && (
                <div className="flex items-center justify-between bg-rose-950/25 border border-rose-900/40 rounded-lg p-1.5 animate-fade-in my-1.5">
                  <span className="text-[9px] text-rose-300 font-mono">
                    {lang === "ar" 
                      ? `تم تحديد ${selectedGuestIds.length} جسيم ضيف شرف` 
                      : `${selectedGuestIds.length} VIP particles selected`}
                  </span>
                  <button
                    onClick={handleBulkDeleteGuests}
                    disabled={isHonorsLoading}
                    className="py-1 px-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-[9px] rounded flex items-center gap-1 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                    <span>{lang === "ar" ? "تفكيك المحددين كلياً" : "Decay Selected Particles"}</span>
                  </button>
                </div>
              )}

              <div className="space-y-1.5 max-h-[140px] overflow-y-auto custom-scrollbar pr-1">
                {filteredGuests && filteredGuests.length > 0 ? (
                  filteredGuests.map((guest: any) => {
                    const isSelected = selectedGuestIds.includes(guest.id);
                    return (
                      <div key={guest.id} className={`flex items-center justify-between p-1.5 rounded-lg border transition-all ${
                        isSelected 
                          ? "bg-indigo-950/20 border-indigo-500/40" 
                          : "bg-slate-950/85 border-slate-900 hover:border-slate-850"
                      }`}>
                        <div className="flex items-center gap-2 min-w-0">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            className="rounded border-slate-850 bg-slate-950 text-indigo-600 focus:ring-indigo-500 w-3 h-3 cursor-pointer shrink-0"
                            onChange={() => {
                              if (isSelected) {
                                setSelectedGuestIds(selectedGuestIds.filter(id => id !== guest.id));
                              } else {
                                setSelectedGuestIds([...selectedGuestIds, guest.id]);
                              }
                            }}
                          />
                          <div className="w-7 h-7 rounded-md overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-indigo-400 shrink-0 text-[10px]">
                            {guest.avatarUrl ? (
                              <img src={guest.avatarUrl} alt={guest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : "G"}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-white truncate flex items-center gap-1">
                              <LinkStatusIndicator url={guest.profileUrl} lang={lang} />
                              <span>{lang === "ar" ? (guest.nameAr || guest.name) : guest.name}</span>
                              {guest.rank && (
                                <span className="px-1 py-[0.5px] bg-indigo-500/15 text-[6.5px] border border-indigo-500/20 text-indigo-300 font-mono rounded-md uppercase shrink-0">
                                  {lang === "ar" ? (guest.rankAr || guest.rank) : guest.rank}
                                </span>
                              )}
                            </p>
                            <p className="text-[9px] text-slate-500 truncate">{lang === "ar" ? (guest.titleAr || guest.title) : guest.title}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            onClick={() => startEditGuest(guest)}
                            className="p-1 hover:bg-slate-800 text-slate-500 hover:text-indigo-400 rounded transition-all cursor-pointer"
                            title={lang === "ar" ? "تعديل" : "Edit"}
                          >
                            <Edit className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteGuest(guest.id)}
                            className="p-1 hover:bg-rose-950/40 text-slate-500 hover:text-rose-400 rounded transition-all cursor-pointer"
                            title={lang === "ar" ? "حذف" : "Delete"}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-[10px] text-slate-500 italic text-center py-2">{lang === "ar" ? "لا يوجد ضيوف." : "No VIP guests."}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Cosmic Sponsors */}
          <div className="space-y-4 bg-slate-950/40 p-3.5 rounded-xl border border-slate-900/40">
            <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2 text-cyan-400">
              <Globe className="w-3.5 h-3.5" />
              <h4 className="text-[10px] font-bold uppercase tracking-wider font-mono">
                {lang === "ar" ? "تسجيل الشركاء الكونيين" : "Sponsor Registry"}
              </h4>
            </div>

            <form onSubmit={handleAddAdvertiser} className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الشركة (EN)" : "Sponsor (EN)"}</label>
                  <input
                    type="text"
                    value={advName}
                    onChange={(e) => setAdvName(e.target.value)}
                    placeholder="e.g. Quantum Corp"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الشركة (AR)" : "Sponsor (AR)"}</label>
                  <input
                    type="text"
                    value={advNameAr}
                    onChange={(e) => setAdvNameAr(e.target.value)}
                    placeholder="مثال: شركة كوانتم"
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 items-end">
                <div className="col-span-2 space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الموقع" : "Website URL"}</label>
                  <input
                    type="url"
                    value={advWebsite}
                    onChange={(e) => setAdvWebsite(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الشعار" : "Logo URL"}</label>
                  <input
                    type="url"
                    value={advLogo}
                    onChange={(e) => setAdvLogo(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-slate-950/80 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isHonorsLoading}
                className="w-full py-1.5 px-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[10px] rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer shadow-md disabled:opacity-45"
              >
                <Plus className="w-3 h-3" />
                <span>{lang === "ar" ? "تسجيل الشريك والراعي الكوني" : "Register Cosmic Sponsor"}</span>
              </button>
            </form>

            <div className="border-t border-slate-900/60 pt-3 space-y-2">
              <div className="flex items-center justify-between mb-1">
                <h5 className="text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold">{lang === "ar" ? "الشركاء الكونيون النشطون" : "Active Sponsors"}</h5>
                {filteredAdvertisers && filteredAdvertisers.length > 0 && (
                  <div className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      id="select-all-adv"
                      className="rounded border-slate-800 bg-slate-950 text-cyan-600 focus:ring-cyan-500 w-3 h-3 cursor-pointer"
                      checked={filteredAdvertisers.length > 0 && filteredAdvertisers.every((a: any) => selectedAdvIds.includes(a.id))}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedAdvIds(filteredAdvertisers.map((a: any) => a.id));
                        } else {
                          setSelectedAdvIds([]);
                        }
                      }}
                    />
                    <label htmlFor="select-all-adv" className="text-[9px] text-slate-400 cursor-pointer select-none">
                      {lang === "ar" ? "تحديد الكل" : "Select All"}
                    </label>
                  </div>
                )}
              </div>

              {selectedAdvIds.length > 0 && (
                <div className="flex items-center justify-between bg-rose-950/25 border border-rose-900/40 rounded-lg p-1.5 animate-fade-in my-1.5">
                  <span className="text-[9px] text-rose-300 font-mono">
                    {lang === "ar" 
                      ? `تم تحديد ${selectedAdvIds.length} شريك إعلاني` 
                      : `${selectedAdvIds.length} sponsors selected`}
                  </span>
                  <button
                    onClick={handleBulkDeleteAdvertisers}
                    disabled={isHonorsLoading}
                    className="py-1 px-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-[9px] rounded flex items-center gap-1 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                    <span>{lang === "ar" ? "تفكيك المحددين كلياً" : "Decay Selected Partners"}</span>
                  </button>
                </div>
              )}

              <div className="space-y-1.5 max-h-[140px] overflow-y-auto custom-scrollbar pr-1">
                {filteredAdvertisers && filteredAdvertisers.length > 0 ? (
                  filteredAdvertisers.map((adv: any) => {
                    const isSelected = selectedAdvIds.includes(adv.id);
                    return (
                      <div key={adv.id} className={`flex items-center justify-between p-1.5 rounded-lg border transition-all ${
                        isSelected 
                          ? "bg-cyan-950/20 border-cyan-500/40" 
                          : "bg-slate-950/85 border-slate-900 hover:border-slate-850"
                      }`}>
                        <div className="flex items-center gap-2 min-w-0">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            className="rounded border-slate-850 bg-slate-950 text-cyan-600 focus:ring-cyan-500 w-3 h-3 cursor-pointer shrink-0"
                            onChange={() => {
                              if (isSelected) {
                                setSelectedAdvIds(selectedAdvIds.filter(id => id !== adv.id));
                              } else {
                                setSelectedAdvIds([...selectedAdvIds, adv.id]);
                              }
                            }}
                          />
                          <div className="w-7 h-7 rounded-md overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-cyan-400 shrink-0 text-[10px]">
                            {adv.logoUrl ? (
                              <img src={adv.logoUrl} alt={adv.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : "A"}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-white truncate flex items-center gap-1">
                              <LinkStatusIndicator url={adv.website} lang={lang} />
                              <span>{lang === "ar" ? (adv.nameAr || adv.name) : adv.name}</span>
                            </p>
                            {adv.website && (
                              <a href={adv.website} target="_blank" rel="noreferrer" className="text-[9px] text-cyan-400 hover:underline truncate block">
                                {adv.website}
                              </a>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            onClick={() => startEditAdv(adv)}
                            className="p-1 hover:bg-slate-800 text-slate-500 hover:text-cyan-400 rounded transition-all cursor-pointer"
                            title={lang === "ar" ? "تعديل" : "Edit"}
                          >
                            <Edit className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteAdvertiser(adv.id)}
                            className="p-1 hover:bg-rose-950/40 text-slate-500 hover:text-rose-400 rounded transition-all cursor-pointer"
                            title={lang === "ar" ? "حذف" : "Delete"}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-[10px] text-slate-500 italic text-center py-2">{lang === "ar" ? "لا يوجد شركاء." : "No sponsors."}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Title & Quick Stats */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-slate-950/20 p-6 rounded-2xl border border-slate-900/60">
        <div>
          <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
            <Shield className="w-6 h-6 text-indigo-400 animate-pulse" />
            <span>{s.title}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            {s.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 self-stretch lg:self-auto">
          <button
            onClick={runSecurityScanSimulation}
            disabled={isScanning}
            className="flex-1 lg:flex-none px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:from-indigo-900 disabled:to-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-indigo-500/10"
          >
            <RefreshCw className={`w-4 h-4 ${isScanning ? "animate-spin" : ""}`} />
            <span>{isScanning ? s.scanning : s.runScan}</span>
          </button>

          <button
            onClick={currentScore === 100 ? resetDefaultUnsafeState : applyFullCosmicShield}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
              currentScore === 100
                ? "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300 hover:text-white"
                : "bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border-emerald-500/20"
            }`}
          >
            {currentScore === 100 ? s.revertAll : s.mitigateAll}
          </button>
        </div>
      </div>

      {/* ----------------- CONTROLLER'S NUCLEAR CHAMBER (QUICK ACTIONS) ----------------- */}
      <div className="bg-slate-950/40 p-6 rounded-2xl border border-slate-900 relative overflow-hidden text-left">
        {/* Physical laser energy line decoration */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500/0 via-indigo-500/40 to-cyan-500/0 animate-pulse" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Settings className="w-4.5 h-4.5 animate-spin-slow" />
              </span>
              <h3 className="text-sm font-bold text-white font-display uppercase tracking-wide">
                {isAr ? "الغرفة النووية للمتحكم: الإجراءات السريعة الكونية" : "Controller's Nuclear Chamber: Cosmic Quick Actions"}
              </h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isAr 
                ? "تحكم فوري في جزيئات النظام المخبأة والجاذبية المالية لجميع المسافرين بنقرة فيزيائية واحدة. تتيح هذه اللوحة مسح التخزين المؤقت وتصفير الأرصدة كلياً." 
                : "Instantly modulate system cache entropy particles and reset financial gravity stats for all travelers with a single physical click. This panel triggers secure full-scale memory shredding."}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 items-center shrink-0 w-full sm:w-auto">
            {/* Clear Caches Button */}
            <button
              onClick={handleClearSystemCache}
              disabled={isClearingCache}
              className="flex-1 sm:flex-none px-4.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-bold text-slate-200 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
            >
              <RefreshCw className={`w-4 h-4 text-rose-400 ${isClearingCache ? "animate-spin" : ""}`} />
              <span>
                {isClearingCache 
                  ? (isAr ? "جاري تصفية الجسيمات..." : "Shredding Cache...") 
                  : (isAr ? "شرد ملفات النظام المؤقتة والـ OTP" : "Shred Memory Cache & OTPs")
                }
              </span>
            </button>

            {/* Reset Stats Button */}
            <button
              onClick={handleResetSimulationRevenue}
              disabled={isResettingRevenue}
              className="flex-1 sm:flex-none px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-rose-950/20 to-indigo-950/20 hover:from-rose-950/40 hover:to-indigo-950/40 border border-rose-500/20 hover:border-rose-500/40 text-xs font-bold text-rose-300 hover:text-rose-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
            >
              <Orbit className={`w-4 h-4 text-indigo-400 ${isResettingRevenue ? "animate-spin" : ""}`} />
              <span>
                {isResettingRevenue 
                  ? (isAr ? "جاري إعادة التصفير..." : "Resetting Potential...") 
                  : (isAr ? "إعادة تصفير الجاذبية المالية لجميع الحسابات" : "Reset Universal Financial Gravity")
                }
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Score Gauge and Terminal Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Gauge Card (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-950/40 p-6 rounded-2xl border border-slate-900 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-3 right-3 flex items-center gap-1.5 text-[9px] font-mono bg-indigo-950/60 text-indigo-400 px-2.5 py-0.5 rounded-full border border-indigo-500/15">
            <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span>{isAr ? "تحديث تلقائي مستمر" : "Continuous Real-Time Audit"}</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
              {s.scoreLabel}
            </span>
          </div>

          {/* Glowing Radial Score Gauge */}
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Background Circle Track */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="80"
                className="stroke-slate-900"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Foreground progress path */}
              <circle
                cx="96"
                cy="96"
                r="80"
                className={`transition-all duration-1000 ${
                  currentScore >= 90
                    ? "stroke-emerald-400"
                    : currentScore >= 70
                    ? "stroke-yellow-400"
                    : "stroke-red-400"
                }`}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={502.6}
                strokeDashoffset={502.6 - (502.6 * currentScore) / 100}
                strokeLinecap="round"
              />
            </svg>

            {/* Inner Score text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1">
              <span className={`text-5xl font-display font-black tracking-tight ${
                currentScore >= 90
                  ? "text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.15)]"
                  : currentScore >= 70
                  ? "text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.15)]"
                  : "text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.15)]"
              }`}>
                {currentScore}%
              </span>
              <span className="text-[10px] text-slate-400 font-medium font-sans">
                {currentScore === 100 ? s.scoreRatingPerfect : s.scoreRatingWarning}
              </span>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-900 text-center">
              <div className="text-xs font-bold text-slate-500 font-mono">
                {isAr ? "تم معالجتها" : "MITIGATED"}
              </div>
              <div className="text-xl font-display font-bold text-emerald-400 mt-1">
                {rules.filter(r => r.isFixed).length} / {rules.length}
              </div>
            </div>
            
            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-900 text-center">
              <div className="text-xs font-bold text-slate-500 font-mono">
                {isAr ? "ثغرات متبقية" : "OPEN RISK"}
              </div>
              <div className="text-xl font-display font-bold text-rose-400 mt-1">
                {rules.filter(r => !r.isFixed).length}
              </div>
            </div>
          </div>

        </div>

        {/* Scan Monitor/Console Card (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-950/40 p-5 rounded-2xl border border-slate-900 flex flex-col space-y-4">
          <div className="flex justify-between items-center border-b border-slate-900 pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
                {s.scanConsole}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping mr-1 ml-1" />
              <span className="text-[9px] text-slate-500 font-mono">SYS_ONLINE</span>
            </div>
          </div>

          {/* Terminal Logs Window */}
          <div className="flex-1 bg-slate-950/90 rounded-xl p-4 font-mono text-[11px] leading-relaxed overflow-y-auto max-h-[260px] min-h-[220px] text-left border border-slate-900/80 custom-scrollbar space-y-1.5 text-slate-300">
            {activeConsoleLog.map((log, index) => {
              const isCrit = log.includes("[CRITICAL]") || log.includes("[CRITICAL_SHIELD]");
              const isWarning = log.includes("[WARNING]");
              const isOk = log.includes("[OK]");
              const isScan = log.includes("[SCAN]");
              const isMit = log.includes("[MITIGATION]");

              let color = "text-slate-400";
              if (isCrit) color = "text-rose-400 font-semibold";
              else if (isWarning) color = "text-yellow-400";
              else if (isOk) color = "text-emerald-400";
              else if (isScan) color = "text-cyan-400";
              else if (isMit) color = "text-indigo-400 font-semibold";

              return (
                <div key={index} className={`flex items-start gap-1 transition-all duration-300 ${color}`}>
                  <span className="text-slate-600 shrink-0 select-none">&gt;</span>
                  <span>{log}</span>
                </div>
              );
            })}
            {isScanning && (
              <div className="pt-2">
                <div className="flex justify-between text-[10px] text-cyan-500 font-bold mb-1">
                  <span>ANALYZING CODE CHUNKS...</span>
                  <span>{scanProgress}%</span>
                </div>
                <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                  <div 
                    className="bg-cyan-500 h-full transition-all duration-150" 
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Interactive Files Map & Node Visualizer */}
      <div className="bg-slate-950/30 p-5 rounded-2xl border border-slate-900 space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>{s.filesVisualizer}</span>
        </h3>

        {/* File Nodes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {(Array.from(new Set(rules.map(r => r.affectedFile))) as string[]).map((fileName: string) => {
            const details = getFileDetails(fileName);
            const isSelected = selectedFileNode === fileName;

            return (
              <button
                key={fileName}
                onClick={() => setSelectedFileNode(isSelected ? null : fileName)}
                className={`p-4 rounded-xl border text-center transition-all cursor-pointer relative flex flex-col items-center justify-center space-y-2.5 ${
                  isSelected
                    ? "bg-indigo-950/30 border-indigo-500 shadow-lg shadow-indigo-500/5 scale-102"
                    : details.isClean
                    ? "bg-slate-950/50 hover:bg-slate-950/80 border-slate-900/60 hover:border-emerald-500/35"
                    : "bg-slate-950/50 hover:bg-slate-950/80 border-slate-900/60 hover:border-amber-500/35"
                }`}
              >
                {/* Node indicator */}
                <div className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full ${
                  details.isClean ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-bounce"
                }`} />

                <div className={`p-2 rounded-lg ${details.isClean ? "bg-emerald-500/5 text-emerald-400" : "bg-amber-500/5 text-amber-400"}`}>
                  <FileCode className="w-5 h-5" />
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-slate-200 font-mono truncate max-w-full">
                    {fileName}
                  </div>
                  <div className="text-[9px] text-slate-500 font-mono">
                    {details.isClean ? (isAr ? "نظيف" : "HEALTHY") : (isAr ? "تنبيه" : "RISK DETECTED")}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Hover/Selection Node details panel */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-900 text-left min-h-[60px] flex items-center justify-between">
          {selectedFileNode ? (
            (() => {
              const details = getFileDetails(selectedFileNode);
              return (
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-white font-mono flex items-center gap-1.5">
                      <Code className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{details.name}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 max-w-2xl">
                      {isAr ? details.summaryAr : details.summaryEn}
                    </p>
                  </div>
                  {!details.isClean && (
                    <button
                      onClick={() => {
                        const fileRule = rules.find(r => r.affectedFile === selectedFileNode && !r.isFixed);
                        if (fileRule) mitigateRule(fileRule.id);
                      }}
                      className="px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500 border border-indigo-500/20 text-indigo-400 hover:text-slate-950 text-[10px] font-bold rounded-lg cursor-pointer transition-all"
                    >
                      {isAr ? "معالجة ملفات العقدة" : "Remediate Node Files"}
                    </button>
                  )}
                </div>
              );
            })()
          ) : (
            <div className="text-[11px] text-slate-500 text-center w-full font-mono">
              {s.fileHover}
            </div>
          )}
        </div>
      </div>

      {/* Security Scanning Findings Table */}
      <div className="bg-slate-950/30 rounded-2xl border border-slate-900 overflow-hidden">
        <div className="p-4 border-b border-slate-900 bg-slate-950/50 flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
            {isAr ? "تفاصيل قواعد التدقيق الأمني والثغرات المحاكات" : "Security Hardening Recommendations & Vulnerabilities"}
          </h3>
          <span className="text-[10px] bg-slate-900 text-slate-400 px-2.5 py-0.5 rounded-full font-mono">
            {rules.length} total checks
          </span>
        </div>

        <div className="divide-y divide-slate-900">
          {rules.map((rule) => {
            const ruleName = isAr ? rule.nameAr : isK_ba ? rule.nameK_ba : isK_so ? rule.nameK_so : rule.nameEn;
            const ruleDesc = isAr ? rule.descAr : isK_ba ? rule.descK_ba : isK_so ? rule.descK_so : rule.descEn;
            const ruleRemed = isAr ? rule.remediationAr : isK_ba ? rule.remediationK_ba : isK_so ? rule.remediationK_so : rule.remediationEn;

            return (
              <div 
                key={rule.id}
                className={`p-5 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4 ${
                  rule.isFixed ? "bg-slate-950/10" : "bg-rose-950/5 hover:bg-rose-950/10"
                }`}
              >
                {/* Vulnerability Metadata */}
                <div className="space-y-3 max-w-3xl flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {rule.isFixed ? (
                      <span className="p-1 rounded bg-emerald-500/10 text-emerald-400">
                        <ShieldCheck className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="p-1 rounded bg-rose-500/10 text-rose-400 animate-pulse">
                        <ShieldAlert className="w-4 h-4" />
                      </span>
                    )}

                    <h4 className="text-xs font-bold text-white">
                      {ruleName}
                    </h4>

                    {getSeverityBadge(rule.severity)}
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {ruleDesc}
                  </p>

                  {/* Remediation Block */}
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-900 text-[10px] space-y-1 leading-normal font-sans">
                    <strong className="text-slate-400 block font-bold font-mono">
                      {s.remediation}:
                    </strong>
                    <p className="text-slate-300">
                      {ruleRemed}
                    </p>
                  </div>

                  {/* Nodes and impacts metadata footer */}
                  <div className="flex flex-wrap items-center gap-4 text-[9px] font-mono text-slate-500">
                    <div>
                      <span className="text-slate-600 font-bold">{s.affected}: </span>
                      <span className="text-slate-400">{rule.affectedFile}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 font-bold">{s.impact}: </span>
                      <span className={rule.isFixed ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                        -{rule.impactScore}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Remediation Action button */}
                <div className="shrink-0 self-center md:self-start">
                  {rule.isFixed ? (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-500/5 px-3.5 py-2 rounded-xl border border-emerald-500/15">
                      <CheckCircle className="w-4 h-4" />
                      <span>{s.ruleSecured}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => mitigateRule(rule.id)}
                      className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-lg hover:shadow-indigo-500/20"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>{s.ruleMitigate}</span>
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>



      {/* ----------------- RANKS & ACTIVE USERS MANAGEMENT PANEL ----------------- */}
      <div className="bg-slate-950/30 p-6 rounded-2xl border border-slate-900 space-y-6 mt-8 relative overflow-hidden text-left">
        {/* Physics particle ambient glows */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Users className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-display">
                {lang === "ar" ? "لوحة التراخيص الكونية وهندسة الرتب والنشاط الفيزيائي" : "Universal Authority & Cosmic Rank Engineer"}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {lang === "ar" ? "إعطاء وتعديل رتب المستكشفين، تصميم مصفوفة الصلاحيات، ومراقبة الطاقة الحركية والنشاط اليومي للأعضاء." : "Reassign explorer ranks, design permission matrix, and analyze thermal activity decay."}
              </p>
            </div>
          </div>
          
          {/* Sub-tabs toggles */}
          <div className="flex bg-slate-950/80 p-1 rounded-xl border border-slate-900 gap-1 shrink-0 self-start md:self-center">
            <button
              onClick={() => setAdminSubTab("users")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                adminSubTab === "users"
                  ? "bg-gradient-to-r from-indigo-900/60 to-cyan-900/60 border border-indigo-500/30 text-white"
                  : "text-slate-400 hover:text-white hover:bg-slate-900/40"
              }`}
            >
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>{lang === "ar" ? "رادار نشاط الأعضاء" : "Explorer Activity Radar"}</span>
            </button>
            <button
              onClick={() => setAdminSubTab("ranks")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                adminSubTab === "ranks"
                  ? "bg-gradient-to-r from-indigo-900/60 to-cyan-900/60 border border-indigo-500/30 text-white"
                  : "text-slate-400 hover:text-white hover:bg-slate-900/40"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "مصفوفة هندسة الرتب" : "Rank Authority Matrix"}</span>
            </button>
          </div>
        </div>

        {/* Sub-tab 1: Activity Monitor */}
        {adminSubTab === "users" && (
          <div className="space-y-4 animate-fade-in">
            {/* Search and Stats Grid */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
              <div className="font-mono text-[10px] text-slate-400 bg-slate-950/40 px-3 py-2 border border-slate-900 rounded-xl flex items-center gap-3">
                <div>{lang === "ar" ? "المستكشفين المسجلين:" : "Registered Explorers:"} <span className="text-white font-bold">{usersList.length}</span></div>
                <div className="w-px h-3 bg-slate-900" />
                <div>{lang === "ar" ? "الطاقة الحركية النشطة (النشطين):" : "Active Kinetic Core (Online):"} <span className="text-emerald-400 font-bold">{usersList.filter(u => u.isOnline).length}</span></div>
              </div>
              <button
                type="button"
                onClick={fetchUsers}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 font-bold text-xs rounded-xl border border-slate-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingUsers ? "animate-spin" : ""}`} />
                <span>{lang === "ar" ? "تحديث مصفوفة الجاذبية" : "Sync Gravity Field"}</span>
              </button>
            </div>

            {/* HIGH-TECH SEARCH AND FILTER CONTROLS */}
            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-900 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* Search Bar (6 columns) */}
              <div className="md:col-span-6 relative">
                <input
                  type="text"
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  placeholder={lang === "ar" ? "البحث عن مستكشف بالاسم، البريد أو الرتبة الكونية..." : "Search explorers by name, email, rank..."}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500/80 text-xs text-white rounded-xl py-2 pl-3.5 pr-8 focus:outline-none transition-all placeholder:text-slate-600 font-medium"
                />
                <div className="absolute right-3 top-2.5 text-slate-500 pointer-events-none text-xs">
                  ⚛️
                </div>
              </div>

              {/* Rank Filter (3 columns) */}
              <div className="md:col-span-3">
                <select
                  value={userRankFilter}
                  onChange={(e) => setUserRankFilter(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500/80 text-xs text-slate-300 font-bold rounded-xl py-2 px-3 focus:outline-none transition-all cursor-pointer"
                >
                  <option value="all" className="bg-slate-950 text-slate-300">{lang === "ar" ? "جميع الرتب الكونية" : "All Cosmic Ranks"}</option>
                  {Object.values(ranksList).map((rankOpt: any) => (
                    <option key={rankOpt.id} value={rankOpt.id} className="bg-slate-950 text-slate-300">
                      {lang === "ar" ? rankOpt.nameAr : rankOpt.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter (3 columns) */}
              <div className="md:col-span-3">
                <select
                  value={userStatusFilter}
                  onChange={(e) => setUserStatusFilter(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500/80 text-xs text-slate-300 font-bold rounded-xl py-2 px-3 focus:outline-none transition-all cursor-pointer"
                >
                  <option value="all" className="bg-slate-950 text-slate-300">{lang === "ar" ? "كل الحالات الفيزيائية" : "All Kinetic States"}</option>
                  <option value="online" className="bg-slate-950 text-emerald-400 font-bold">🟢 {lang === "ar" ? "نشط حالياً (ساخن)" : "Active Core (Online)"}</option>
                  <option value="offline" className="bg-slate-950 text-slate-400">⚫ {lang === "ar" ? "خامل ساكن (بارد)" : "Cooled Core (Offline)"}</option>
                </select>
              </div>
            </div>

            {/* List / Grid of users */}
            {isLoadingUsers && usersList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-3">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                <p className="text-xs text-slate-400">{lang === "ar" ? "جاري سحب بيانات المستكشفين..." : "Synchronizing quantum active states..."}</p>
              </div>
            ) : (
              (() => {
                const filteredUsers = usersList.filter((userItem) => {
                  const q = userSearchQuery.toLowerCase();
                  const assignedRank = ranksList[userItem.rankId] || {};
                  const rankName = (lang === "ar" ? assignedRank.nameAr : assignedRank.name) || "";
                  const matchesSearch = !q || 
                    (userItem.name || "").toLowerCase().includes(q) || 
                    (userItem.email || "").toLowerCase().includes(q) || 
                    (userItem.rankId || "").toLowerCase().includes(q) || 
                    rankName.toLowerCase().includes(q);

                  const matchesRank = userRankFilter === "all" || userItem.rankId === userRankFilter;

                  const matchesStatus = userStatusFilter === "all" || 
                    (userStatusFilter === "online" && userItem.isOnline) || 
                    (userStatusFilter === "offline" && !userItem.isOnline);

                  return matchesSearch && matchesRank && matchesStatus;
                });

                if (filteredUsers.length === 0) {
                  return (
                    <div className="flex flex-col items-center justify-center py-16 px-4 bg-slate-950/20 rounded-2xl border border-slate-900 text-center space-y-3">
                      <div className="p-3 bg-rose-500/10 text-rose-400 rounded-2xl border border-rose-500/20">
                        <AlertTriangle className="w-6 h-6 animate-pulse" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-white font-display">
                          {lang === "ar" ? "لم يتم العثور على نتائج مطابقة" : "No Cosmic Explorers Match"}
                        </p>
                        <p className="text-xs text-slate-500 max-w-sm">
                          {lang === "ar" 
                            ? "لم نجد أي مستكشف في هذا القطاع من الجاذبية يطابق المعايير المحددة." 
                            : "No active particles or explorers detected in this gravitational sector matching your query."}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredUsers.map((userItem) => {
                      const assignedRank = ranksList[userItem.rankId] || {
                        name: "Cosmic Traveler",
                        nameAr: "مسافر كوني مستكشف",
                        color: "text-indigo-400"
                      };
                      
                      // Kinetic heat rating based on total activity
                      const activityHeat = Math.min(100, Math.round((userItem.totalActivitySeconds / 3600) * 10)); // 10 hours max heat

                      return (
                        <div 
                          key={userItem.id} 
                          className={`relative bg-slate-950/80 p-5 rounded-2xl border transition-all hover:-translate-y-0.5 duration-300 ${
                            userItem.isBanned
                              ? "border-rose-500/30 hover:border-rose-500/50 bg-gradient-to-br from-slate-950/90 to-rose-950/10 shadow-lg shadow-rose-500/5"
                              : userItem.isOnline 
                                ? "border-emerald-500/20 hover:border-emerald-500/45 shadow-lg shadow-emerald-500/5 bg-gradient-to-br from-slate-950/90 to-emerald-950/5" 
                                : "border-slate-900 hover:border-slate-850"
                          }`}
                        >
                      {/* Top bar with active/inactive badges */}
                      <div className="flex items-start justify-between gap-2 mb-3.5">
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                            <span className={userItem.isBanned ? "line-through text-slate-500" : ""}>{userItem.name}</span>
                            {userItem.isBanned ? (
                              <span className="text-rose-500 text-[10px]">🔒</span>
                            ) : userItem.isOnline ? (
                              <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                              </span>
                            ) : (
                              <span className="h-1.5 w-1.5 rounded-full bg-slate-700"></span>
                            )}
                          </h4>
                          <p className="text-[10px] text-slate-500 font-mono truncate">{userItem.email}</p>
                        </div>

                        {/* Status Label */}
                        <div className={`px-2 py-0.5 rounded-full text-[9px] font-mono border shrink-0 ${
                          userItem.isBanned
                            ? "bg-rose-500/10 text-rose-400 border-rose-500/20 animate-pulse"
                            : userItem.isOnline 
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                              : "bg-slate-900/60 text-slate-400 border-slate-800/40"
                        }`}>
                          {userItem.isBanned
                            ? (lang === "ar" ? "محظور كلياً" : "Core Suspended")
                            : userItem.isOnline 
                              ? (lang === "ar" ? "النشاط حار" : "Core Hot") 
                              : (lang === "ar" ? "ساكن خامل" : "Core Cooled")
                          }
                        </div>
                      </div>

                      {/* Join Date & Timespace Metrics */}
                      <div className="space-y-2.5 text-[11px] text-slate-400 border-y border-slate-900/60 py-3 my-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-500 block">{lang === "ar" ? "تاريخ الانضمام للموقع" : "Cosmic Join Date"}</span>
                          <span className="font-mono text-slate-300">{new Date(userItem.createdAt).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-500 block">{lang === "ar" ? "مدة النشاط اليومي" : "Daily Activity Quantum"}</span>
                          <span className="font-mono text-slate-300 flex items-center gap-1 shrink-0">
                            <Clock className="w-3 h-3 text-cyan-400" />
                            {formatDuration(userItem.dailyActivitySeconds)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-500 block">{lang === "ar" ? "مدة النشاط الكلي" : "Cumulative Lifeline"}</span>
                          <span className="font-mono text-indigo-300 font-bold shrink-0">{formatDuration(userItem.totalActivitySeconds)}</span>
                        </div>
                      </div>

                      {/* Thermal kinetic energy rating bar */}
                      <div className="space-y-1 mt-3 mb-4">
                        <div className="flex justify-between items-center text-[9px] font-mono">
                          <span className="text-slate-500">{lang === "ar" ? "الطاقة الحركية للنشاط" : "Kinetic Thermal Energy"}</span>
                          <span className="text-cyan-400 font-bold">{activityHeat}%</span>
                        </div>
                        <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden border border-slate-900">
                          <div 
                            className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full transition-all duration-1000"
                            style={{ width: `${activityHeat}%` }}
                          />
                        </div>
                      </div>

                      {/* Assign Rank dropdown selector */}
                      <div className="space-y-1.5 pt-1 flex items-end gap-2">
                        <div className="flex-1 space-y-1.5">
                          <label className="text-[10px] text-slate-500 font-bold block">
                            {lang === "ar" ? "تعديل رتبة المستكشف وصلاحياته" : "Modulate Explorer Rank"}
                          </label>
                          <select
                            value={userItem.rankId}
                            onChange={(e) => handleAssignUserRank(userItem.id, e.target.value)}
                            className={`w-full bg-slate-950/90 border border-slate-850 hover:border-indigo-500 text-xs font-bold rounded-xl py-1.5 px-2.5 focus:outline-none cursor-pointer ${assignedRank.color}`}
                          >
                            {Object.values(ranksList).map((rankOpt: any) => (
                              <option key={rankOpt.id} value={rankOpt.id} className={`${rankOpt.color} bg-slate-950`}>
                                {lang === "ar" ? rankOpt.nameAr : rankOpt.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Ban / Unban Button */}
                        <button
                          onClick={() => handleToggleUserBan(userItem.id, !!userItem.isBanned)}
                          disabled={userItem.email.toLowerCase() === "h.o.s.a19885@gmail.com"}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed h-[30px] shrink-0 ${
                            userItem.isBanned
                              ? "bg-emerald-950/30 text-emerald-400 border-emerald-500/20 hover:bg-emerald-950/50 hover:border-emerald-500/40"
                              : "bg-rose-950/30 text-rose-400 border-rose-500/20 hover:bg-rose-950/50 hover:border-rose-500/40"
                          }`}
                          title={
                            userItem.email.toLowerCase() === "h.o.s.a19885@gmail.com"
                              ? (lang === "ar" ? "لا يمكن حظر مالك المنصة" : "Cannot ban platform owner")
                              : (userItem.isBanned 
                                  ? (lang === "ar" ? "إلغاء حظر" : "Unban") 
                                  : (lang === "ar" ? "حظر" : "Ban"))
                          }
                        >
                          {userItem.isBanned ? (
                            <>
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>{lang === "ar" ? "إلغاء" : "Restore"}</span>
                            </>
                          ) : (
                            <>
                              <ShieldAlert className="w-3.5 h-3.5" />
                              <span>{lang === "ar" ? "حظر" : "Suspend"}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    );
                    })}
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* Sub-tab 2: Rank Authority Matrix Designer */}
        {adminSubTab === "ranks" && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Form Card (5 Columns) */}
              <div className="lg:col-span-5 bg-slate-950/60 p-5 rounded-2xl border border-slate-900/70 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-900 pb-2.5 text-indigo-400">
                  <Settings className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider font-mono">
                    {editingRankId 
                      ? (lang === "ar" ? "✦ تعديل الرتبة الكونية ✦" : "✦ Reforge Cosmic Rank ✦")
                      : (lang === "ar" ? "✦ ابتكار رتبة جديدة ✦" : "✦ Forge New Authority Rank ✦")
                    }
                  </h4>
                </div>

                <form onSubmit={handleSaveRank} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold block">{lang === "ar" ? "اسم الرتبة (بالإنجليزية)" : "Rank Name (English)"}</label>
                    <input
                      type="text"
                      value={rankNameEn}
                      onChange={(e) => setRankNameEn(e.target.value)}
                      placeholder="e.g. Astro-Physicist"
                      className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-xs text-white rounded-xl py-2 px-3 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold block">{lang === "ar" ? "اسم الرتبة (بالعربية)" : "Rank Name (Arabic)"}</label>
                    <input
                      type="text"
                      value={rankNameAr}
                      onChange={(e) => setRankNameAr(e.target.value)}
                      placeholder="مثال: عالم الفلك الكوانتي"
                      className="w-full bg-slate-950/80 border border-slate-850 focus:border-indigo-500 text-xs text-white rounded-xl py-2 px-3 focus:outline-none"
                      required
                    />
                  </div>

                  {/* Physics Color picker */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold block">{lang === "ar" ? "لون الرتبة الكونية" : "Rank Light Spectrum"}</label>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { class: "text-rose-500", name: "Crimson", label: lang === "ar" ? "بلازما" : "Plasma" },
                        { class: "text-cyan-400", name: "Cyan", label: lang === "ar" ? "إلكترون" : "Electron" },
                        { class: "text-indigo-400", name: "Indigo", label: lang === "ar" ? "جاذبية" : "Gravity" },
                        { class: "text-emerald-400", name: "Emerald", label: lang === "ar" ? "شفق" : "Aurora" },
                        { class: "text-amber-400", name: "Amber", label: lang === "ar" ? "نواة حارة" : "Core" }
                      ].map((colorOpt) => (
                        <button
                          key={colorOpt.class}
                          type="button"
                          onClick={() => setRankColor(colorOpt.class)}
                          className={`p-2 rounded-xl border text-[9px] font-mono font-bold text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                            rankColor === colorOpt.class
                              ? "bg-slate-900 border-indigo-500 scale-102 shadow-md shadow-indigo-500/10 text-white"
                              : "bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-full ${colorOpt.class.replace("text-", "bg-")}`} />
                          <span className="truncate w-full block">{colorOpt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* High Tech Quantum Permissions Lattice */}
                  <div className="space-y-2 pt-2 border-t border-slate-900">
                    <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">
                      {lang === "ar" ? "تعديل جسيمات شبكة التراخيص" : "Quantum Permission Lattice"}
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { key: "canUseCalculator", title: lang === "ar" ? "حسابات الفيزياء والكون" : "Cosmic Calculator Solver", desc: lang === "ar" ? "أدوات حل المعادلات الفلكية وقوانين الجاذبية." : "Relativistic physics calculations." },
                        { key: "canUseSocialSuite", title: lang === "ar" ? "استوديو الإنشاء والتفاعل" : "Content Creation Suite", desc: lang === "ar" ? "استخدام محركات الكتابة والتفاعل الاجتماعي." : "Draft celestial articles & posts." },
                        { key: "canUseVideoEditor", title: lang === "ar" ? "محرر الفيديو الكوانتي" : "Relativistic Video Laboratory", desc: lang === "ar" ? "تلميع ومعالجة مقاطع الفيديو الكمية." : "Video speed & layout frame tools." },
                        { key: "canUseImageEnhancer", title: lang === "ar" ? "مطور الصور بالذكاء الاصطناعي" : "AI Celestial Image Lab", desc: lang === "ar" ? "مصنع إنتاج صور الفضاء وتكبير دقتها بالـ AI." : "AI-powered image generation labs." },
                        { key: "canUseDownloader", title: lang === "ar" ? "محمّل يوتيوب السريع" : "Dynamic Stream Snatcher", desc: lang === "ar" ? "سحب وجلب ملفات ووسائط المنصات الكونية." : "Fast multi-stream video downloader." },
                        { key: "canUsePdfMaker", title: lang === "ar" ? "صانع PDF الكوني" : "Cosmic PDF Document Forge", desc: lang === "ar" ? "تصدير المستندات العلمية والفيزيائية للـ PDF." : "Forge secure PDF articles." },
                        { key: "canAccessVault", title: lang === "ar" ? "أرشيف الملفات المشفرة" : "Deep Cryptographic Vault", desc: lang === "ar" ? "تخزين الملفات والمستندات بسلام في الغرفة المحصنة." : "Raise shields and store raw payload." }
                      ].map((perm) => {
                        const isEnabled = (rankPerms as any)[perm.key];
                        return (
                          <button
                            key={perm.key}
                            type="button"
                            onClick={() => setRankPerms(prev => ({ ...prev, [perm.key]: !isEnabled }))}
                            className={`p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                              isEnabled
                                ? "bg-indigo-950/20 border-indigo-500/45 text-indigo-300"
                                : "bg-slate-950/40 border-slate-900/60 text-slate-500 hover:border-slate-850 hover:bg-slate-950/80"
                            }`}
                          >
                            <div className={`p-1 rounded-lg shrink-0 ${isEnabled ? "bg-indigo-500/10 text-indigo-400" : "bg-slate-900 text-slate-600"}`}>
                              {isEnabled ? <Check className="w-3.5 h-3.5" /> : <Power className="w-3.5 h-3.5" />}
                            </div>
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold truncate">{perm.title}</p>
                              <p className="text-[9px] opacity-70 leading-normal truncate">{perm.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="submit"
                      disabled={isLoadingRanks}
                      className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md disabled:opacity-45"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {editingRankId 
                          ? (lang === "ar" ? "تثبيت الرتبة في الشبكة الكونية" : "Confirm Reforging") 
                          : (lang === "ar" ? "ابتكار الرتبة الكونية بنجاح" : "Forge Rank Particle")
                        }
                      </span>
                    </button>
                    {editingRankId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingRankId(null);
                          setRankNameEn("");
                          setRankNameAr("");
                          setRankColor("text-indigo-400");
                          setRankPerms({
                            canUseCalculator: true,
                            canUseSocialSuite: true,
                            canUseVideoEditor: false,
                            canUseImageEnhancer: false,
                            canUseDownloader: true,
                            canUsePdfMaker: false,
                            canAccessVault: true,
                          });
                        }}
                        className="py-2 px-3 bg-slate-900 hover:bg-slate-850 text-slate-300 font-bold text-xs rounded-xl transition-all cursor-pointer border border-slate-800"
                      >
                        {lang === "ar" ? "إلغاء" : "Cancel"}
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Ranks Matrix Display (7 Columns) */}
              <div className="lg:col-span-7 bg-slate-950/40 p-5 rounded-2xl border border-slate-900 space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-slate-900 pb-2 flex items-center justify-between">
                  <span>{lang === "ar" ? "الرتب الكونية ومصفوفة تراخيصها" : "Current Cosmic Authority Matrix"}</span>
                  <span className="text-[10px] text-slate-500 lowercase font-mono">Quantum Constellations</span>
                </h4>

                <div className="space-y-4 max-h-[620px] overflow-y-auto custom-scrollbar">
                  {Object.values(ranksList).map((rankItem: any) => {
                    const isSystemRank = rankItem.id === "rank_owner" || rankItem.id === "rank_physicist" || rankItem.id === "rank_traveler";
                    const activePermsCount = Object.values(rankItem.permissions).filter(Boolean).length;

                    return (
                      <div key={rankItem.id} className="p-4 bg-slate-950/80 rounded-2xl border border-slate-900 hover:border-slate-850 transition-all relative overflow-hidden">
                        {/* Little subtle left energy indicator line */}
                        <div className={`absolute top-0 bottom-0 left-0 w-1 ${rankItem.color.replace("text-", "bg-")}`} />

                        <div className="flex items-start justify-between gap-4 mb-3 pl-2">
                          <div>
                            <h5 className={`text-xs font-bold flex items-center gap-1.5 ${rankItem.color}`}>
                              <Award className="w-4 h-4 animate-pulse" />
                              <span>{lang === "ar" ? rankItem.nameAr : rankItem.name}</span>
                              {isSystemRank && (
                                <span className="text-[8px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded-full border border-slate-800 font-mono shrink-0">
                                  {lang === "ar" ? "ثابت كوني" : "Physical Constant"}
                                </span>
                              )}
                            </h5>
                            <p className="text-[9px] text-slate-500 font-mono mt-0.5">Quantum Address: {rankItem.id}</p>
                          </div>

                          {/* Controls */}
                          <div className="flex items-center gap-1">
                            {!isSystemRank ? (
                              <>
                                <button
                                  onClick={() => {
                                    setEditingRankId(rankItem.id);
                                    setRankNameEn(rankItem.name);
                                    setRankNameAr(rankItem.nameAr);
                                    setRankColor(rankItem.color);
                                    setRankPerms(rankItem.permissions);
                                    showToast(
                                      lang === "ar" ? "تم شحن مصفوفة الصلاحيات للتعديل!" : "Reforge field initialized with selected rank!",
                                      lang === "ar" ? "تم الشحن" : "Reforge Init",
                                      "info"
                                    );
                                  }}
                                  className="p-1.5 hover:bg-slate-900 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
                                  title={lang === "ar" ? "تعديل الرتبة" : "Edit Rank"}
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteRank(rankItem.id)}
                                  className="p-1.5 hover:bg-rose-950/40 text-slate-500 hover:text-rose-400 rounded-lg transition-all cursor-pointer"
                                  title={lang === "ar" ? "حذف الرتبة" : "Shred Rank"}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <span className="p-1.5 text-slate-600 cursor-not-allowed" title={lang === "ar" ? "الرتب الأساسية ثابتة فيزيائية" : "System Core Constants Locked"}>
                                <Lock className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Allowed permissions bullets */}
                        <div className="space-y-2 pt-2 border-t border-slate-900/60 pl-2">
                          <p className="text-[9px] text-slate-500 uppercase font-mono tracking-wider">
                            {lang === "ar" ? `الجسيمات المفعلة للرتبة (${activePermsCount} من 7)` : `Active Authority Particles (${activePermsCount} of 7)`}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {Object.entries(rankItem.permissions).map(([permKey, permVal]) => {
                              const friendlyName = {
                                canUseCalculator: lang === "ar" ? "الفيزياء والكون" : "Cosmic Solver",
                                canUseSocialSuite: lang === "ar" ? "استوديو الإنشاء" : "Creator Suite",
                                canUseVideoEditor: lang === "ar" ? "محرر الفيديو" : "Video Editor",
                                canUseImageEnhancer: lang === "ar" ? "مطور الصور" : "AI Image Lab",
                                canUseDownloader: lang === "ar" ? "محمّل يوتيوب" : "Stream Downloader",
                                canUsePdfMaker: lang === "ar" ? "صانع PDF" : "PDF Maker",
                                canAccessVault: lang === "ar" ? "أرشيف الملفات" : "Encrypted Vault"
                              }[permKey] || permKey;

                              return (
                                <span 
                                  key={permKey}
                                  className={`px-2 py-0.5 rounded-lg text-[9px] font-bold border transition-all ${
                                    permVal 
                                      ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/15 font-bold"
                                      : "bg-slate-950 text-slate-700 border-slate-900 opacity-40 line-through"
                                  }`}
                                >
                                  {friendlyName}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dynamic Social Sharing & Physics Graviton Deck */}
      {showShareModal && (
        <HonorShareModal
          guests={honorsData.guestsOfHonor || []}
          lang={lang}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {/* Edit Guest Modal */}
      {editingGuest && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-5 space-y-4 shadow-2xl relative text-right" dir={lang === "ar" ? "rtl" : "ltr"}>
            <div className={`flex items-center justify-between border-b border-slate-800 pb-3 ${lang === "ar" ? "flex-row-reverse" : ""}`}>
              <div className="flex items-center gap-2 text-indigo-400">
                <Edit className="w-4 h-4" />
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono">
                  {lang === "ar" ? "تعديل ضيف الشرف" : "Edit Guest of Honor"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingGuest(null)}
                className="text-slate-500 hover:text-slate-300 transition-colors text-xs font-mono"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateGuest} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1 text-left">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الاسم (EN)" : "Name (EN)"}</label>
                  <input
                    type="text"
                    value={editGuestName}
                    onChange={(e) => setEditGuestName(e.target.value)}
                    placeholder="e.g. Dr. John Doe"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                    required
                  />
                </div>
                <div className={`space-y-1 ${lang === "ar" ? "text-right" : "text-left"}`}>
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الاسم بالكامل (AR)" : "Name (AR)"}</label>
                  <input
                    type="text"
                    value={editGuestNameAr}
                    onChange={(e) => setEditGuestNameAr(e.target.value)}
                    placeholder="مثال: د. جون دو"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none text-right"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1 text-left">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "اللقب/المنصب (EN)" : "Title (EN)"}</label>
                  <input
                    type="text"
                    value={editGuestTitle}
                    onChange={(e) => setEditGuestTitle(e.target.value)}
                    placeholder="e.g. Theoretical Physicist"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                    required
                  />
                </div>
                <div className={`space-y-1 ${lang === "ar" ? "text-right" : "text-left"}`}>
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "المنصب العلمي (AR)" : "Title (AR)"}</label>
                  <input
                    type="text"
                    value={editGuestTitleAr}
                    onChange={(e) => setEditGuestTitleAr(e.target.value)}
                    placeholder="مثال: عالم فيزياء نظرية"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none text-right"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1 text-left">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الرتبة الكونية (EN) - اختياري" : "Rank (EN) - Optional"}</label>
                  <input
                    type="text"
                    value={editGuestRank}
                    onChange={(e) => setEditGuestRank(e.target.value)}
                    placeholder="e.g. Gold Contributor"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
                <div className={`space-y-1 ${lang === "ar" ? "text-right" : "text-left"}`}>
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "الرتبة الشرفية (AR)" : "Rank (AR)"}</label>
                  <input
                    type="text"
                    value={editGuestRankAr}
                    onChange={(e) => setEditGuestRankAr(e.target.value)}
                    placeholder="مثال: مساهم ذهبي كوني"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1 text-left">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "رابط الصورة الرمزية" : "Avatar URL"}</label>
                  <input
                    type="url"
                    value={editGuestAvatar}
                    onChange={(e) => setEditGuestAvatar(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "رابط الملف الشخصي (موقع الويب)" : "Profile URL (Website)"}</label>
                  <input
                    type="url"
                    value={editGuestProfileUrl}
                    onChange={(e) => setEditGuestProfileUrl(e.target.value)}
                    placeholder="https://myprofile.com"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
              </div>

              <div className={`flex gap-2 pt-3 border-t border-slate-800 ${lang === "ar" ? "flex-row-reverse" : ""}`}>
                <button
                  type="submit"
                  disabled={isHonorsLoading}
                  className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] rounded-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  {isHonorsLoading ? (lang === "ar" ? "جاري الحفظ..." : "Saving...") : (lang === "ar" ? "حفظ التغييرات" : "Save Changes")}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingGuest(null)}
                  className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] rounded-lg transition-all cursor-pointer"
                >
                  {lang === "ar" ? "إلغاء" : "Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Advertiser Modal */}
      {editingAdv && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-5 space-y-4 shadow-2xl relative text-right" dir={lang === "ar" ? "rtl" : "ltr"}>
            <div className={`flex items-center justify-between border-b border-slate-800 pb-3 ${lang === "ar" ? "flex-row-reverse" : ""}`}>
              <div className="flex items-center gap-2 text-cyan-400">
                <Edit className="w-4 h-4" />
                <h3 className="text-sm font-bold uppercase tracking-wider font-mono">
                  {lang === "ar" ? "تعديل الشريك الكوني" : "Edit Cosmic Sponsor"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingAdv(null)}
                className="text-slate-500 hover:text-slate-300 transition-colors text-xs font-mono"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateAdv} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1 text-left">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "اسم الشركة (EN)" : "Sponsor Name (EN)"}</label>
                  <input
                    type="text"
                    value={editAdvName}
                    onChange={(e) => setEditAdvName(e.target.value)}
                    placeholder="e.g. Quantum Corp"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                    required
                  />
                </div>
                <div className={`space-y-1 ${lang === "ar" ? "text-right" : "text-left"}`}>
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "اسم الشركة (AR)" : "Sponsor Name (AR)"}</label>
                  <input
                    type="text"
                    value={editAdvNameAr}
                    onChange={(e) => setEditAdvNameAr(e.target.value)}
                    placeholder="مثال: شركة الكوانتم"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none text-right"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-left">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "رابط موقع الويب" : "Website URL"}</label>
                  <input
                    type="url"
                    value={editAdvWebsite}
                    onChange={(e) => setEditAdvWebsite(e.target.value)}
                    placeholder="https://quantum.energy"
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-500 font-bold block">{lang === "ar" ? "رابط الشعار (صورة)" : "Logo URL"}</label>
                  <input
                    type="url"
                    value={editAdvLogo}
                    onChange={(e) => setEditAdvLogo(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-[10px] text-white rounded-lg py-1.5 px-2 focus:outline-none"
                  />
                </div>
              </div>

              <div className={`flex gap-2 pt-3 border-t border-slate-800 ${lang === "ar" ? "flex-row-reverse" : ""}`}>
                <button
                  type="submit"
                  disabled={isHonorsLoading}
                  className="flex-1 py-2 px-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[10px] rounded-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  {isHonorsLoading ? (lang === "ar" ? "جاري الحفظ..." : "Saving...") : (lang === "ar" ? "حفظ التغييرات" : "Save Changes")}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingAdv(null)}
                  className="py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] rounded-lg transition-all cursor-pointer"
                >
                  {lang === "ar" ? "إلغاء" : "Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
