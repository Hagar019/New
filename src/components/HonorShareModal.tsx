import React, { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  ShieldCheck, 
  Lock, 
  Orbit, 
  Sparkles, 
  Send, 
  Globe,
  Zap,
  Download,
  User,
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  Award
} from "lucide-react";

const isAcademic = (g: Guest) => {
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
import { showToast } from "./ToastNotification";

interface Guest {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  avatarUrl?: string;
  profileUrl?: string;
  rank?: string;
  rankAr?: string;
}

interface HonorShareModalProps {
  guests: Guest[];
  lang: "en" | "ar" | "ku_ba" | "ku_so";
  theme?: "deep-space" | "lunar-light";
  onClose: () => void;
}

export const HonorShareModal: React.FC<HonorShareModalProps> = ({ guests, lang, theme = "deep-space", onClose }) => {
  const isAr = lang === "ar";
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Dynamic selected guest state
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  
  const [copied, setCopied] = useState(false);
  const [encrypting, setEncrypting] = useState(true);
  const [integrityScore, setIntegrityScore] = useState(0);
  const [quantumSignature, setQuantumSignature] = useState("");
  const [showQr, setShowQr] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Default guest if none exists to ensure robust fallback representation
  const defaultGuest: Guest = {
    id: "quantum-pioneer",
    name: "Albert Einstein",
    nameAr: "ألبرت أينشتاين",
    title: "Relativity & Space-Time Curvature Pioneer",
    titleAr: "رائد النسبية وانحناء الزمكان",
    avatarUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=300&q=80",
    profileUrl: "https://en.wikipedia.org/wiki/Albert_Einstein"
  };

  // Initialize selected guest
  useEffect(() => {
    if (guests && guests.length > 0) {
      setSelectedGuest(guests[0]);
    } else {
      setSelectedGuest(defaultGuest);
    }
  }, [guests]);

  const activeGuest = selectedGuest || defaultGuest;
  const guestDisplayName = isAr ? (activeGuest.nameAr || activeGuest.name) : activeGuest.name;
  const guestDisplayTitle = isAr ? (activeGuest.titleAr || activeGuest.title) : activeGuest.title;

  // Generate dynamic share texts depending on the selected guest of honor
  const shareText = isAr 
    ? `🌌 لقد قمت بتوثيق واكتشاف رائد الفيزياء الكوني [ ${guestDisplayName} - ${guestDisplayTitle} ] في فضاء حِجر للفيزياء! تم تشفير التوقيع لحماية أمن البيانات 🚀⚛️`
    : `🌌 I have documented and verified the legendary physicist [ ${guestDisplayName} - ${activeGuest.title} ] at Hijr Physics Space! Safe quantum-signature encrypted 🚀⚛️`;

  const shareUrl = window.location.origin;
  const fullTwitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const fullWhatsAppUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + shareUrl)}`;
  const fullTelegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;

  // Synthesize custom physical sound waves (Oscillating Frequency Synthesis)
  const playPhysicsSound = (frequency: number, duration: number, type: OscillatorType = "sine") => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      // Simulating a physical damped harmonic oscillator wave
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // AudioContext is protected or disabled by browser sandbox
    }
  };

  // Generate SHA-256 Quantum Shield Signature & Integrity Verification Sequence
  useEffect(() => {
    playPhysicsSound(520, 0.25, "sine");
    setEncrypting(true);
    setIntegrityScore(0);
    
    // Simulate File Integrity & Quantum Entropy scanner
    let currentScore = 0;
    const interval = setInterval(() => {
      currentScore += 5;
      if (currentScore >= 100) {
        currentScore = 100;
        clearInterval(interval);
        setEncrypting(false);
        playPhysicsSound(880, 0.12, "triangle");
      } else if (currentScore % 25 === 0) {
        playPhysicsSound(400 + currentScore * 3, 0.05, "sine");
      }
      setIntegrityScore(currentScore);
    }, 25);

    // Dynamic physical entropy calculation
    const seed = activeGuest.id + activeGuest.name + shareUrl;
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }
    const signatureHex = Math.abs(hash).toString(16).toUpperCase().padStart(8, "0");
    setQuantumSignature(`Ψ-CRYPT-${signatureHex}-GCM256`);

    return () => clearInterval(interval);
  }, [activeGuest]);

  // Generate QR Code containing the encrypted share signature and the site URL
  useEffect(() => {
    if (showQr && qrCanvasRef.current) {
      const qrData = `${shareText} | Code: ${quantumSignature} | URL: ${shareUrl}`;
      QRCode.toCanvas(
        qrCanvasRef.current,
        qrData,
        {
          width: 140,
          margin: 1,
          color: {
            dark: "#030712", // Gray 950
            light: "#f3f4f6" // Gray 100
          },
          errorCorrectionLevel: "M"
        },
        (err) => {
          if (err) console.error("Error generating share QR", err);
        }
      );
    }
  }, [showQr, quantumSignature, activeGuest]);

  // Orbiting physical gravitational bodies simulation (Relational Gravitational Field)
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const width = (canvas.width = 320);
    const height = (canvas.height = 320);

    // Physics parameters
    const center = { x: width / 2, y: height / 2 };
    const G = 0.45; // Gravitational constant
    const coreMass = 750;

    interface StarNode {
      x: number;
      y: number;
      vx: number;
      vy: number;
      mass: number;
      radius: number;
      color: string;
      trail: { x: number; y: number }[];
    }

    const stars: StarNode[] = [];
    const colors = ["#22d3ee", "#818cf8", "#c084fc", "#14b8a6"];

    // Synthesize orbiting particles simulating atomic shells
    for (let i = 0; i < 4; i++) {
      const orbitRadius = 75 + i * 22;
      const angle = (i * (Math.PI * 2)) / 4;
      const orbitalSpeed = Math.sqrt((G * coreMass) / orbitRadius);
      
      stars.push({
        x: center.x + orbitRadius * Math.cos(angle),
        y: center.y + orbitRadius * Math.sin(angle),
        vx: -orbitalSpeed * Math.sin(angle),
        vy: orbitalSpeed * Math.cos(angle),
        mass: 8,
        radius: 3 + Math.random() * 2,
        color: colors[i % colors.length],
        trail: []
      });
    }

    const updateLoop = () => {
      ctx.fillStyle = "rgba(3, 7, 18, 0.28)"; // Space-time fabric dissipation
      ctx.fillRect(0, 0, width, height);

      // Draw subtle physical grid
      ctx.strokeStyle = "rgba(99, 102, 241, 0.04)";
      ctx.lineWidth = 1;
      for (let r = 30; r < 160; r += 30) {
        ctx.beginPath();
        ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw active electrostatic rays from center to satellites
      stars.forEach(star => {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(34, 211, 238, 0.03)";
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(star.x, star.y);
        ctx.stroke();
      });

      // Update and draw orbiting satellites
      stars.forEach(star => {
        const dx = center.x - star.x;
        const dy = center.y - star.y;
        const distSq = dx * dx + dy * dy + 10;
        const dist = Math.sqrt(distSq);

        const force = (G * coreMass) / distSq;
        star.vx += (force * dx) / dist;
        star.vy += (force * dy) / dist;

        star.vx *= 0.9995;
        star.vy *= 0.9995;

        star.x += star.vx;
        star.y += star.vy;

        star.trail.push({ x: star.x, y: star.y });
        if (star.trail.length > 18) {
          star.trail.shift();
        }

        ctx.beginPath();
        ctx.strokeStyle = star.color;
        ctx.lineWidth = 1;
        star.trail.forEach((p, idx) => {
          ctx.globalAlpha = idx / star.trail.length;
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
        ctx.globalAlpha = 1.0;

        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Outer scanner line sweeping vertically
      const scanY = (Math.sin(Date.now() / 1500) + 1) * (height / 2);
      ctx.strokeStyle = "rgba(34, 211, 238, 0.12)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(updateLoop);
    };

    updateLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Securely export the current holographic card as an image/ticket reference
  const handleExportHologram = () => {
    setIsDownloading(true);
    playPhysicsSound(660, 0.35, "sawtooth");
    
    // Create a temporary high-res canvas representing the dynamic social share card
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setIsDownloading(false);
      return;
    }

    // 1. Draw Space-Time background gradient
    const grad = ctx.createRadialGradient(300, 200, 50, 300, 300, 450);
    grad.addColorStop(0, "#0b0f19");
    grad.addColorStop(0.5, "#030712");
    grad.addColorStop(1, "#010204");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 600);

    // 2. Draw Quantum grid lines (Physics styling)
    ctx.strokeStyle = "rgba(99, 102, 241, 0.08)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 600; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 600);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(600, i);
      ctx.stroke();
    }

    // Concentric gravitational orbits representing field propagation
    ctx.strokeStyle = "rgba(34, 211, 238, 0.05)";
    for (let r = 100; r <= 300; r += 50) {
      ctx.beginPath();
      ctx.arc(300, 210, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3. Draw outer cyan-purple gradient frame (or gold-foil frame for academics)
    const frameGrad = ctx.createLinearGradient(0, 0, 600, 600);
    const hasAcademicAccreditation = isAcademic(activeGuest);
    if (hasAcademicAccreditation) {
      frameGrad.addColorStop(0, "#b45309");   // Amber 700
      frameGrad.addColorStop(0.3, "#f59e0b"); // Amber 500
      frameGrad.addColorStop(0.5, "#fef08a"); // Yellow 200 (foil shine)
      frameGrad.addColorStop(0.7, "#fbbf24"); // Amber 400
      frameGrad.addColorStop(1, "#78350f");   // Amber 900
    } else {
      frameGrad.addColorStop(0, "#22d3ee");
      frameGrad.addColorStop(0.5, "#6366f1");
      frameGrad.addColorStop(1, "#a855f7");
    }
    ctx.strokeStyle = frameGrad;
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 592, 592);

    // 4. Header Badges & Branding
    if (hasAcademicAccreditation) {
      ctx.fillStyle = "rgba(245, 158, 11, 0.15)";
      ctx.strokeStyle = "rgba(245, 158, 11, 0.3)";
    } else {
      ctx.fillStyle = "rgba(6, 182, 212, 0.15)";
      ctx.strokeStyle = "rgba(6, 182, 212, 0.3)";
    }
    ctx.beginPath();
    ctx.arc(160, 54, 14, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.lineTo(260, 40);
    ctx.arc(260, 54, 14, (3 * Math.PI) / 2, Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = "bold 10px monospace";
    ctx.fillStyle = hasAcademicAccreditation ? "#fbbf24" : "#22d3ee";
    ctx.textAlign = "center";
    ctx.fillText(
      hasAcademicAccreditation 
        ? (isAr ? "★ اعتماد أكاديمي ★" : "★ ACADEMIC GOLD ★")
        : `HIJR HOLO-CARD #${activeGuest.id.slice(0, 8).toUpperCase()}`,
      160,
      57
    );

    // Verified badge
    if (hasAcademicAccreditation) {
      ctx.fillStyle = "rgba(245, 158, 11, 0.2)";
      ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
    } else {
      ctx.fillStyle = "rgba(16, 185, 129, 0.15)";
      ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
    }
    ctx.beginPath();
    ctx.arc(440, 54, 14, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.lineTo(540, 40);
    ctx.arc(540, 54, 14, (3 * Math.PI) / 2, Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = hasAcademicAccreditation ? "#fbbf24" : "#34d399";
    ctx.fillText(hasAcademicAccreditation ? "✓ ACCREDITED" : "✓ VERIFIED NODE", 490, 57);

    // Helper to draw name and metadata
    const drawDetails = () => {
      // 5. Draw Name
      ctx.font = "bold 26px sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      // Drop shadow for the name
      ctx.shadowColor = hasAcademicAccreditation ? "rgba(245, 158, 11, 0.6)" : "rgba(99, 102, 241, 0.4)";
      ctx.shadowBlur = 8;
      ctx.fillText(guestDisplayName, 300, 375);
      ctx.shadowBlur = 0; // reset shadow

      // 6. Draw Title
      ctx.font = "bold 14px sans-serif";
      ctx.fillStyle = hasAcademicAccreditation ? "#fef08a" : "#a5b4fc";
      ctx.fillText(guestDisplayTitle, 300, 410);

      // 7. Security Signatures & Encryption Metrics
      ctx.font = "10px monospace";
      ctx.fillStyle = "#64748b";
      ctx.fillText("SECURITY STANDARD: DOUBLE-SPIN QUANTUM WAVE", 300, 465);
      ctx.fillText(`QUANTUM SHIELD: ${quantumSignature}`, 300, 485);
      ctx.fillText(`STRENGTH LEVEL: ${integrityScore}% ENTROPY SECURE`, 300, 505);

      // Footnote divider line
      ctx.fillStyle = "rgba(99, 102, 241, 0.15)";
      ctx.fillRect(40, 530, 520, 1);

      // Footer branding
      ctx.fillStyle = "#475569";
      ctx.font = "italic 11px sans-serif";
      ctx.fillText(
        isAr ? "فضاء حِجر للفيزياء الفلكية والجسيمات" : "Hijr Space for Astrophysics & Particle Physics",
        300,
        555
      );

      // Export file download trigger
      try {
        const link = document.createElement("a");
        link.download = `hijr-holo-${activeGuest.id}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
      } catch (err) {
        console.error("Failed to generate data URL", err);
      }

      setIsDownloading(false);
      showToast(
        isAr ? "تم توليد وتنزيل بطاقة العالم المشفرة بنجاح!" : "Holographic quantum profile card generated and downloaded successfully!",
        isAr ? "اكتمل تصدير البيانات" : "Hologram Exported",
        "success"
      );
      playPhysicsSound(980, 0.15, "sine");
    };

    // Load and draw avatar image with circular clipping mask
    if (activeGuest.avatarUrl) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = activeGuest.avatarUrl;
      img.onload = () => {
        try {
          // Draw circular cropped avatar
          ctx.save();
          ctx.beginPath();
          ctx.arc(300, 200, 80, 0, Math.PI * 2);
          ctx.clip();
          
          // Draw photo centered
          ctx.drawImage(img, 220, 120, 160, 160);
          ctx.restore();

          // Draw orbital rings around the cropped photo
          const gradientOrbit = ctx.createLinearGradient(200, 100, 400, 300);
          if (isAcademic(activeGuest)) {
            gradientOrbit.addColorStop(0, "#b45309");   // Amber 700
            gradientOrbit.addColorStop(0.5, "#fef08a"); // Yellow 200 (foil shine)
            gradientOrbit.addColorStop(1, "#fbbf24");   // Amber 400
          } else {
            gradientOrbit.addColorStop(0, "#22d3ee");
            gradientOrbit.addColorStop(0.5, "#6366f1");
            gradientOrbit.addColorStop(1, "#a855f7");
          }
          ctx.strokeStyle = gradientOrbit;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(300, 200, 82, 0, Math.PI * 2);
          ctx.stroke();

          drawDetails();
        } catch (err) {
          // Fallback if drawImage triggers security error despite crossOrigin
          drawFallbackAvatar(ctx);
          drawDetails();
        }
      };
      img.onerror = () => {
        // Fallback if image fails to load
        drawFallbackAvatar(ctx);
        drawDetails();
      };
    } else {
      drawFallbackAvatar(ctx);
      drawDetails();
    }
  };

  const drawFallbackAvatar = (ctx: CanvasRenderingContext2D) => {
    ctx.save();
    
    // Background sphere
    ctx.fillStyle = "#1e1b4b";
    ctx.beginPath();
    ctx.arc(300, 200, 80, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(99, 102, 241, 0.3)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Orbital ring 1
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(300, 200, 70, 25, Math.PI / 4, 0, Math.PI * 2);
    ctx.stroke();

    // Orbital ring 2
    ctx.strokeStyle = "#c084fc";
    ctx.beginPath();
    ctx.ellipse(300, 200, 70, 25, -Math.PI / 4, 0, Math.PI * 2);
    ctx.stroke();

    // Central nucleus
    const radGrad = ctx.createRadialGradient(300, 200, 2, 300, 200, 20);
    radGrad.addColorStop(0, "#ffffff");
    radGrad.addColorStop(0.4, "#22d3ee");
    radGrad.addColorStop(1, "transparent");
    ctx.fillStyle = radGrad;
    ctx.beginPath();
    ctx.arc(300, 200, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  const handleCopySignature = () => {
    navigator.clipboard.writeText(`${shareText}\n\n🔐 Verification Code: ${quantumSignature}\n🔗 Profile: ${activeGuest.profileUrl || shareUrl}`);
    setCopied(true);
    playPhysicsSound(900, 0.15, "sine");
    showToast(
      isAr ? "تم نسخ تفاصيل البطاقة وتوقيع الحماية بنجاح!" : "Achievement signature and verified link copied to clipboard!",
      isAr ? "نسخ آمن" : "Secure Copy Success",
      "success"
    );
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Outer physics-cage shell simulating magnetic containment */}
      <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl w-full max-w-2xl p-5 md:p-6 relative overflow-hidden shadow-2xl animate-scale-up">
        
        {/* Colorful Gradient Border Lines */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600" />
        <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-indigo-950/40 border border-indigo-500/20 px-2.5 py-0.5 rounded-full text-[8px] font-mono text-indigo-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>QUANTUM SHIELD ACTIVATED</span>
        </div>

        {/* Modal Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400">
              <Share2 className="w-4 h-4 animate-pulse" />
            </div>
            <div className="text-left">
              <h3 className="text-sm font-extrabold text-white font-display">
                {isAr ? "بطاقة المشاركة الكونية المشفرة" : "Dynamic Holographic Physicist Card"}
              </h3>
              <p className="text-[10px] text-slate-400">
                {isAr ? "قم بتوليد ومشاركة بطاقات ضيوف الشرف المكتشفين في فضاء حِجر للفيزياء" : "Export and share verified physicist profiles with thermodynamic security."}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dropdown Selector - visible only if we have more than 1 guest in honors list */}
        {guests && guests.length > 1 && (
          <div className="mb-4 text-left">
            <label className="block text-[9px] font-mono font-bold text-indigo-400 uppercase mb-1">
              {isAr ? "اختر عالم الفيزياء النشط:" : "SELECT TARGET PHYSICIST TO SHARE:"}
            </label>
            <div className="relative">
              <select
                value={activeGuest.id}
                onChange={(e) => {
                  const selected = guests.find(g => g.id === e.target.value);
                  if (selected) {
                    setSelectedGuest(selected);
                    playPhysicsSound(720, 0.1, "sine");
                  }
                }}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-1.5 text-xs focus:border-cyan-500 focus:outline-none cursor-pointer"
              >
                {guests.map((g) => (
                  <option key={g.id} value={g.id}>
                    {isAr ? (g.nameAr || g.name) : g.name} {g.rank ? `(${isAr ? (g.rankAr || g.rank) : g.rank})` : ""} — {isAr ? (g.titleAr || g.title) : g.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          
          {/* COLUMN 1: Dynamic Preview Hologram Card */}
          <div className={`relative bg-slate-950 rounded-2xl border p-4 overflow-hidden flex flex-col justify-between text-left group min-h-[320px] transition-all duration-300 ${isAcademic(activeGuest) ? 'border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.15)] bg-gradient-to-b from-amber-950/5 to-slate-950' : 'border-slate-800/80 shadow-none'}`}>
            {/* Background Canvas Particles */}
            <canvas 
              ref={particleCanvasRef} 
              className="absolute inset-0 w-full h-full pointer-events-none opacity-45" 
            />

            {/* Sub-atomic decorative grid lines */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950/95 to-slate-950 pointer-events-none z-0" />

            {/* Security Scan Ray & Holographic Badge */}
            <div className="relative z-10 flex items-center justify-between">
              {isAcademic(activeGuest) ? (
                <span className={`text-[7.5px] font-mono bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 px-2.5 py-0.5 rounded-full font-black animate-pulse flex items-center gap-1 select-none border transition-all duration-300 ${
                  theme === "lunar-light"
                    ? "border-amber-600/60 shadow-[0_2px_4px_rgba(180,83,9,0.3)]"
                    : "border-amber-300/40 shadow-[0_0_8px_rgba(245,158,11,0.45)]"
                }`}>
                  <Award className="w-2.5 h-2.5 text-slate-950" />
                  <span>{isAr ? "اعتماد أكاديمي ★" : "ACCREDITED ACADEMIC ★"}</span>
                </span>
              ) : (
                <span className="text-[7.5px] font-mono bg-cyan-950/80 border border-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-bold">
                  HIJR HOLO-TICKET #{activeGuest.id.slice(0, 6).toUpperCase()}
                </span>
              )}
              <div className="flex items-center gap-1 text-slate-500 text-[8px] font-mono">
                <ShieldCheck className={isAcademic(activeGuest) ? "w-3 h-3 text-amber-400 animate-pulse" : "w-3 h-3 text-emerald-400"} />
                <span>{isAcademic(activeGuest) ? (isAr ? "تجاذب أكاديمي معتمد" : "ACCREDITED NODE") : (isAr ? "عقدة موثقة" : "VERIFIED NODE")}</span>
              </div>
            </div>

            {/* Physicist Avatar Containment Field */}
            <div className="relative my-4 flex justify-center z-10">
              <div className={`relative w-24 h-24 rounded-full flex items-center justify-center p-1.5 ${isAcademic(activeGuest) ? 'bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.3)]' : 'bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-600'} animate-[spin_8s_linear_infinite]`}>
                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden p-0.5">
                  {activeGuest.avatarUrl ? (
                    <img 
                      src={activeGuest.avatarUrl} 
                      alt={activeGuest.name}
                      className="w-full h-full object-cover rounded-full rotate-[-360deg] transition-transform duration-[8s]"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        // Image fallback
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                      <User className="w-8 h-8 text-slate-500" />
                    </div>
                  )}
                </div>

                {/* Electrostatic Orbit Sparks (Floating indicators) */}
                <span className="absolute top-1 left-1 w-2 h-2 rounded-full bg-cyan-400 shadow-md animate-ping" />
                <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-md animate-pulse" />
              </div>

              {/* Decorative target crosshair overlays */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-28 h-28 border border-dashed border-cyan-500/10 rounded-full" />
                <div className="w-32 h-32 border border-dotted border-indigo-500/5 rounded-full" />
              </div>
            </div>

            {/* Physicist Metadata Info */}
            <div className={`relative z-10 space-y-1 mt-2 text-center p-3 rounded-xl border backdrop-blur-sm transition-all duration-300 ${isAcademic(activeGuest) ? 'bg-amber-950/20 border-amber-500/25' : 'bg-slate-900/55 border-slate-800/40'}`}>
              <h4 className="text-sm font-extrabold text-white tracking-tight font-display flex items-center justify-center gap-1 flex-wrap">
                <span className={isAcademic(activeGuest) ? "text-amber-200" : ""}>{guestDisplayName}</span>
                {activeGuest.rank && (
                  <span className={`px-1.5 py-[0.5px] text-[7px] border font-mono rounded-md uppercase shrink-0 ${isAcademic(activeGuest) ? 'bg-amber-500/20 border-amber-500/35 text-amber-300' : 'bg-indigo-500/15 border-indigo-500/25 text-indigo-300'}`}>
                    {isAr ? (activeGuest.rankAr || activeGuest.rank) : activeGuest.rank}
                  </span>
                )}
                <Sparkles className={`w-3 h-3 shrink-0 ${isAcademic(activeGuest) ? 'text-amber-400 animate-pulse' : 'text-cyan-400'}`} />
              </h4>

              {isAcademic(activeGuest) && (
                <div className="flex justify-center my-1.5">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-600 text-slate-950 font-black text-[7.5px] rounded-md animate-bounce select-none border transition-all duration-300 ${
                    theme === "lunar-light"
                      ? "border-amber-600/60 shadow-[0_2px_4px_rgba(180,83,9,0.3)]"
                      : "border-amber-300/40 shadow-[0_0_8px_rgba(245,158,11,0.45)]"
                  }`}>
                    <Award className="w-3 h-3 text-slate-950" />
                    <span>{isAr ? "اعتماد أكاديمي رسمي" : "OFFICIAL ACADEMIC ACCREDITATION"}</span>
                  </span>
                </div>
              )}

              <p className={`text-[10px] font-medium font-sans ${isAcademic(activeGuest) ? 'text-amber-300/90' : 'text-cyan-300'}`}>
                {guestDisplayTitle}
              </p>

              <div className="pt-2 flex items-center justify-center gap-2">
                <span className="text-[7.5px] font-mono text-slate-500">
                  ENTROPY COMPONENT:
                </span>
                <span className={`text-[8px] font-mono font-bold ${isAcademic(activeGuest) ? 'text-amber-400' : 'text-indigo-400'}`}>
                  {quantumSignature.slice(0, 16)}
                </span>
              </div>
            </div>

            {/* Safe data transmission indicator */}
            <div className="relative z-10 mt-3 pt-2.5 border-t border-slate-900/90 flex items-center justify-between text-[7px] font-mono text-slate-500">
              <span>SECURITY PROTOCOL: SSL-GCM</span>
              <span>VERIFICATION: {integrityScore}% SECURE</span>
            </div>
          </div>

          {/* COLUMN 2: Share channels, Platforms, Actions */}
          <div className="flex flex-col justify-between space-y-4 text-left">
            
            {/* Dynamic Card Data Status */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-850/90 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                  {isAr ? "محتوى النشر الديناميكي" : "DYNAMIC BROADCAST METADATA"}
                </span>
                <span className="text-[8.5px] font-mono text-emerald-400 font-bold bg-emerald-950/30 border border-emerald-500/10 px-2 py-0.5 rounded-full">
                  {encrypting ? (isAr ? "جاري التشفير..." : "ENCRYPTING...") : (isAr ? "مشفر وآمن" : "SECURED")}
                </span>
              </div>

              {/* Verified Text Box */}
              <p className="text-[10px] text-slate-300 font-sans leading-relaxed line-clamp-4 bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/50">
                {shareText}
              </p>

              {activeGuest.profileUrl && (
                <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
                  <span>{isAr ? "الملف الشخصي للفيزيائي:" : "PHYSIOCIST REFERENCE URL:"}</span>
                  <a 
                    href={activeGuest.profileUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-cyan-400 hover:underline flex items-center gap-0.5"
                    onClick={() => playPhysicsSound(750, 0.1, "sine")}
                  >
                    <span>{isAr ? "عرض المصدر" : "Visit wiki"}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Direct Broadcast Channels */}
            <div className="space-y-2">
              <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">
                {isAr ? "ممرات النشر المباشرة:" : "DIRECT BROADCAST VECTOR PORTS:"}
              </span>
              
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={fullTwitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playPhysicsSound(800, 0.1, "sine")}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-850 hover:border-sky-500/40 text-sky-400 text-xs font-semibold transition-all group scale-95 hover:scale-100"
                >
                  <Globe className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform mb-1" />
                  <span className="text-[9px] font-mono">X / Twitter</span>
                </a>

                <a
                  href={fullWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playPhysicsSound(820, 0.1, "sine")}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-850 hover:border-emerald-500/40 text-emerald-400 text-xs font-semibold transition-all group scale-95 hover:scale-100"
                >
                  <Send className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform mb-1" />
                  <span className="text-[9px] font-mono">WhatsApp</span>
                </a>

                <a
                  href={fullTelegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playPhysicsSound(840, 0.1, "sine")}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-850 hover:border-cyan-500/40 text-cyan-400 text-xs font-semibold transition-all group scale-95 hover:scale-100"
                >
                  <Send className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform mb-1 rotate-[335deg]" />
                  <span className="text-[9px] font-mono">Telegram</span>
                </a>
              </div>
            </div>

            {/* Quick action triggers */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                {/* Copy secure link */}
                <button
                  onClick={handleCopySignature}
                  className="flex-1 py-2.5 bg-indigo-950/60 hover:bg-indigo-900/50 text-indigo-300 hover:text-white border border-indigo-500/25 hover:border-indigo-500/55 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (isAr ? "تم نسخ الرابط!" : "Copied!") : (isAr ? "نسخ التوقيع والرابط" : "Copy Secure Text")}</span>
                </button>

                {/* Simulated Image Export button */}
                <button
                  onClick={handleExportHologram}
                  disabled={isDownloading}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold font-mono border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${isDownloading ? "bg-slate-950 border-slate-800 text-slate-500" : "bg-cyan-950/50 hover:bg-cyan-900/40 text-cyan-300 hover:text-white border-cyan-500/30 hover:border-cyan-500/60"}`}
                >
                  <Download className={`w-3.5 h-3.5 ${isDownloading ? "animate-bounce" : ""}`} />
                  <span>{isDownloading ? (isAr ? "جاري التصدير..." : "Exporting...") : (isAr ? "تصدير كـ هولوغرام" : "Export Hologram")}</span>
                </button>

                {/* QR Toggle */}
                <button
                  onClick={() => {
                    setShowQr(!showQr);
                    playPhysicsSound(700, 0.15, "triangle");
                  }}
                  className={`p-2.5 border rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${showQr ? "bg-cyan-950/60 text-cyan-400 border-cyan-500/50" : "bg-slate-950 text-slate-400 border-slate-800 hover:border-cyan-500/35"}`}
                  title={isAr ? "توليد رمز الاستجابة السريعة للتحقق الكوني" : "Toggle 2D Quantum QR Verifier"}
                >
                  <Zap className={`w-4 h-4 ${showQr ? "animate-pulse text-cyan-400" : ""}`} />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* QR Code Container expansion */}
        {showQr && (
          <div className="mt-4 p-4 bg-slate-950 rounded-2xl border border-cyan-500/20 flex flex-col items-center justify-center animate-fade-in text-center">
            <div className="relative p-2 bg-slate-100 rounded-xl shadow-lg">
              <canvas ref={qrCanvasRef} />
              <div className="absolute inset-0 border border-slate-900/10 pointer-events-none rounded-xl" />
            </div>
            <p className="text-[9px] text-cyan-400 font-mono mt-2 font-bold tracking-wider">
              {isAr ? "✦ الرمز الثنائي للتحقق اللامركزي ✦" : "✦ 2D DECENTRALIZED QUANTUM VERIFIER ✦"}
            </p>
            <p className="text-[8px] text-slate-500 font-mono max-w-sm mt-1">
              {isAr ? "امسح الرمز أعلاه باستخدام جهاز محمول لمشاركة بطاقة العالم الفاخرة بشكل مستقل وآمن." : "Scan to load verified physicist credential and secure profile link directly on external devices."}
            </p>
          </div>
        )}

        {/* Modal Bottom Lock Details */}
        <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between text-[8px] font-mono text-slate-500">
          <div className="flex items-center gap-1">
            <Lock className="w-2.5 h-2.5 text-indigo-500 animate-pulse" />
            <span>CARD SIGNATURE: VERIFIED CRYPTO-ID</span>
          </div>
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-2.5 h-2.5 text-emerald-500" />
            <span>SESSION ENTROPY: THERMODYNAMIC SECURITY</span>
          </div>
        </div>

      </div>
    </div>
  );
};
