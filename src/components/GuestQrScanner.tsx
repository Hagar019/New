import React, { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { 
  X, 
  QrCode, 
  ExternalLink, 
  ShieldCheck, 
  KeyRound, 
  Activity, 
  Orbit, 
  Cpu, 
  Globe, 
  Copy, 
  Check, 
  Zap,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Printer
} from "lucide-react";
import { jsPDF } from "jspdf";
import { logWalletTransaction } from "../types";
import { showToast } from "./ToastNotification";

interface Guest {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  avatarUrl?: string;
  profileUrl?: string;
}

interface GuestQrScannerProps {
  guest: Guest | null;
  lang: "en" | "ar" | "ku_ba" | "ku_so";
  onClose: () => void;
}

export const GuestQrScanner: React.FC<GuestQrScannerProps> = ({ guest, lang, onClose }) => {
  const isAr = lang === "ar";
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const [copied, setCopied] = useState(false);
  const [qrLoaded, setQrLoaded] = useState(false);
  const [encryptionProgress, setEncryptionProgress] = useState(0);
  const [quantumSignature, setQuantumSignature] = useState("");
  const [animateIn, setAnimateIn] = useState(false);
  
  // Dynamic scale & sizing options for maximum QR code clarity
  const [qrSize, setQrSize] = useState<number>(180);
  const [isEnlarged, setIsEnlarged] = useState<boolean>(false);

  // Trigger physics-based elastic entrance animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateIn(true);
    }, 40);
    return () => clearTimeout(timer);
  }, []);

  // Determine destination URL
  const destinationUrl = guest?.profileUrl?.trim() 
    ? guest.profileUrl 
    : `https://scholar.google.com/scholar?q=${encodeURIComponent(guest?.name || "physics")}`;

  // Synthesize custom retro high-tech scan sound using Web Audio API
  const playBeep = (freq: number, duration: number, type: OscillatorType = "sine") => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // AudioContext not allowed or not supported yet
    }
  };

  // Generate unique high-security quantum key signature for data protection
  useEffect(() => {
    if (!guest) return;
    
    // Simulate encryption loading sequence
    setEncryptionProgress(0);
    const interval = setInterval(() => {
      setEncryptionProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          playBeep(880, 0.15, "triangle");
          return 100;
        }
        if (prev % 20 === 0) {
          playBeep(440 + prev * 3, 0.05, "sine");
        }
        return prev + 5;
      });
    }, 45);

    // Generate cryptographic hash representation mimicking physics encryption (AES-Quantum equivalent)
    const seed = guest.id + destinationUrl;
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }
    const signatureHex = Math.abs(hash).toString(16).toUpperCase().padStart(8, "0");
    setQuantumSignature(`Ψ-SEC-${signatureHex}-${guest.id.substring(6).toUpperCase()}`);

    return () => clearInterval(interval);
  }, [guest, destinationUrl]);

  // Generate QR Code onto Canvas - dependency includes qrSize to re-render beautifully when resized
  useEffect(() => {
    if (!guest || !canvasRef.current) return;

    // Use qrcode library to render onto canvas
    QRCode.toCanvas(
      canvasRef.current,
      destinationUrl,
      {
        width: qrSize,
        margin: 2,
        color: {
          dark: "#0f172a", // Slate 900
          light: "#e2e8f0" // Slate 200
        },
        errorCorrectionLevel: "H"
      },
      (error) => {
        if (error) {
          console.error("QR Generation error", error);
        } else {
          setQrLoaded(true);
        }
      }
    );
  }, [guest, destinationUrl, encryptionProgress, qrSize]);

  // Swirling Particle Flux animation around the QR frame
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 300);
    let height = (canvas.height = 300);

    interface FluxParticle {
      x: number;
      y: number;
      angle: number;
      radius: number;
      speed: number;
      size: number;
      color: string;
      alpha: number;
    }

    const particles: FluxParticle[] = [];
    const colors = ["#818cf8", "#22d3ee", "#c084fc", "#6366f1"];

    // Initialize 30 orbital flux particles
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: width / 2,
        y: height / 2,
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * 80 + 90,
        speed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        size: Math.random() * 1.8 + 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.7 + 0.3
      });
    }

    const renderLoop = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw dynamic gravitational center ring
      ctx.strokeStyle = "rgba(99, 102, 241, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 110, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(34, 211, 238, 0.04)";
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 130, 0, Math.PI * 2);
      ctx.stroke();

      // Update & draw each particle mimicking electrostatic orbit
      particles.forEach(p => {
        p.angle += p.speed;
        
        // Add subtle radial pulse (like breathing space)
        const currentRadius = p.radius + Math.sin(Date.now() / 1000 + p.angle) * 3;
        p.x = width / 2 + Math.cos(p.angle) * currentRadius;
        p.y = height / 2 + Math.sin(p.angle) * currentRadius;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw safe-laser scan lines over the center area (where QR is located)
      const laserY = (height / 2 - 90) + ((Math.sin(Date.now() / 400) + 1) / 2) * 180;
      ctx.save();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#22d3ee";
      ctx.beginPath();
      ctx.moveTo(width / 2 - 90, laserY);
      ctx.lineTo(width / 2 + 90, laserY);
      ctx.stroke();
      ctx.restore();

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(destinationUrl);
    setCopied(true);
    playBeep(1200, 0.1, "sine");
    showToast(
      isAr ? "تم نسخ الرابط الفلكي للذاكرة بنجاح!" : "Astrophysics link copied to quantum clipboard!",
      isAr ? "نسخ الرابط" : "Link Copied",
      "success"
    );
    setTimeout(() => setCopied(false), 2000);
  };

  if (!guest) return null;

  const handleToggleSize = () => {
    setIsEnlarged(!isEnlarged);
    const targetSize = !isEnlarged ? 300 : 180;
    setQrSize(targetSize);
    playBeep(600, 0.1, "sine");
    showToast(
      isAr 
        ? `تم ضبط حجم الرمز بالكامل إلى ${targetSize} بكسل` 
        : `QR dimensions set to perfect fit of ${targetSize}px`,
      isAr ? "تغيير مقياس الرمز" : "Display Scaled",
      "success"
    );
  };

  const handleSliderSize = (val: number) => {
    setQrSize(val);
    if (val > 240) {
      setIsEnlarged(true);
    } else {
      setIsEnlarged(false);
    }
  };

  const handlePrintProfile = async () => {
    if (!guest) return;
    
    if (!canvasRef.current) {
      const msg = isAr ? "يرجى الانتظار حتى اكتمال فك التشفير الكمي" : "Please wait for quantum decryption to complete";
      showToast(msg, isAr ? "الرمز غير جاهز" : "QR Not Ready", "info");
      return;
    }

    try {
      const qrDataUrl = canvasRef.current.toDataURL("image/png");

      const badgeCanvas = document.createElement("canvas");
      badgeCanvas.width = 800;
      badgeCanvas.height = 1200;
      const ctx = badgeCanvas.getContext("2d");
      if (!ctx) throw new Error("Could not get canvas context");

      // Set font fallbacks
      const arabicFont = 'Cairo, "Segoe UI", Tahoma, sans-serif';
      const englishFont = 'Space Grotesk, "Inter", sans-serif';
      const monoFont = '"JetBrains Mono", Courier, monospace';

      // 1. Draw Cosmic Midnight Gradient Background
      const grad = ctx.createLinearGradient(0, 0, 0, 1200);
      grad.addColorStop(0, "#020617"); // Dark Slate
      grad.addColorStop(0.4, "#0b0f19"); // Cosmic Void Blue
      grad.addColorStop(1, "#1e1b4b"); // Deep Indigo Space
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 800, 1200);

      // 2. High-Tech Grid Coordinates
      ctx.strokeStyle = "rgba(99, 102, 241, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 50; x < 800; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 1200);
        ctx.stroke();
      }
      for (let y = 50; y < 1200; y += 100) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(800, y);
        ctx.stroke();
      }

      // 3. Cybernetic Neon Borders and corner brackets
      ctx.strokeStyle = "rgba(34, 211, 238, 0.25)";
      ctx.lineWidth = 3;
      ctx.strokeRect(30, 30, 740, 1140);

      const drawCorner = (cx: number, cy: number, xDir: number, yDir: number) => {
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy + yDir * 35);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + xDir * 35, cy);
        ctx.stroke();
      };
      drawCorner(30, 30, 1, 1);
      drawCorner(770, 30, -1, 1);
      drawCorner(30, 1170, 1, -1);
      drawCorner(770, 1170, -1, -1);

      // 4. Header Badge Details (Orbit Logo)
      ctx.save();
      ctx.strokeStyle = "rgba(129, 140, 248, 0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(400, 120, 30, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(400, 120, 50, 15, Math.PI / 6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(400, 120, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 5. Header Texts
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillStyle = "#ffffff";
      ctx.font = `bold 24px ${englishFont}`;
      ctx.fillText("HIJR PHYSICS SPACE", 400, 185);

      ctx.fillStyle = "#818cf8";
      ctx.font = `bold 32px ${arabicFont}`;
      ctx.fillText("فضاء حِجر للفيزياء", 400, 235);

      ctx.strokeStyle = "rgba(99, 102, 241, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(200, 275);
      ctx.lineTo(600, 275);
      ctx.stroke();

      // Official Badge translation
      let badgeLabel = "GUEST OF HONOR BADGE";
      if (lang === "ar") badgeLabel = "بطاقة ضيف الشرف الرسمية";
      else if (lang === "ku_ba" || lang === "ku_so") badgeLabel = "باجا مێهڤانێ شەرەفێ";

      ctx.fillStyle = "#22d3ee";
      ctx.font = `bold 18px ${englishFont}`;
      ctx.fillText(badgeLabel, 400, 300);

      // 6. Constellation profile placeholder
      ctx.save();
      ctx.strokeStyle = "rgba(34, 211, 238, 0.12)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(400, 440, 70, 0, Math.PI * 2);
      ctx.stroke();

      const radGrad = ctx.createRadialGradient(400, 440, 5, 400, 440, 70);
      radGrad.addColorStop(0, "rgba(99, 102, 241, 0.15)");
      radGrad.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(400, 440, 70, 0, Math.PI * 2);
      ctx.fill();

      // Constellation pattern inside circle
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(375, 415); ctx.lineTo(425, 415);
      ctx.lineTo(435, 465); ctx.lineTo(365, 465);
      ctx.closePath();
      ctx.stroke();

      const drawPoint = (px: number, py: number) => {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
      };
      drawPoint(375, 415);
      drawPoint(425, 415);
      drawPoint(435, 465);
      drawPoint(365, 465);
      drawPoint(400, 390);
      drawPoint(400, 490);
      ctx.restore();

      // 7. Guest Info
      const displayName = lang === "ar" ? (guest.nameAr || guest.name) : guest.name;
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold 42px ${arabicFont}`;
      ctx.fillText(displayName, 400, 565);

      // Secondary original English name if active language is Arabic
      if (lang === "ar" && guest.name && guest.name !== guest.nameAr) {
        ctx.fillStyle = "rgba(248, 250, 252, 0.6)";
        ctx.font = `italic 22px ${englishFont}`;
        ctx.fillText(guest.name, 400, 610);
      }

      const displayTitle = lang === "ar" ? (guest.titleAr || guest.title) : guest.title;
      ctx.fillStyle = "#22d3ee";
      ctx.font = `bold 24px ${arabicFont}`;
      ctx.fillText(displayTitle, 400, 655);

      if (lang === "ar" && guest.title && guest.title !== guest.titleAr) {
        ctx.fillStyle = "rgba(34, 211, 238, 0.5)";
        ctx.font = `italic 16px ${englishFont}`;
        ctx.fillText(guest.title, 400, 690);
      }

      // 8. QR Code box
      const qrBoxSize = 250;
      const qrX = 400 - qrBoxSize / 2;
      const qrY = 735;

      // Glow backdrop
      ctx.shadowColor = "#6366f1";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#f1f5f9";
      ctx.beginPath();
      ctx.roundRect(qrX - 12, qrY - 12, qrBoxSize + 24, qrBoxSize + 24, 16);
      ctx.fill();

      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;

      // Draw QR image
      const qrImg = new Image();
      await new Promise<void>((resolve, reject) => {
        qrImg.onload = () => {
          ctx.drawImage(qrImg, qrX, qrY, qrBoxSize, qrBoxSize);
          resolve();
        };
        qrImg.onerror = reject;
        qrImg.src = qrDataUrl;
      });

      // QR label
      let qrLabel = "SCAN QR FOR IDENTITY LINK";
      if (lang === "ar") qrLabel = "امسح للتأكد من المرجعية العلمية للضيف";
      else if (lang === "ku_ba" || lang === "ku_so") qrLabel = "سکان بکە بۆ دیتنا زانیاریان";

      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.font = `bold 13px ${englishFont}`;
      ctx.fillText(qrLabel, 400, 1045);

      // 9. Signature and footer
      ctx.fillStyle = "#818cf8";
      ctx.font = `bold 16px ${monoFont}`;
      ctx.fillText(quantumSignature || "Ψ-SEC-SECURED", 400, 1090);

      let footerLabel = "Verified by Hijr Space Physics Platform";
      if (lang === "ar") footerLabel = "منصة فضاء حِجر المعتمدة لتبسيط العلوم";
      else if (lang === "ku_ba" || lang === "ku_so") footerLabel = "تۆڕا گەردوونی یا فضاء حجر";

      ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
      ctx.font = `12px ${arabicFont}`;
      ctx.fillText(footerLabel, 400, 1125);

      // Save PDF via jsPDF with custom card proportions [100, 150]
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [100, 150]
      });

      const badgeDataUrl = badgeCanvas.toDataURL("image/jpeg", 0.96);
      pdf.addImage(badgeDataUrl, "JPEG", 0, 0, 100, 150, undefined, "FAST");

      const fileTitle = (guest.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
      pdf.save(`hijr_badge_${fileTitle}.pdf`);

      // Log wallet transaction for simulated creator bonus
      logWalletTransaction(
        "earn",
        15.00,
        `Printed Guest Badge: ${guest.name}`,
        `طباعة باج ضيف الشرف: ${displayName}`
      );
      
      // Dispatch custom update event
      window.dispatchEvent(new Event("hagar_stats_updated"));

      const successMsg = isAr 
        ? "تم توليد وتحميل ملف PDF للبطاقة الكونية بنجاح! كسبت 15.00$ محاكاة!" 
        : "Cosmic PDF badge generated and downloaded successfully! Earned simulated $15.00!";
      showToast(successMsg, isAr ? "اكتملت الطباعة" : "Badge Printed", "success");
    } catch (e) {
      console.error("Error printing profile:", e);
      const errMsg = isAr ? "حدث خطأ أثناء طباعة وتصدير بطاقة الـ PDF" : "An error occurred while compiling PDF badge";
      showToast(errMsg, "Error", "info");
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-start sm:items-center justify-center p-4 md:p-8 overflow-y-auto animate-fade-in" 
      id="guest-qr-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className={`bg-slate-900 border border-slate-800 rounded-3xl p-5 md:p-6 w-full my-auto relative overflow-hidden shadow-2xl transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
          isEnlarged ? "max-w-xl" : "max-w-md"
        } ${
          animateIn ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
      >
        {/* Dynamic gravity well backdrop details */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-950/40 p-1.5 rounded-full border border-slate-800 hover:scale-115 transition-all cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-950/30 text-indigo-400 rounded-full border border-indigo-900/40 text-[10px] font-mono font-bold uppercase tracking-wider">
            <Orbit className="w-3.5 h-3.5 animate-spin-slow" />
            <span>{isAr ? "مصفوفة الاتصال الفلكي" : "COSMIC LINKING MATRIX"}</span>
          </div>
          <h4 className="text-sm font-display font-extrabold text-white mt-2">
            {isAr ? (guest.nameAr || guest.name) : guest.name}
          </h4>
          <p className="text-[10px] text-cyan-400 font-mono">
            {isAr ? (guest.titleAr || guest.title) : guest.title}
          </p>
        </div>

        {/* Size Tuning Controls Dashboard - "ميزة تكبير حجم رمز QR" */}
        <div className="bg-slate-950/80 border border-slate-850 p-2.5 rounded-2xl mb-4 space-y-2 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleSize}
              className="p-1.5 rounded-lg bg-indigo-950/40 border border-indigo-500/30 text-indigo-300 hover:text-white hover:bg-indigo-900/50 transition-all cursor-pointer"
              title={isAr ? "تكبير / تصغير تلقائي" : "Full Scaling Toggle"}
            >
              {isEnlarged ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <div className="text-[10px] font-mono">
              <span className="text-slate-400 block">{isAr ? "دقة وتكبير الـ QR" : "QR Adaptive Scale"}</span>
              <span className="text-cyan-400 font-bold">{qrSize}px × {qrSize}px</span>
            </div>
          </div>
          
          <div className="w-full md:w-48 flex items-center gap-2">
            <ZoomOut className="w-3.5 h-3.5 text-slate-500" />
            <input
              type="range"
              min="140"
              max="350"
              value={qrSize}
              onChange={(e) => handleSliderSize(parseInt(e.target.value, 10))}
              className="w-full h-1.5 rounded-full accent-cyan-400 bg-slate-900 cursor-pointer appearance-none border border-slate-800"
            />
            <ZoomIn className="w-3.5 h-3.5 text-cyan-400" />
          </div>
        </div>

        {/* Animated Scanning Area */}
        <div 
          className="relative flex justify-center items-center w-full transition-all duration-300"
          style={{ height: `${Math.max(160, qrSize + 40)}px` }}
        >
          {/* Swirling particle magnetic field */}
          <canvas
            ref={particleCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            style={{ width: "300px", height: "300px" }}
          />

          {/* QR Core Container */}
          <div 
            className="relative bg-slate-950 p-2.5 rounded-2xl border-2 border-indigo-500/40 shadow-inner z-10 transition-all duration-300"
            style={{ width: `${qrSize + 22}px`, height: `${qrSize + 22}px` }}
          >
            {/* Corner Bracket Accents to mimic scanner */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-400 rounded-tl-md" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyan-400 rounded-tr-md" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-cyan-400 rounded-bl-md" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyan-400 rounded-br-md" />

            {/* Simulated Encryption Shield Overlay prior to complete decryption */}
            {encryptionProgress < 100 ? (
              <div 
                className="bg-slate-950/90 flex flex-col items-center justify-center space-y-2 text-center text-slate-400 font-mono transition-all duration-300"
                style={{ width: `${qrSize}px`, height: `${qrSize}px` }}
              >
                <ShieldCheck className="w-8 h-8 text-cyan-400 animate-pulse" />
                <span className="text-[10px] uppercase tracking-wider">{isAr ? "فك تشفير المدار..." : "Decrypting Orbit..."}</span>
                <div className="w-24 h-1 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-cyan-400 transition-all duration-75"
                    style={{ width: `${encryptionProgress}%` }}
                  />
                </div>
                <span className="text-[8px] text-slate-500">{encryptionProgress}% SECURED</span>
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                style={{ width: `${qrSize}px`, height: `${qrSize}px` }}
                className="block rounded-lg animate-fade-in"
              />
            )}
          </div>
        </div>

        {/* Security & Cryptographic Details */}
        <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-3 space-y-2 mt-2">
          {/* Quantum Key */}
          <div className="flex justify-between items-center text-[9px] font-mono">
            <span className="text-slate-500 flex items-center gap-1">
              <KeyRound className="w-3 h-3 text-cyan-400" />
              {isAr ? "التوقيع الكمي المشفر:" : "QUANTUM SIGNATURE:"}
            </span>
            <span className="text-indigo-400 font-bold">{quantumSignature || "Ψ-SEC-PENDING"}</span>
          </div>

          {/* Decoded Destination String */}
          <div className="text-[10px] font-mono text-slate-400 break-all leading-tight">
            <span className="text-slate-600 block text-[8px] uppercase">{isAr ? "مدخل الرابط المفكك:" : "DECRYPTED INGRESS URL:"}</span>
            <span className="text-cyan-300/90 select-all">{destinationUrl}</span>
          </div>

          {/* Secure SSL Shield indicator */}
          <div className="flex items-center gap-1.5 pt-1 text-[8px] font-mono text-emerald-400/80 border-t border-slate-900">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>{isAr ? "حماية الملفات وتشفير الرابط مفعلة (SSL/Quantum 256)" : "Secure Link Shield & Profile Integrity Active (256-bit)"}</span>
          </div>
        </div>

        {/* Interactive Action Footer buttons */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          {/* Copy Profile URL */}
          <button
            onClick={handleCopyLink}
            className="py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
            title={isAr ? "نسخ رابط الحساب الشخصي لضيف الشرف" : "Copy Guest of Honor Profile URL"}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isAr ? "تم النسخ" : "COPIED"}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isAr ? "نسخ رابط الحساب" : "COPY PROFILE URL"}</span>
              </>
            )}
          </button>

          {/* Follow Link directly */}
          <a
            href={destinationUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => playBeep(1000, 0.15, "triangle")}
            className="py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 text-slate-950 font-mono font-black text-[10px] uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-950" />
            <span>{isAr ? "زيارة الموقع" : "LAUNCH LINK"}</span>
          </a>
        </div>

        {/* Print Cosmic Card Button */}
        <button
          onClick={handlePrintProfile}
          className="w-full mt-2.5 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all hover:scale-[1.01] cursor-pointer flex items-center justify-center gap-1.5 border border-indigo-500/30"
          title={isAr ? "طباعة بطاقة ضيف الشرف وتحميلها كملف PDF" : "Print Guest of Honor PDF Badge Card"}
        >
          <Printer className="w-3.5 h-3.5 text-cyan-300" />
          <span>
            {lang === "ar" 
              ? "طباعة بطاقة ضيف الشرف" 
              : lang === "ku_ba"
              ? "چاپکرنا ناسناما مێهڤانی"
              : lang === "ku_so"
              ? "چاپکردنی کارتی مێوان"
              : "PRINT GUEST BADGE"}
          </span>
        </button>
      </div>
    </div>
  );
};
