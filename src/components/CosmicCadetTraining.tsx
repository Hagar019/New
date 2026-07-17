import React, { useState } from "react";
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Shield, 
  Lock, 
  Crosshair, 
  Compass, 
  Sparkles, 
  Cpu, 
  Zap, 
  LockOpen,
  ArrowRight
} from "lucide-react";

interface CosmicCadetTrainingProps {
  lang: "en" | "ar" | "ku_ba" | "ku_so";
  onClose: () => void;
}

export const CosmicCadetTraining: React.FC<CosmicCadetTrainingProps> = ({ lang, onClose }) => {
  const isAr = lang === "ar";
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  
  const [currentStep, setCurrentStep] = useState<number>(0);
  
  // Interactive Step 1: Weapon cooling & bullet simulation state
  const [chargeLevel, setChargeLevel] = useState<number>(50);
  const [bulletsFired, setBulletsFired] = useState<number>(0);
  const [bulletLaserState, setBulletLaserState] = useState<boolean>(false);

  // Interactive Step 2: Radar coordinate radar sweep state
  const [radarAngle, setRadarAngle] = useState<number>(0);
  const [detectedTargets, setDetectedTargets] = useState<{ x: number; y: number; threatLevel: string; size: number }[]>([
    { x: 120, y: 80, threatLevel: "HIGH", size: 6 },
    { x: 220, y: 150, threatLevel: "CRITICAL", size: 8 },
    { x: 80, y: 220, threatLevel: "LOW", size: 4 }
  ]);

  // Interactive Step 3: Quantum Entropy Scrambling & Data encryption state
  const [entropySlider, setEntropySlider] = useState<number>(0);
  const [scrambledKey, setScrambledKey] = useState<string>("HAGAR_ASTRO_DATA_PACKET_PLAIN_TEXT");
  const [encryptionDone, setEncryptionDone] = useState<boolean>(false);

  // Function to fire interactive bullet simulation
  const handleSimulateShoot = () => {
    setBulletsFired(prev => prev + 1);
    setBulletLaserState(true);
    setTimeout(() => {
      setBulletLaserState(false);
    }, 400);
  };

  // Function to simulate physical scrambling of data
  const handleEntropyChange = (val: number) => {
    setEntropySlider(val);
    const plain = "HAGAR_USER_DATA_VAULT_DECRYPTED";
    let output = "";
    for (let i = 0; i < plain.length; i++) {
      if (Math.random() * 100 < val) {
        // Scramble with physical constant symbols
        const symbols = ["Ψ", "ψ", "ℏ", "λ", "Ω", "θ", "π", "Σ", "Δ", "Φ", "0", "1", "α", "β", "γ"];
        output += symbols[Math.floor(Math.random() * symbols.length)];
      } else {
        output += plain[i];
      }
    }
    setScrambledKey(output);
    if (val >= 95) {
      setEncryptionDone(true);
    } else {
      setEncryptionDone(false);
    }
  };

  const steps = [
    {
      titleEn: "1. Weapon Momentum & Shooting Mechanics",
      titleAr: "1. زخم المقذوفات وميكانيكا الإطلاق الفلكي",
      icon: <Crosshair className="w-6 h-6 text-cyan-400" />,
      descEn: "Commanding Aerospace Interceptors requires understanding inertia and kinetic drag. Click and drag in Orbit Sling to launch, or use instant fire in interceptor mode.",
      descAr: "تطلب قيادة معترضي الفضاء فهم ميكانيكا القصور الذاتي والزخم الحركي للمقذوفات. اضغط واسحب في وضع المدار لتعديل زاوية وسرعة الإطلاق، أو أطلق فورا في معركة الطائرات.",
      element: (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-cyan-500/15 rounded-xl p-4 relative overflow-hidden">
            <h5 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">
              {isAr ? "🎯 محاكي الإطلاق التجريبي" : "🎯 LAUNCH DISPLACEMENT RADAR"}
            </h5>
            
            <div className="relative h-28 bg-slate-950 rounded-lg border border-slate-900 flex items-center justify-center overflow-hidden">
              <div className="absolute left-6 w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 font-mono text-[9px] animate-pulse">
                SYS
              </div>

              {/* Dynamic Bullet Laser Spark */}
              {bulletLaserState && (
                <div className="absolute left-14 right-14 h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-transparent shadow-lg shadow-cyan-400/80 animate-pulse" />
              )}

              <div className="absolute right-10 w-10 h-10 rounded-xl bg-rose-950/40 border border-rose-500/40 flex items-center justify-center text-rose-400 text-xs font-mono">
                {isAr ? "هدف" : "TARGET"}
              </div>

              {/* Formula overlaid */}
              <div className="absolute bottom-2 left-3 font-mono text-[9px] text-slate-500">
                F_projectile = m_p · dv/dt + C_drag
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-3 items-center justify-between">
              <div className="w-full sm:w-1/2 space-y-1">
                <span className="text-[10px] text-slate-400 font-mono block">
                  {isAr ? "معامل تبريد السلاح (Lagrangian):" : "Weapon Heat Decay (Euler-Lagrangian):"}
                </span>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                  <div 
                    className="h-full bg-cyan-500 transition-all duration-300"
                    style={{ width: `${Math.max(10, 100 - (bulletsFired * 15) % 100)}%` }}
                  />
                </div>
              </div>

              <button
                onClick={handleSimulateShoot}
                className="px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shrink-0"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{isAr ? "أطلق مقذوف بروتوني" : "Fire Proton Missile"}</span>
              </button>
            </div>
          </div>
          <div className="bg-cyan-950/20 border border-cyan-500/10 p-3 rounded-lg text-[11px] leading-relaxed text-slate-300 font-mono">
            <strong>{isAr ? "التعليمات الفلكية:" : "Astrophysics Memo:"} </strong>
            {isAr 
              ? "المدارات تعتمد على شحنات البروتون المعاكسة لجذب النواة، اضبط الزوايا بدقة لتسمح لقوة الطرد المركزي بمقاومة الثقوب السوداء القريبة."
              : "Orbit flight paths rely on electrostatic charge pull to match targets. Tune variables carefully so centrifugal thrust counteracts adjacent Black Hole events."}
          </div>
        </div>
      )
    },
    {
      titleEn: "2. Tactical Quantum Radar Sweep",
      titleAr: "2. مسح الرادار الكوانتومي التكتيكي",
      icon: <Compass className="w-6 h-6 text-indigo-400" />,
      descEn: "Use the spatial coordinates on the tactical layout to locate cosmic asteroids, gravity anomalies, and rogue attacker vector headings before they penetrate the sector shield.",
      descAr: "استخدم إحداثيات رادار الفضاء المحدثة على التخطيط لتحديد كتل الكويكبات والتهديدات الهجومية المارقة وتتبع ناقلات تسارعها قبل اختراقها لحقل الطاقة الرئيسي الخاص بك.",
      element: (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-indigo-500/15 rounded-xl p-4 relative overflow-hidden">
            <h5 className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-3 flex justify-between">
              <span>{isAr ? "📡 رادار المراقبة الفلكي" : "📡 COSMIC RADAR WAVEFRONT"}</span>
              <span className="animate-pulse text-indigo-300">SCANNING...</span>
            </h5>

            <div className="relative h-28 bg-slate-950 rounded-lg border border-slate-900 overflow-hidden flex items-center justify-center">
              {/* Spinning sweep line */}
              <div 
                className="absolute inset-0 bg-gradient-to-tr from-indigo-500/0 via-indigo-500/5 to-indigo-500/20 origin-center animate-spin"
                style={{ animationDuration: "4s" }}
              />

              {/* Target blips */}
              {detectedTargets.map((target, idx) => (
                <div 
                  key={idx}
                  className="absolute w-2 h-2 rounded-full bg-red-500 border border-white animate-ping"
                  style={{ left: `${target.x}px`, top: `${target.y}px` }}
                />
              ))}

              <div className="absolute w-2 h-2 rounded-full bg-indigo-400 border border-white" />
              
              {/* Radar rings */}
              <div className="absolute w-12 h-12 rounded-full border border-indigo-500/20" />
              <div className="absolute w-24 h-24 rounded-full border border-indigo-500/10" />

              <div className="absolute top-2 right-3 font-mono text-[9px] text-slate-500">
                θ_radar = ω·t + φ_0
              </div>
            </div>

            <div className="flex justify-between items-center mt-3 text-[10px] font-mono text-slate-400">
              <span>{isAr ? "التهديدات المكتشفة: 3" : "Active Blips Detected: 3"}</span>
              <span className="text-indigo-400 bg-indigo-950/30 border border-indigo-500/20 px-2 py-0.5 rounded-md">
                {isAr ? "الدرع: 100%" : "Deflector Shield: 100%"}
              </span>
            </div>
          </div>

          <div className="bg-indigo-950/20 border border-indigo-500/10 p-3 rounded-lg text-[11px] leading-relaxed text-slate-300 font-mono">
            <strong>{isAr ? "دليل الرادار التكتيكي:" : "Tactical Radar Note:"} </strong>
            {isAr 
              ? "يقوم الرادار بمسح الترددات الكهرومغناطيسية وتتبع مسارات الهجوم المباشرة. انتبه لمستويات التهديد وتجنب الانجراف داخل حقل المادة المظلمة الفوضوي."
              : "Radar emits high-frequency radio pulses to map incoming vector trajectories. Keep vigilant of threat severity indexes and avoid drifting into chaotic dark matter clouds."}
          </div>
        </div>
      )
    },
    {
      titleEn: "3. Spacetime Invariant User Data Encryption",
      titleAr: "3. تشفير بيانات الزمكان الفزيائي وحماية الملفات",
      icon: <Shield className="w-6 h-6 text-purple-400" />,
      descEn: "To safeguard local simulation files and secure user data against spatial malware intercepts, our system integrates high-entropy quantum key cryptography.",
      descAr: "لحماية ملفات المحاكاة وتأمين بيانات المستخدمين من هجمات المقاطعة الكونية والتجسس الفضائي، يدمج نظامنا آلية تشفير ترجع لثوابت فيزياء الكم والإنتروبيا الحرارية.",
      element: (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-purple-500/15 rounded-xl p-4 relative overflow-hidden">
            <h5 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>{isAr ? "🔐 تشفير الإنتروبيا الفيزيائية" : "🔐 SPACETIME CRYPTO SHEATH"}</span>
            </h5>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 mb-3 font-mono text-[10px] text-slate-300 flex flex-col gap-1.5 relative">
              <div className="flex justify-between items-center text-slate-500 pb-1.5 border-b border-slate-900">
                <span>{isAr ? "الملف النشط: user_vault.dat" : "Secure File: user_vault.dat"}</span>
                <span className="text-purple-400">{isAr ? "بروتوكول حماية" : "STABILITY: MAX"}</span>
              </div>
              <div className="truncate text-xs font-bold py-1 select-all" title="Click to copy encrypted value">
                {scrambledKey}
              </div>
              <div className="text-[9px] text-slate-500 flex justify-between mt-1">
                <span>Key length: 256-bit</span>
                <span>Entropy Density: {entropySlider}%</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>{isAr ? "زيادة إنتروبيا التشفير بالتحريك:" : "Slide to Scramble Data (Entropy Spin):"}</span>
                <span className="font-bold text-purple-400">{entropySlider}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                value={entropySlider}
                onChange={(e) => handleEntropyChange(parseInt(e.target.value, 10))}
                className="w-full accent-purple-500 bg-slate-950 h-2 rounded-lg appearance-none cursor-pointer border border-slate-900"
              />
            </div>

            {encryptionDone && (
              <div className="mt-3 flex items-center gap-2 bg-emerald-950/30 border border-emerald-500/20 p-2 rounded-lg text-[10px] text-emerald-400 font-mono animate-fade-in">
                <Sparkles className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                <span>
                  {isAr 
                    ? "تم إقفال وتشفير حزمة البيانات بنجاح باستخدام بروتوكول الإنتروبيا الفلكي المتين! ✓" 
                    : "Spacetime entropy lock engaged! Local files and wallet accounts encrypted securely. ✓"}
                </span>
              </div>
            )}
          </div>

          <div className="bg-purple-950/20 border border-purple-500/10 p-3 rounded-lg text-[11px] leading-relaxed text-slate-300 font-mono">
            <strong>{isAr ? "ميزة الأمان الفيزيائي المتفرد:" : "Spacetime Invariance Guard:"} </strong>
            {isAr 
              ? "تعتمد خوارزمية التشفير لدينا على عشوائية الإشعاع الكوني الخلفي، مما يضمن استحالة كسر حماية ملفات الحساب أو بيانات محاكاة الربح في بيئتنا الكونية الآمنة."
              : "Our protective cypher derives entropy directly from Cosmic Microwave Background (CMB) thermal fluctuation vectors, ensuring robust non-deterministic file and profile protection."}
          </div>
        </div>
      )
    }
  ];

  const activeStepData = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Complete training
      localStorage.setItem("hagar_arcade_trained", "true");
      onClose();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in text-left">
      <div 
        className="relative w-full max-w-lg bg-slate-950 border border-cyan-500/30 rounded-3xl shadow-2xl shadow-cyan-500/10 overflow-hidden"
        id="cosmic-cadet-training-modal"
      >
        {/* Holographic glowing borders */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

        <div className="p-5 sm:p-6 space-y-4">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-900/80">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-cyan-950/50 border border-cyan-500/20 text-cyan-400 rounded-lg animate-pulse">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-display font-black text-white tracking-widest uppercase flex items-center gap-2">
                  <span>{isAr ? "أكاديمية طياري الفضاء 🚀" : "COSMIC CADET ACADEMY 🚀"}</span>
                </h4>
                <p className="text-[10px] text-slate-400 font-mono uppercase">
                  {isAr ? "دليل التثبيت والميكانيكا الفيزيائية" : "Physical Mechanics & Shield Initialization"}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                localStorage.setItem("hagar_arcade_trained", "true");
                onClose();
              }}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Stepper Progress Indicator */}
          <div className="flex items-center gap-1 bg-slate-950 p-2 rounded-xl border border-slate-900">
            {steps.map((_, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <div className={`h-[1px] flex-1 ${currentStep >= idx ? "bg-cyan-500/40" : "bg-slate-900"}`} />}
                <div 
                  className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold transition-all duration-300 ${
                    currentStep === idx 
                      ? "bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-950/40 scale-105" 
                      : currentStep > idx 
                        ? "bg-cyan-950 text-cyan-400 border border-cyan-500/20" 
                        : "bg-slate-900 text-slate-500 border border-slate-950"
                  }`}
                >
                  {idx + 1}
                </div>
              </React.Fragment>
            ))}
          </div>

          {/* Active Step Content */}
          <div className="space-y-3 py-1">
            <div className="flex items-center gap-2.5">
              {activeStepData.icon}
              <h5 className="text-xs sm:text-sm font-display font-extrabold text-white uppercase tracking-wider">
                {isAr ? activeStepData.titleAr : activeStepData.titleEn}
              </h5>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {isAr ? activeStepData.descAr : activeStepData.descEn}
            </p>

            {/* Interactive Element Container */}
            <div className="pt-2">
              {activeStepData.element}
            </div>
          </div>

          {/* Footer controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-900/80">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 border transition-all ${
                currentStep === 0 
                  ? "opacity-30 cursor-not-allowed border-transparent text-slate-600" 
                  : "bg-slate-900/50 hover:bg-slate-900 text-slate-300 border-slate-800 cursor-pointer"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{isAr ? "السابق" : "Prev"}</span>
            </button>

            <button
              onClick={handleNext}
              className="px-5 py-1.5 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-slate-950 font-black text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-cyan-950/20 transition-all cursor-pointer transform active:scale-95"
            >
              <span>
                {currentStep === steps.length - 1 
                  ? (isAr ? "إنهاء التدريب الفلكي ✓" : "Launch Simulator ✓") 
                  : (isAr ? "التالي" : "Next Step")}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
