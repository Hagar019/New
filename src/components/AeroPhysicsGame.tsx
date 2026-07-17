import React, { useState, useEffect, useRef } from "react";
import { 
  Rocket, 
  Shield, 
  Zap, 
  Trophy, 
  Coins, 
  Volume2, 
  Play, 
  Pause,
  RotateCcw, 
  Sparkles, 
  ChevronRight, 
  Gamepad2, 
  Award, 
  AlertTriangle,
  Info,
  CheckCircle2,
  ShieldAlert,
  Lock,
  X
} from "lucide-react";
import { showToast } from "./ToastNotification";
import { logWalletTransaction } from "../types";
import { syncLeaderboardEntry } from "../lib/arcadeLeaderboard";
import CreativeCardDesigner from "./CreativeCardDesigner";

interface AeroPhysicsGameProps {
  lang: "en" | "ar" | "ku_ba" | "ku_so";
  onProgressSaved?: () => void;
  difficulty?: "Easy" | "Normal" | "Hard";
}

// Particle class for beautiful physics-based explosions
class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  isRing?: boolean;
  isFormula?: boolean;
  formulaText?: string;
  radius: number = 0;
  maxRadius: number = 0;
  growthRate: number = 0;

  constructor(x: number, y: number, color: string, type: "normal" | "ring" | "formula" = "normal") {
    this.x = x;
    this.y = y;
    this.alpha = 1;
    this.color = color;
    
    if (type === "ring") {
      this.isRing = true;
      this.radius = 5;
      this.maxRadius = Math.random() * 50 + 40;
      this.growthRate = Math.random() * 4 + 3;
      this.decay = 0.025;
      this.vx = 0;
      this.vy = 0;
      this.size = 0;
    } else if (type === "formula") {
      this.isFormula = true;
      const formulas = [
        "E = mc²", "F = m·a", "Δx·Δp ≥ ℏ/2", "p = m·v", "Entropy++", 
        "F_drag = ½·Cd·ρ·A·v²", "KE = ½·m·v²", "λ = h/p", "L = I·ω", 
        "PV = nRT", "W = F·d", "P = dW/dt", "τ = r × F", "T = 2π√(L/g)"
      ];
      this.formulaText = formulas[Math.floor(Math.random() * formulas.length)];
      this.vx = (Math.random() - 0.5) * 2;
      this.vy = -Math.random() * 1.5 - 1.0; // float up
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 2 + 10; // font size
    } else {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.decay = Math.random() * 0.02 + 0.012;
      this.size = Math.random() * 4 + 1.5;
    }
  }

  update() {
    if (this.isRing) {
      this.radius += this.growthRate;
      this.alpha -= this.decay;
    } else if (this.isFormula) {
      this.x += this.vx;
      this.y += this.vy;
      this.vy *= 0.98; // ease floating
      this.alpha -= this.decay;
    } else {
      this.x += this.vx;
      this.y += this.vy;
      // Add air friction to particles
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.alpha -= this.decay;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    
    if (this.isRing) {
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.isFormula) {
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 5;
      ctx.shadowColor = this.color;
      ctx.font = `bold ${Math.round(this.size)}px monospace`;
      ctx.textAlign = "center";
      ctx.fillText(this.formulaText || "", this.x, this.y);
    } else {
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

// Powerup class
class PowerUp {
  x: number;
  y: number;
  vy: number;
  type: "weapon" | "speed" | "shield";
  size: number;
  pulseTime: number;

  constructor(x: number, y: number, type: "weapon" | "speed" | "shield") {
    this.x = x;
    this.y = y;
    this.vy = Math.random() * 0.5 + 1.2; // Falls slowly down the screen
    this.type = type;
    this.size = 14;
    this.pulseTime = Math.random() * 100;
  }

  update() {
    this.y += this.vy;
    this.pulseTime += 0.05;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const scale = 1 + Math.sin(this.pulseTime) * 0.12;
    const radius = this.size * scale;

    ctx.save();
    ctx.lineWidth = 2;
    
    // Choose color scheme based on item type
    let color = "#22d3ee"; // Cyan weapon
    let shadowColor = "rgba(34, 211, 238, 0.4)";
    let label = "W";
    
    if (this.type === "speed") {
      color = "#f59e0b"; // Amber speed
      shadowColor = "rgba(245, 158, 11, 0.4)";
      label = "S";
    } else if (this.type === "shield") {
      color = "#10b981"; // Emerald shield
      shadowColor = "rgba(16, 185, 129, 0.4)";
      label = "🛡️";
    }

    ctx.strokeStyle = color;
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    
    // Draw hexagon
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const hx = this.x + Math.cos(angle) * radius;
      const hy = this.y + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw item letter/symbol inside
    ctx.fillStyle = color;
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, this.x, this.y);
    ctx.restore();
  }
}

// Enemy class
class Enemy {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  width: number;
  height: number;
  type: "drone" | "fighter" | "bomber" | "boss";
  shootCooldown: number;
  shootInterval: number;

  constructor(x: number, y: number, level: number, isBoss = false, difficulty: "Easy" | "Normal" | "Hard" = "Normal") {
    this.x = x;
    this.y = y;
    this.shootCooldown = Math.random() * 120 + 30;

    let speedMult = 1.0;
    if (difficulty === "Easy") speedMult = 0.65;
    else if (difficulty === "Hard") speedMult = 1.35;

    if (isBoss) {
      this.type = "boss";
      this.width = 110;
      this.height = 55;
      this.maxHp = 150 + level * 70;
      this.hp = this.maxHp;
      this.vx = 1.2 * speedMult;
      this.vy = 0.2 * speedMult;
      this.shootInterval = Math.max(30, 90 - level * 2);
    } else {
      // Determine enemy configuration based on random selection and level
      const rand = Math.random();
      if (rand > 0.85 && level >= 10) {
        this.type = "bomber";
        this.width = 44;
        this.height = 34;
        this.maxHp = 6 + Math.floor(level / 2);
        this.vx = (Math.random() - 0.5) * 1.5 * speedMult;
        this.vy = (Math.random() * 0.4 + 0.8) * speedMult;
        this.shootInterval = 140;
      } else if (rand > 0.5 && level >= 4) {
        this.type = "fighter";
        this.width = 34;
        this.height = 28;
        this.maxHp = 3 + Math.floor(level / 4);
        this.vx = (Math.random() - 0.5) * 2.5 * speedMult;
        this.vy = (Math.random() * 0.6 + 1.2) * speedMult;
        this.shootInterval = 110;
      } else {
        this.type = "drone";
        this.width = 26;
        this.height = 22;
        this.maxHp = 1 + Math.floor(level / 7);
        this.vx = (Math.random() - 0.5) * 1.0 * speedMult;
        this.vy = (Math.random() * 0.5 + 1.5) * speedMult;
        this.shootInterval = 180;
      }
      this.hp = this.maxHp;
    }
  }

  update(canvasWidth: number) {
    this.x += this.vx;
    this.y += this.vy;

    // Bounce horizontally
    if (this.x < this.width / 2) {
      this.x = this.width / 2;
      this.vx = -this.vx;
    } else if (this.x > canvasWidth - this.width / 2) {
      this.x = canvasWidth - this.width / 2;
      this.vx = -this.vx;
    }

    if (this.type === "boss") {
      // Boss hovers near top
      if (this.y < 30 || this.y > 110) {
        this.vy = -this.vy;
      }
    }

    if (this.shootCooldown > 0) {
      this.shootCooldown--;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    
    // Choose appropriate styling based on aircraft risk categorization (Trojan, Ransomware, Sybil)
    let color = "#ef4444"; // default red
    let label = "Ransomware Drone";
    
    if (this.type === "fighter") {
      color = "#ec4899"; // Pink fighter
      label = "Trojan Interceptor";
    } else if (this.type === "bomber") {
      color = "#a855f7"; // Purple bomber
      label = "Worm Carrier";
    } else if (this.type === "boss") {
      color = "#f43f5e"; // Rose Boss
      label = "SOVEREIGN SYBIL SERVER";
    }

    // Draw enemy silhouette / fighter shape
    ctx.shadowBlur = this.type === "boss" ? 15 : 6;
    ctx.shadowColor = color;
    ctx.fillStyle = color;
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    if (this.type === "boss") {
      // Draw imposing capital cruiser spaceship / military plane
      ctx.moveTo(this.x, this.y + this.height / 2); // Front central nose
      ctx.lineTo(this.x - this.width / 2, this.y - this.height / 2); // Left wing back
      ctx.lineTo(this.x - this.width / 4, this.y - this.height / 4);
      ctx.lineTo(this.x + this.width / 4, this.y - this.height / 4);
      ctx.lineTo(this.x + this.width / 2, this.y - this.height / 2); // Right wing back
    } else if (this.type === "bomber") {
      // Imposing heavy wedge shape
      ctx.moveTo(this.x, this.y + this.height / 2);
      ctx.lineTo(this.x - this.width / 2, this.y - this.height / 2);
      ctx.lineTo(this.x - 10, this.y - 4);
      ctx.lineTo(this.x + 10, this.y - 4);
      ctx.lineTo(this.x + this.width / 2, this.y - this.height / 2);
    } else {
      // standard arrow shape pointing downwards
      ctx.moveTo(this.x, this.y + this.height / 2);
      ctx.lineTo(this.x - this.width / 2, this.y - this.height / 2);
      ctx.lineTo(this.x, this.y - this.height / 5);
      ctx.lineTo(this.x + this.width / 2, this.y - this.height / 2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Health bar for damaged or major enemies
    if (this.hp < this.maxHp || this.type === "boss") {
      const barW = this.width * 0.9;
      const barH = 3;
      const pct = Math.max(0, this.hp / this.maxHp);
      
      ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
      ctx.fillRect(this.x - barW / 2, this.y - this.height / 2 - 8, barW, barH);
      
      ctx.fillStyle = pct > 0.5 ? "#22c55e" : pct > 0.25 ? "#eab308" : "#ef4444";
      ctx.fillRect(this.x - barW / 2, this.y - this.height / 2 - 8, barW * pct, barH);
    }

    ctx.restore();
  }
}

// Bullet class
class Bullet {
  x: number;
  y: number;
  vy: number;
  vx: number;
  isEnemy: boolean;
  color: string;
  radius: number;

  constructor(x: number, y: number, vx: number, vy: number, isEnemy: boolean, color = "#22d3ee") {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.isEnemy = isEnemy;
    this.color = color;
    this.radius = isEnemy ? 3.5 : 2.5;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export const AeroPhysicsGame: React.FC<AeroPhysicsGameProps> = ({ lang, onProgressSaved, difficulty = "Normal" }) => {
  const isAr = lang === "ar";
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  // Persistent level progression
  const [level, setLevel] = useState<number>(() => {
    return parseInt(localStorage.getItem("hagar_aero_level") || "1", 10);
  });
  const [highScore, setHighScore] = useState<number>(() => {
    return parseInt(localStorage.getItem("hagar_aero_highscore") || "0", 10);
  });
  const [score, setScore] = useState<number>(0);
  const [gameState, setGameState] = useState<"menu" | "playing" | "gameover" | "levelcompleted" | "victory">("menu");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Integration with Creative Card & AI Image Designer
  const [showCardDesigner, setShowCardDesigner] = useState<boolean>(false);
  const [cardDesignerText, setCardDesignerText] = useState<string>("");
  const [cardDesignerPrompt, setCardDesignerPrompt] = useState<string>("");
  
  // Game mechanics: Pause, screen shake, and auto-reload systems
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const isPausedRef = useRef<boolean>(false);
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const [musicEnabled, setMusicEnabled] = useState<boolean>(() => {
    return localStorage.getItem("hagar_aero_music_enabled") !== "false";
  });

  // Background low-volume ambient music loop (pure client-side Web Audio synthesis)
  const musicCtxRef = useRef<AudioContext | null>(null);
  const musicGainRef = useRef<GainNode | null>(null);
  const musicTimerIdRef = useRef<any>(null);

  useEffect(() => {
    // Sync current volume gain
    if (musicGainRef.current) {
      if (musicEnabled && !isPaused && gameState === "playing") {
        musicGainRef.current.gain.setTargetAtTime(0.04, musicCtxRef.current?.currentTime || 0, 0.2);
      } else {
        musicGainRef.current.gain.setTargetAtTime(0, musicCtxRef.current?.currentTime || 0, 0.2);
      }
    }
  }, [musicEnabled, isPaused, gameState]);

  useEffect(() => {
    if (musicEnabled && gameState === "playing") {
      if (!musicCtxRef.current) {
        startAmbientLoop();
      }
    } else {
      stopAmbientLoop();
    }

    return () => {
      stopAmbientLoop();
    };
  }, [musicEnabled, gameState]);

  const startAmbientLoop = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      musicCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      // Start with extremely low volume (4%) to respect player ears
      masterGain.gain.setValueAtTime(musicEnabled && !isPaused ? 0.04 : 0, ctx.currentTime);
      masterGain.connect(ctx.destination);
      musicGainRef.current = masterGain;

      let step = 0;
      // High-tech space-themed chord notes (Frequencies of A2, C3, D3, F3, G3)
      const notes = [110.00, 130.81, 146.83, 174.61, 196.00];

      const playMusicBeat = () => {
        if (!musicCtxRef.current || musicCtxRef.current.state === "closed") return;
        if (musicCtxRef.current.state === "suspended") {
          musicCtxRef.current.resume();
        }

        const osc = musicCtxRef.current.createOscillator();
        const nodeGain = musicCtxRef.current.createGain();
        
        osc.connect(nodeGain);
        nodeGain.connect(masterGain);

        osc.type = "sine";
        const currentFreq = notes[step % notes.length];
        osc.frequency.setValueAtTime(currentFreq, musicCtxRef.current.currentTime);
        
        nodeGain.gain.setValueAtTime(0, musicCtxRef.current.currentTime);
        nodeGain.gain.linearRampToValueAtTime(0.35, musicCtxRef.current.currentTime + 0.4);
        nodeGain.gain.exponentialRampToValueAtTime(0.001, musicCtxRef.current.currentTime + 3.4);

        osc.start();
        osc.stop(musicCtxRef.current.currentTime + 3.6);

        if (step % 2 === 0) {
          const melodyOsc = musicCtxRef.current.createOscillator();
          const melodyGain = musicCtxRef.current.createGain();
          
          melodyOsc.connect(melodyGain);
          melodyGain.connect(masterGain);

          melodyOsc.type = "triangle";
          melodyOsc.frequency.setValueAtTime(currentFreq * 4, musicCtxRef.current.currentTime);
          
          melodyGain.gain.setValueAtTime(0, musicCtxRef.current.currentTime);
          melodyGain.gain.linearRampToValueAtTime(0.08, musicCtxRef.current.currentTime + 0.15);
          melodyGain.gain.exponentialRampToValueAtTime(0.001, musicCtxRef.current.currentTime + 1.8);

          melodyOsc.start();
          melodyOsc.stop(musicCtxRef.current.currentTime + 2.0);
        }

        step++;
      };

      playMusicBeat();
      musicTimerIdRef.current = setInterval(playMusicBeat, 3500);
    } catch (e) {
      console.warn("Could not start background audio synthesizer loop", e);
    }
  };

  const stopAmbientLoop = () => {
    if (musicTimerIdRef.current) {
      clearInterval(musicTimerIdRef.current);
      musicTimerIdRef.current = null;
    }
    if (musicCtxRef.current) {
      if (musicCtxRef.current.state !== "closed") {
        musicCtxRef.current.close();
      }
      musicCtxRef.current = null;
    }
    musicGainRef.current = null;
  };

  const [isShaking, setIsShaking] = useState<boolean>(false);
  const shakeTime = useRef<number>(0);
  const shakeIntensity = useRef<number>(0);

  const triggerScreenShake = (intensity = 8, duration = 15) => {
    shakeTime.current = duration;
    shakeIntensity.current = intensity;
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
    }, 300);
  };

  const maxAmmo = 35;
  const currentAmmo = useRef<number>(35);
  const isReloading = useRef<boolean>(false);
  const reloadProgress = useRef<number>(0);
  
  // Interceptor configurations
  const [weaponLevel, setWeaponLevel] = useState<number>(() => {
    return parseInt(localStorage.getItem("hagar_aero_weapon_level") || "1", 10);
  });
  const [engineSpeedLevel, setEngineSpeedLevel] = useState<number>(() => {
    return parseInt(localStorage.getItem("hagar_aero_engine_speed_level") || "1", 10);
  });
  const [shieldActive, setShieldActive] = useState<boolean>(false);
  const [shieldHitsLeft, setShieldHitsLeft] = useState<number>(0);

  // Sync wallet balance to buy permanent upgrades
  const [walletBalance, setWalletBalance] = useState<number>(() => {
    const earned = parseFloat(localStorage.getItem("hagar_wallet_total_earned") || "108.60");
    const spent = parseFloat(localStorage.getItem("hagar_wallet_total_spent") || "0.00");
    return Number((earned - spent).toFixed(2));
  });

  // Purchase confirmation state (Securing user transactions, simulating physical cryptographical ledger keys)
  const [pendingPurchase, setPendingPurchase] = useState<{
    type: "weapon" | "speed" | "shield";
    cost: number;
    titleAr: string;
    titleEn: string;
    descriptionAr: string;
    descriptionEn: string;
    physicsAr: string;
    physicsEn: string;
    action: () => void;
  } | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      const earned = parseFloat(localStorage.getItem("hagar_wallet_total_earned") || "108.60");
      const spent = parseFloat(localStorage.getItem("hagar_wallet_total_spent") || "0.00");
      setWalletBalance(Number((earned - spent).toFixed(2)));
    };
    window.addEventListener("hagar_stats_updated", handleUpdate);
    return () => window.removeEventListener("hagar_stats_updated", handleUpdate);
  }, []);

  const openCardDesigner = (type: "menu" | "complete" | "gameover" | "victory") => {
    let text = "";
    let prompt = "";
    
    if (type === "complete") {
      text = isAr 
        ? `بطل فضاء حِجر\nدمرت برمجيات العدو\nفي المستوى ${level}` 
        : `Hagar Space Hero\nNeutralized threats\nIn Flight Level ${level}`;
      prompt = `extremely detailed cinematic 3D render of a sleek futuristic aerospace fighter jet flying at high speed through a glowing sci-fi energy ring in dark space, beautiful cyber trails, volumetric fog, unreal engine 5, 8k resolution`;
    } else if (type === "gameover") {
      text = isAr 
        ? `طيار فضاء حِجر\nحققت نقاطاً قدرها ${score}\nفي مواجهة القوات الكونية` 
        : `Hagar Pilot\nAchieved score of ${score}\nFacing astronomical forces`;
      prompt = `dramatic action render of a damaged burning futuristic fighter jet falling through deep heavy storm clouds, lightning strikes in background, realistic fire sparks, 3D render, highly atmospheric, 8k`;
    } else if (type === "victory") {
      text = isAr 
        ? `المنقذ الكوني الفخم\nطهرت المجال الجوي بالكامل\nفضاء حِجر للفيزياء` 
        : `Universal Savior\nFully cleared aerospace threats\nHagar Physics Space`;
      prompt = `majestic radiant golden cyber spaceship gliding in a magnificent cosmic galaxy, bright glowing stars, stunning nebulae, epic triumph art, high-fidelity 3D, extremely polished`;
    } else {
      text = isAr 
        ? `طيار فضاء حِجر\nمستعد لخوض المعركة الجوية\nمستوى السلاح: ${weaponLevel}` 
        : `Hagar Pilot\nReady to engage aerospace threats\nWeapon Level: ${weaponLevel}`;
      prompt = `highly detailed futuristic military aerospace interceptor jet parked on a neon glowing runway under starry sky, dramatic cinematic lighting, sci-fi cyber elements, 8k`;
    }
    
    setCardDesignerText(text);
    setCardDesignerPrompt(prompt);
    setShowCardDesigner(true);
  };

  const buyWeaponUpgrade = () => {
    if (weaponLevel >= 5) {
      showToast(
        isAr ? "⚠️ تم الوصول للحد الأقصى لترقية سلاح الليزر الكهرومغناطيسي!" : "⚠️ Quantum laser weapon system already at maximum level!",
        isAr ? "مخزن الأسلحة" : "Weapon Hangar",
        "quest"
      );
      return;
    }
    const nextLvl = weaponLevel + 1;
    const costs = [0, 0, 15, 30, 55, 90]; // Level 2 = $15, Level 3 = $30, Level 4 = $55, Level 5 = $90
    const cost = costs[nextLvl];
    if (walletBalance < cost) {
      showToast(
        isAr 
          ? `⚠️ رصيد محفظتك غير كافٍ! الترقية تتطلب $${cost} ورصيدك الحالي هو $${walletBalance.toFixed(2)}.` 
          : `⚠️ Insufficient secure wallet balance! This upgrade costs $${cost} and your balance is $${walletBalance.toFixed(2)}.`,
        isAr ? "رصيد غير كافٍ" : "Insufficient Capital",
        "quest"
      );
      return;
    }

    setPendingPurchase({
      type: "weapon",
      cost,
      titleAr: "🔒 تأمين ترقية سلاح الليزر الكهرومغناطيسي",
      titleEn: "🔒 Secure Electromagnetic Laser Upgrade",
      descriptionAr: `هل توافق على فك تشفير وتوقيع معاملة بقيمة $${cost.toFixed(2)} لشحن سلاح الليزر بشكل دائم وترقيته للمستوى ${nextLvl}؟ سيزداد عدد قذائف الليزر المتوازية عبر تراكب فوتوني كوانتي.`,
      descriptionEn: `Do you authorize decrypting and signing a transaction of $${cost.toFixed(2)} to permanently upgrade the laser weapon system to Level ${nextLvl}? Simultaneously discharged laser paths will expand via photon superposition.`,
      physicsAr: "العلاقة الحاكمة: Δp_x * Δx ≥ ℏ/2 (الارتياب الكمي) | يزداد تباعد الطاقة بتناقص الحجم المقذوف.",
      physicsEn: "Physics Law: Δp_x * Δx ≥ ℏ/2 (Heisenberg Uncertainty) | Wave packet spacing scales with particle force.",
      action: () => {
        logWalletTransaction("spend", cost, `Upgraded Quantum Electromagnet Weapons to Level ${nextLvl}`, `ترقية سلاح الليزر الكهرومغناطيسي للمستوى ${nextLvl}`);
        setWeaponLevel(nextLvl);
        localStorage.setItem("hagar_aero_weapon_level", nextLvl.toString());
        playSound("powerup");
        showToast(
          isAr 
            ? `🔥 تم شحن ترقية السلاح بنجاح! السلاح الحالي بالمستوى: ${nextLvl}` 
            : `🔥 Electromagnet laser weapons upgraded! Level: ${nextLvl}`,
          isAr ? "تمت المعايرة" : "System Calibrated",
          "success"
        );
        setPendingPurchase(null);
      }
    });
  };

  const buyEngineSpeedUpgrade = () => {
    if (engineSpeedLevel >= 5) {
      showToast(
        isAr ? "⚠️ تم الوصول للحد الأقصى لترقية دفع محرك القصور الذاتي!" : "⚠️ Inertial propulsion already at maximum level!",
        isAr ? "ترقية المحرك" : "Engine Thruster",
        "quest"
      );
      return;
    }
    const nextLvl = engineSpeedLevel + 1;
    const costs = [0, 0, 10, 20, 40, 70]; // Level 2 = $10, Level 3 = $20, Level 4 = $40, Level 5 = $70
    const cost = costs[nextLvl];
    if (walletBalance < cost) {
      showToast(
        isAr 
          ? `⚠️ رصيد محفظتك غير كافٍ! الترقية تتطلب $${cost} ورصيدك الحالي هو $${walletBalance.toFixed(2)}.` 
          : `⚠️ Insufficient secure wallet balance! This upgrade costs $${cost} and your balance is $${walletBalance.toFixed(2)}.`,
        isAr ? "رصيد غير كافٍ" : "Insufficient Capital",
        "quest"
      );
      return;
    }

    setPendingPurchase({
      type: "speed",
      cost,
      titleAr: "🔒 تأمين معاملة محرك القصور الذاتي",
      titleEn: "🔒 Secure Inertial Thruster Modification",
      descriptionAr: `هل ترغب بالتأكيد في إنفاق $${cost.toFixed(2)} لتعديل معاملات الدفع المباشر لنيوتن وترقية محرك القصور الذاتي بشكل دائم للمستوى ${nextLvl}؟ سيقلل هذا من معامل الاحتكاك الهوائي ويعزز قوة الزخم الخطي للطائرة.`,
      descriptionEn: `Do you authorize spending $${cost.toFixed(2)} to permanently fine-tune the Newtonian thrust coefficients of your inertial thruster to Level ${nextLvl}? It reduces aerodynamic drag and optimizes physical momentum.`,
      physicsAr: "القوانين الحاكمة: F_net = m * a  |  p = m * v | زخم الطيران الإيجابي يعلو مع خفض الاحتكاك.",
      physicsEn: "Applied Physics: F_net = m * a  |  p = m * v | Drag coefficient optimization increases kinetic energy.",
      action: () => {
        logWalletTransaction("spend", cost, `Upgraded Inertial Flight Thrusters to Level ${nextLvl}`, `ترقية محرك القصور الذاتي للمستوى ${nextLvl}`);
        setEngineSpeedLevel(nextLvl);
        localStorage.setItem("hagar_aero_engine_speed_level", nextLvl.toString());
        playSound("powerup");
        showToast(
          isAr 
            ? `⚡ تم شحن ترقية دفع المحرك بنجاح! المحرك الحالي بالمستوى: ${nextLvl}` 
            : `⚡ Inertial propulsion system upgraded! Level: ${nextLvl}`,
          isAr ? "تمت المعايرة" : "System Calibrated",
          "success"
        );
        setPendingPurchase(null);
      }
    });
  };

  const buyShieldPoint = () => {
    const cost = 5;
    if (shieldHitsLeft >= 5) {
      showToast(
        isAr ? "⚠️ درع الحماية مشحون بالكامل (5/5)!" : "⚠️ Firewall shield is already fully charged (5/5)!",
        isAr ? "درع الحماية" : "Firewall Shield",
        "quest"
      );
      return;
    }
    if (walletBalance < cost) {
      showToast(
        isAr 
          ? `⚠️ رصيد محفظتك غير كافٍ! شحن الدرع يتطلب $${cost} ورصيدك الحالي هو $${walletBalance.toFixed(2)}.` 
          : `⚠️ Insufficient secure wallet balance! Shield recharge costs $${cost} and your balance is $${walletBalance.toFixed(2)}.`,
        isAr ? "رصيد غير كافٍ" : "Insufficient Capital",
        "quest"
      );
      return;
    }

    setPendingPurchase({
      type: "shield",
      cost,
      titleAr: "🔒 تأمين شحن خلايا درع التخميد الكهرومغناطيسي",
      titleEn: "🔒 Secure Shield Cell Decryption & Charge",
      descriptionAr: `هل توافق على فك تشفير وتخصيص $${cost.toFixed(2)} لشحن درع التخميد بمقدار +1 HP؟ يقوم الدرع الحركي بتفريق طاقة الاصطدام وتخميد الارتدادات لحماية بنية الطائرة وملفات المستخدمين المشفرة.`,
      descriptionEn: `Do you authorize spending $${cost.toFixed(2)} to decrypt and deploy +1 HP to your active damping shield matrix? This electromagnetic buffer scatters physical shockwaves to shield user database integrity.`,
      physicsAr: "القانون الفيزيائي: E_total = E_kinetic + E_thermal + E_absorbed | يحفظ الدرع طاقة الهيكل من التلف.",
      physicsEn: "Physics Law: E_total = E_kinetic + E_thermal + E_absorbed | Electromagnetic field attenuates solid stress vectors.",
      action: () => {
        logWalletTransaction("spend", cost, `Purchased Firewall Shield Recharge Point`, `شراء نقطة شحن درع التخميد الكهرومغناطيسي`);
        setShieldActive(true);
        setShieldHitsLeft(prev => Math.min(5, prev + 1));
        playSound("powerup");
        showToast(
          isAr 
            ? `🛡️ تم شحن درع الحماية بنجاح! الطاقة المتبقية: ${Math.min(5, shieldHitsLeft + 1)}HP` 
            : `🛡️ Firewall shield charged! Strength: ${Math.min(5, shieldHitsLeft + 1)}HP`,
          isAr ? "شحن درع الحماية" : "Shield Charged",
          "success"
        );
        setPendingPurchase(null);
      }
    });
  };

  // Canvas details
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameLoopRef = useRef<number | null>(null);

  // Physics dynamic variables for player interceptor
  const jetPos = useRef({ x: 300, y: 320 });
  const jetVel = useRef({ x: 0, y: 0 });
  
  // Keyboard keys tracker
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  
  // Playfield elements list
  const bullets = useRef<Bullet[]>([]);
  const enemies = useRef<Enemy[]>([]);
  const powerUps = useRef<PowerUp[]>([]);
  const particles = useRef<Particle[]>([]);
  
  // Game statistics
  const enemiesDefeated = useRef<number>(0);
  const enemiesRequiredToWin = useRef<number>(5);
  const enemiesSpawnedCount = useRef<number>(0);
  const bossSpawned = useRef<boolean>(false);

  // Mouse/Touch control tracking
  const isDragging = useRef<boolean>(false);

  // Retrieve translation strings
  const t = {
    title: isAr ? "معركة طائرات الحماية الفيزيائية 🛩️" : "Secure Aerospace Physical Interceptor 🛩️",
    desc: isAr 
      ? "لعبة حماية دفاعية لمحاكاة القصور الذاتي. طوّر أسلحتك وسرعتك لمكافحة برمجيات التهديد الكوني واكسب جوائز محاكاة حقيقية."
      : "Inertial flight simulation defense. Upgrade guns & speed to intercept astronomical malware and withdraw bounty.",
    play: isAr ? "بدء المعركة الجوية ⚔️" : "START INTERCEPT VECTOR ⚔️",
    level: isAr ? "المستوى" : "LEVEL",
    nextLevelBtn: isAr ? "بدء المستوى التالي" : "INITIATE NEXT FLIGHT LEVEL",
    levelCompleteTitle: isAr ? "تم إخلاء المجال الجوي! ✓" : "AEROSPACE INTERCEPT CLEARED! ✓",
    levelCompleteDesc: (lvl: number, reward: number) => isAr
      ? `رائع! لقد دمرت برمجيات العدو في المستوى ${lvl}. تم كسب مكافأة بقيمة $${reward} مودعة في محفظتك المأمنة.`
      : `Spectacular! Level ${lvl} threat elements neutralized. simulated bounty of $${reward} credited directly to your secure vault.`,
    claimBounty: isAr ? "تحصيل المكافأة المالية" : "CLAIM SECURE BOUNTY",
    gameOverTitle: isAr ? "تحطمت الطائرة! 💥" : "INTERCEPTOR INTEGRITY ZERO 💥",
    gameOverDesc: isAr ? "لقد تم اختراق درع الحماية وانفجر المحرك الفيزيائي. أعد المحاذاة وحاول مجدداً." : "Your firewall shield was breached. Adjust trajectory vectors & redeploy Interceptor.",
    restartBtn: isAr ? "إعادة الإقلاع" : "REDEPLOY INTERCEPTOR",
    controlsHeader: isAr ? "بروتوكول التحكم والقيادة:" : "Flight Command Protocol:",
    controlsBody: isAr
      ? "استخدم الماوس أو اللمس للسحب والتحليق بسلاسة، أو مفاتيح WASD والأسهم. الإطلاق آلي ومستمر."
      : "Drag mouse/touch to glide smoothly with physical inertia, or use WASD / Arrow keys. Automatic firing loop.",
    highScoreLabel: isAr ? "أعلى نتيجة" : "HIGH SCORE",
    scoreLabel: isAr ? "النقاط" : "SCORE",
    weaponLabel: isAr ? "مستوى السلاح" : "WEAPON LV.",
    speedLabel: isAr ? "سرعة التدافع" : "ENGINE LV.",
    shieldLabel: isAr ? "الدرع المشفر" : "FIREWALL SHIELD",
    activeLabel: isAr ? "نشط" : "ACTIVE",
    inactiveLabel: isAr ? "منهار" : "OFFLINE",
    progressLabel: isAr ? "حالة الإخلاء الجوي" : "AIRSPACE INTERCEPT PROGRESS"
  };

  // Synthesize aerospace electronic sounds
  const playSound = (type: "laser" | "powerup" | "explosion" | "shield_down" | "level_win" | "game_over" | "hit") => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "laser") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (type === "hit") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(120, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } else if (type === "powerup") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === "explosion") {
        // Low noisy rumbling sound
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(100, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(20, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === "shield_down") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(350, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === "level_win") {
        // Glorious fanfare notes
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const oscNote = ctx.createOscillator();
          const gainNote = ctx.createGain();
          oscNote.type = "sine";
          oscNote.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
          oscNote.connect(gainNote);
          gainNote.connect(ctx.destination);
          gainNote.gain.setValueAtTime(0.1, ctx.currentTime + idx * 0.1);
          gainNote.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.1 + 0.2);
          oscNote.start(ctx.currentTime + idx * 0.1);
          oscNote.stop(ctx.currentTime + idx * 0.1 + 0.2);
        });
      } else if (type === "game_over") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.7);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      }
    } catch (e) {
      console.warn("AudioContext initialization bypassed until interaction.", e);
    }
  };

  // Setup keyboard bindings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Set up enemies depending on level requirements
  const initLevel = (lvl: number) => {
    bullets.current = [];
    enemies.current = [];
    powerUps.current = [];
    particles.current = [];
    bossSpawned.current = false;
    enemiesDefeated.current = 0;
    enemiesSpawnedCount.current = 0;
    
    // Level formula
    enemiesRequiredToWin.current = 4 + lvl * 3;

    // Center player plane
    jetPos.current = { x: 300, y: 320 };
    jetVel.current = { x: 0, y: 0 };

    // Spawn first wave of enemies
    const initialCount = Math.min(6, 2 + Math.floor(lvl / 2));
    for (let i = 0; i < initialCount; i++) {
      spawnEnemy(lvl);
    }
  };

  const spawnEnemy = (lvl: number, isBoss = false) => {
    const x = Math.random() * 500 + 50;
    const y = -Math.random() * 150 - 20;
    enemies.current.push(new Enemy(x, y, lvl, isBoss, difficulty as "Easy" | "Normal" | "Hard"));
    enemiesSpawnedCount.current += 1;
  };

  // Launch the game sequence
  const startGame = () => {
    setScore(0);
    setIsPaused(false);
    currentAmmo.current = 35;
    isReloading.current = false;
    reloadProgress.current = 0;
    // Load permanent upgrades from localStorage/states
    const savedWeapon = parseInt(localStorage.getItem("hagar_aero_weapon_level") || "1", 10);
    const savedEngine = parseInt(localStorage.getItem("hagar_aero_engine_speed_level") || "1", 10);
    setWeaponLevel(savedWeapon);
    setEngineSpeedLevel(savedEngine);
    // Keep shield status from shop purchases instead of resetting to 0 if they bought shield points
    initLevel(level);
    setGameState("playing");
    playSound("laser");
  };

  // Complete level and issue payment bounty
  const getLevelReward = (lvl: number) => {
    // 5, 10, 15, 20 are $20, all other levels are $5
    if ([5, 10, 15, 20].includes(lvl)) {
      return 20.00;
    }
    return 5.00;
  };

  const handleLevelVictory = () => {
    setGameState("levelcompleted");
    playSound("level_win");
    
    // Allocate payout
    const reward = getLevelReward(level);
    
    // Record Simulated Wallet transaction securely (AES-256 theme)
    logWalletTransaction(
      "earn",
      reward,
      `Aerospace Decryption Level ${level} Completion Bounty`,
      `مكافأة إخلاء وتأمين المجال الجوي للمستوى ${level}`
    );

    // Update highest score
    const newHighScore = Math.max(highScore, score + level * 1000);
    setHighScore(newHighScore);
    localStorage.setItem("hagar_aero_highscore", newHighScore.toString());

    // Sync score to global Firestore leaderboard if authenticated
    syncLeaderboardEntry("Aero", newHighScore, level).catch(console.error);

    // Advance Level (Max 25)
    let nextLevel = level;
    if (level < 25) {
      nextLevel = level + 1;
      setLevel(nextLevel);
      localStorage.setItem("hagar_aero_level", nextLevel.toString());
    } else {
      setGameState("victory");
    }

    // Trigger update event
    if (onProgressSaved) {
      onProgressSaved();
    }
  };

  // Core Game Loop
  useEffect(() => {
    if (gameState !== "playing") {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let shootTimer = 0;
    let spawnTimer = 0;

    const gameTick = () => {
      // 0. PAUSE STATE HANDLING
      if (isPausedRef.current) {
        // Clear canvas with deep navy
        ctx.fillStyle = "#030712";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Grid lines to match tactical hacker style
        ctx.strokeStyle = "rgba(34, 211, 238, 0.04)";
        ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 100) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 100) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
        }

        ctx.save();
        // High fidelity golden warning indicator
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#eab308";
        ctx.fillStyle = "rgba(234, 179, 8, 0.08)";
        ctx.strokeStyle = "#eab308";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.rect(canvas.width / 2 - 45, canvas.height / 2 - 110, 90, 80);
        ctx.fill();
        ctx.stroke();

        // Dual vertical bars for pause icon
        ctx.fillStyle = "#eab308";
        ctx.fillRect(canvas.width / 2 - 18, canvas.height / 2 - 90, 10, 40);
        ctx.fillRect(canvas.width / 2 + 8, canvas.height / 2 - 90, 10, 40);

        // Core text indicators
        ctx.textAlign = "center";
        ctx.font = "bold 15px monospace";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(isAr ? "المحاكاة موقوفة مؤقتاً // النظام آمن" : "SYSTEM PAUSED // SIMULATION SUSPENDED", canvas.width / 2, canvas.height / 2 + 10);

        ctx.font = "11px monospace";
        ctx.fillStyle = "#38bdf8";
        ctx.fillText(
          isAr 
            ? `النقاط الحالية: ${score} | المستوى: ${level} | الحماية: ${enemiesDefeated.current}/${enemiesRequiredToWin.current}` 
            : `CURRENT ROUND SCORE: ${score} | LEVEL: ${level} | SWEEP PROGRESS: ${enemiesDefeated.current}/${enemiesRequiredToWin.current}`, 
          canvas.width / 2, 
          canvas.height / 2 + 35
        );

        ctx.font = "9px monospace";
        ctx.fillStyle = "#64748b";
        ctx.fillText(
          isAr 
            ? "انقر على زر (استئناف) في الأعلى لتشغيل دافع المحركات والضرب" 
            : "CLICK THE (RESUME) BUTTON ABOVE TO REACTIVATE JET THRUSTERS", 
          canvas.width / 2, 
          canvas.height / 2 + 60
        );
        ctx.restore();

        gameLoopRef.current = requestAnimationFrame(gameTick);
        return;
      }

      // Apply screen shake (Conservation of momentum & camera inertia friction)
      ctx.save();
      if (shakeTime.current > 0) {
        const dx = (Math.random() - 0.5) * shakeIntensity.current;
        const dy = (Math.random() - 0.5) * shakeIntensity.current;
        ctx.translate(dx, dy);
        shakeTime.current--;
      }

      // 1. CLEAR CANVAS WITH HIGH CONTRAST DIGITAL NAVY
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw secure encryption radar coordinate details (Visualizing Physics & Files Security)
      ctx.strokeStyle = "rgba(34, 211, 238, 0.05)";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // 2. DYNAMIC CONTROL MECHANICS & INTERCEPTOR PHYSICS (Inertia, momentum)
      // Base acceleration and air resistance friction variables
      const friction = 0.88;
      const baseAccel = 0.95 + engineSpeedLevel * 0.18;
      
      // Horizontal key handling
      if (keysPressed.current["arrowleft"] || keysPressed.current["a"]) {
        jetVel.current.x -= baseAccel;
      }
      if (keysPressed.current["arrowright"] || keysPressed.current["d"]) {
        jetVel.current.x += baseAccel;
      }
      // Vertical key handling
      if (keysPressed.current["arrowup"] || keysPressed.current["w"]) {
        jetVel.current.y -= baseAccel;
      }
      if (keysPressed.current["arrowdown"] || keysPressed.current["s"]) {
        jetVel.current.y += baseAccel;
      }

      // Apply air resistance drag force to simulate physical kinetic glide
      jetVel.current.x *= friction;
      jetVel.current.y *= friction;

      // Update positions with velocities
      jetPos.current.x += jetVel.current.x;
      jetPos.current.y += jetVel.current.y;

      // Live distance traveled calculation (speed of jet + base forward scrolling speed)
      const flightSpeed = Math.sqrt(jetVel.current.x * jetVel.current.x + jetVel.current.y * jetVel.current.y);
      const distIncrement = (0.015 + flightSpeed * 0.001) * (1 + engineSpeedLevel * 0.1); 
      window.dispatchEvent(new CustomEvent("hagar_game_distance_travelled", { detail: { increment: distIncrement } }));

      // Restrict boundaries (Screen containment physics)
      const jetRadius = 18;
      if (jetPos.current.x < jetRadius) {
        jetPos.current.x = jetRadius;
        jetVel.current.x = 0;
      } else if (jetPos.current.x > canvas.width - jetRadius) {
        jetPos.current.x = canvas.width - jetRadius;
        jetVel.current.x = 0;
      }
      if (jetPos.current.y < 120) {
        // restrict top half to keep active flight separate from enemy spawn
        jetPos.current.y = 120;
        jetVel.current.y = 0;
      } else if (jetPos.current.y > canvas.height - jetRadius) {
        jetPos.current.y = canvas.height - jetRadius;
        jetVel.current.y = 0;
      }

      // 3. DRAW SECURE QUANTUM FIGHTER JET (Player plane)
      ctx.save();
      
      // Draw Firewall Shield if active
      if (shieldActive) {
        ctx.strokeStyle = "rgba(16, 185, 129, 0.65)";
        ctx.lineWidth = 2.5;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#10b981";
        ctx.fillStyle = "rgba(16, 185, 129, 0.08)";
        ctx.beginPath();
        ctx.arc(jetPos.current.x, jetPos.current.y, jetRadius + 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // draw shield ticker text
        ctx.fillStyle = "#10b981";
        ctx.font = "bold 8px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`FW_SHIELD: ${shieldHitsLeft}HP`, jetPos.current.x, jetPos.current.y + jetRadius + 24);
      }

      // Draw jet hull (Physics aerodynamic wing shape)
      const jetColor = "#22d3ee"; // vibrant cyan
      ctx.shadowBlur = 10;
      ctx.shadowColor = jetColor;
      ctx.fillStyle = jetColor;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      // Arrow pointing up represents sleek interceptor
      ctx.moveTo(jetPos.current.x, jetPos.current.y - jetRadius); // Nose
      ctx.lineTo(jetPos.current.x - jetRadius, jetPos.current.y + jetRadius); // Left wing back
      ctx.lineTo(jetPos.current.x, jetPos.current.y + jetRadius / 2); // Tail inner
      ctx.lineTo(jetPos.current.x + jetRadius, jetPos.current.y + jetRadius); // Right wing back
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Exhaust physics flames based on velocities
      const fireLength = Math.max(5, 5 - jetVel.current.y * 1.5 + Math.random() * 8);
      const grad = ctx.createLinearGradient(jetPos.current.x, jetPos.current.y + jetRadius / 2, jetPos.current.x, jetPos.current.y + jetRadius / 2 + fireLength);
      grad.addColorStop(0, "#f59e0b");
      grad.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(jetPos.current.x - 5, jetPos.current.y + jetRadius / 2);
      ctx.lineTo(jetPos.current.x, jetPos.current.y + jetRadius / 2 + fireLength);
      ctx.lineTo(jetPos.current.x + 5, jetPos.current.y + jetRadius / 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();

      // 4. PLAYER SHOOT LOOP & AUTO-RELOAD SYSTEM
      if (isReloading.current) {
        // Charge progress
        reloadProgress.current += 1 / 90; // about 1.5 seconds reload (90 frames)
        if (reloadProgress.current >= 1) {
          isReloading.current = false;
          currentAmmo.current = maxAmmo;
          reloadProgress.current = 0;
          showToast(
            isAr ? "تم إعادة شحن الذخيرة بنجاح! 🔋" : "Electromagnetic Ammo Recharged! 🔋",
            isAr ? "سلاح جاهز" : "WEAPON CHARGED",
            "success"
          );
        }
      } else {
        shootTimer++;
        const shootRate = 12; // fire rate interval
        if (shootTimer >= shootRate) {
          shootTimer = 0;
          
          // Consume ammunition
          currentAmmo.current -= 1;
          playSound("laser");
          
          // Multi-barrel firing upgrade physics
          if (weaponLevel === 1) {
            // Single laser
            bullets.current.push(new Bullet(jetPos.current.x, jetPos.current.y - 15, 0, -8, false));
          } else if (weaponLevel === 2) {
            // Double lasers
            bullets.current.push(new Bullet(jetPos.current.x - 10, jetPos.current.y - 8, 0, -8, false));
            bullets.current.push(new Bullet(jetPos.current.x + 10, jetPos.current.y - 8, 0, -8, false));
          } else if (weaponLevel === 3) {
            // Triple fan lasers
            bullets.current.push(new Bullet(jetPos.current.x, jetPos.current.y - 15, 0, -8, false));
            bullets.current.push(new Bullet(jetPos.current.x - 12, jetPos.current.y - 5, -2, -8, false));
            bullets.current.push(new Bullet(jetPos.current.x + 12, jetPos.current.y - 5, 2, -8, false));
          } else if (weaponLevel === 4) {
            // Quad burst
            bullets.current.push(new Bullet(jetPos.current.x - 12, jetPos.current.y - 5, -1, -9, false));
            bullets.current.push(new Bullet(jetPos.current.x - 4, jetPos.current.y - 12, 0, -9, false));
            bullets.current.push(new Bullet(jetPos.current.x + 4, jetPos.current.y - 12, 0, -9, false));
            bullets.current.push(new Bullet(jetPos.current.x + 12, jetPos.current.y - 5, 1, -9, false));
          } else {
            // Level 5+ Hyper Quantum seeking plasma lines
            bullets.current.push(new Bullet(jetPos.current.x, jetPos.current.y - 15, 0, -10, false, "#a855f7"));
            bullets.current.push(new Bullet(jetPos.current.x - 18, jetPos.current.y - 2, -3.5, -9, false, "#ec4899"));
            bullets.current.push(new Bullet(jetPos.current.x + 18, jetPos.current.y - 2, 3.5, -9, false, "#ec4899"));
            bullets.current.push(new Bullet(jetPos.current.x - 8, jetPos.current.y - 10, -0.8, -10, false, "#22d3ee"));
            bullets.current.push(new Bullet(jetPos.current.x + 8, jetPos.current.y - 10, 0.8, -10, false, "#22d3ee"));
          }

          // Trigger auto-reload if empty
          if (currentAmmo.current <= 0) {
            isReloading.current = true;
            reloadProgress.current = 0;
            playSound("hit"); // warning beep click
          }
        }
      }

      // 5. BULLETS DISPLACEMENT & RENDER
      bullets.current.forEach((b, bIdx) => {
        b.update();
        b.draw(ctx);

        // Delete bullet if off-screen
        if (b.y < -10 || b.y > canvas.height + 10 || b.x < -10 || b.x > canvas.width + 10) {
          bullets.current.splice(bIdx, 1);
        }
      });

      // 6. POWER-UPS DRIFT & COLLISION
      powerUps.current.forEach((p, pIdx) => {
        p.update();
        p.draw(ctx);

        // Check crash with player plane
        const dist = Math.sqrt((p.x - jetPos.current.x) ** 2 + (p.y - jetPos.current.y) ** 2);
        if (dist < p.size + jetRadius) {
          // COLLECT POWERUP
          playSound("powerup");
          
          if (p.type === "weapon") {
            setWeaponLevel(prev => Math.min(6, prev + 1));
            showToast(
              isAr ? "تم تحديث تشفير وسرعة إطلاق السلاح! ⚡" : "Weapon Firewall Encryption Upgraded! ⚡",
              isAr ? "تطوير السلاح" : "WEAPON UPGRADE",
              "success"
            );
          } else if (p.type === "speed") {
            setEngineSpeedLevel(prev => Math.min(5, prev + 1));
            showToast(
              isAr ? "تم تفعيل دافع تبريد النيتروجين الفيزيائي! 🏎️" : "Physical Cryo-Thruster Active! 🏎️",
              isAr ? "زيادة السرعة" : "ENGINE SPEED UP",
              "info"
            );
          } else if (p.type === "shield") {
            setShieldActive(true);
            setShieldHitsLeft(prev => prev + 2);
            showToast(
              isAr ? "تم نشر حظر درع التشفير AES-256! 🛡️" : "AES-256 Crypto Shield Matrix Deployed! 🛡️",
              isAr ? "درع حماية نشط" : "FIREWALL SHIELD ONLINE",
              "success"
            );
          }

          powerUps.current.splice(pIdx, 1);
        }

        // Off-screen deletion
        if (p.y > canvas.height + 20) {
          powerUps.current.splice(pIdx, 1);
        }
      });

      // 7. ENEMIES DISPLACEMENT & TACTICAL BEHAVIORS
      spawnTimer++;
      let spawnMult = 1.0;
      if (difficulty === "Easy") spawnMult = 1.45;
      else if (difficulty === "Hard") spawnMult = 0.75;
      const spawnInterval = Math.max(30, (120 - level * 4) * spawnMult);
      
      // Do not spawn minor enemies if boss is alive
      const maxMinorEnemies = level >= 5 ? (enemiesRequiredToWin.current - 1) : enemiesRequiredToWin.current;
      if (spawnTimer >= spawnInterval && enemies.current.length < 8 && !bossSpawned.current) {
        spawnTimer = 0;
        
        // Spawn boss if required amount has been intercepted
        if (enemiesDefeated.current >= enemiesRequiredToWin.current - 1 && level >= 5 && !bossSpawned.current) {
          bossSpawned.current = true;
          spawnEnemy(level, true); // Spawn level boss
          showToast(
            isAr ? "⚠️ تحذير: خادم الهجمات المتعددة قادم! دمر الهدف!" : "⚠️ WARNING: SOVEREIGN MALWARE SERVER DETECTED!",
            isAr ? "تنبيه أمني" : "SECURITY THREAT INSURGENCY",
            "quest"
          );
        } else if (enemiesSpawnedCount.current < maxMinorEnemies) {
          spawnEnemy(level);
        }
      }

      enemies.current.forEach((e, eIdx) => {
        e.update(canvas.width);
        e.draw(ctx);

        // Enemy shooting mechanics
        if (e.shootCooldown <= 0) {
          e.shootCooldown = e.shootInterval + Math.random() * 40;
          
          if (e.type === "boss") {
            // Radial boss wave projectiles
            for (let angle = 0.2; angle < Math.PI - 0.2; angle += 0.6) {
              const bVx = Math.cos(angle) * 3.5;
              const bVy = Math.sin(angle) * 3.5;
              bullets.current.push(new Bullet(e.x, e.y + 15, bVx, bVy, true, "#ef4444"));
            }
          } else if (e.type === "bomber") {
            // Drop heavy projectile directly downwards
            bullets.current.push(new Bullet(e.x, e.y + 10, 0, 3.8, true, "#a855f7"));
          } else {
            // Simple single fire targeting down
            bullets.current.push(new Bullet(e.x, e.y + 8, 0, 4.5, true, "#f43f5e"));
          }
        }

        // Check bullet hits on enemies
        bullets.current.forEach((b, bIdx) => {
          if (!b.isEnemy) {
            const hitDist = Math.sqrt((b.x - e.x) ** 2 + (b.y - e.y) ** 2);
            const hitLimit = e.type === "boss" ? 40 : 16;
            
            if (hitDist < hitLimit) {
              // Delete bullet and subtract HP
              bullets.current.splice(bIdx, 1);
              e.hp -= 1;
              playSound("hit");

              // Spawn tiny sparks
              for (let i = 0; i < 3; i++) {
                particles.current.push(new Particle(b.x, b.y, "#22d3ee"));
              }

              // Enemy destroyed logic
              if (e.hp <= 0) {
                enemies.current.splice(eIdx, 1);
                playSound("explosion");
                enemiesDefeated.current += 1;
                setScore(prev => prev + (e.type === "boss" ? 1500 : e.type === "bomber" ? 300 : 100));

                 // Spawn lush explosion particles with high-vibrancy physical simulation
                 const partCount = e.type === "boss" ? 45 : e.type === "bomber" ? 20 : 10;
                 const pColor = e.type === "boss" ? "#f43f5e" : e.type === "bomber" ? "#a855f7" : "#ef4444";
                 
                 // Standard physical shrapnel pieces
                 for (let i = 0; i < partCount; i++) {
                   particles.current.push(new Particle(e.x, e.y, pColor, "normal"));
                 }

                 // Relativistic shockwave expansion rings (Conservation of momentum)
                 particles.current.push(new Particle(e.x, e.y, pColor, "ring"));
                 if (e.type === "boss") {
                   particles.current.push(new Particle(e.x, e.y, "#06b6d4", "ring"));
                   particles.current.push(new Particle(e.x, e.y, "#3b82f6", "ring"));
                 } else if (e.type === "bomber") {
                   particles.current.push(new Particle(e.x, e.y, "#c084fc", "ring"));
                 }

                 // Quantum physical mechanics floating expressions (Buoyancy / Thermal dissipation)
                 const formulasToSpawn = e.type === "boss" ? 4 : e.type === "bomber" ? 2 : 1;
                 const formulaColors = ["#06b6d4", "#a855f7", "#34d399", "#fbbf24"];
                 for (let i = 0; i < formulasToSpawn; i++) {
                   const colorIdx = Math.floor(Math.random() * formulaColors.length);
                   particles.current.push(new Particle(e.x, e.y, formulaColors[colorIdx], "formula"));
                 }

                // Random Powerup drop chance
                const dropChance = e.type === "boss" ? 1.0 : e.type === "bomber" ? 0.55 : 0.18;
                if (Math.random() < dropChance) {
                  const types: ("weapon" | "speed" | "shield")[] = ["weapon", "speed", "shield"];
                  const selectedType = types[Math.floor(Math.random() * types.length)];
                  powerUps.current.push(new PowerUp(e.x, e.y, selectedType));
                }

                // Level win criteria is checked holistically after the loop once all active targets are destroyed.
              }
            }
          }
        });

        // Check physical crashing with player plane (Direct collision threat)
        const crashDist = Math.sqrt((e.x - jetPos.current.x) ** 2 + (e.y - jetPos.current.y) ** 2);
        if (crashDist < (e.type === "boss" ? 45 : 18) + jetRadius) {
          triggerScreenShake(15, 25); // Intense kinetic impact vibration
          if (shieldActive) {
            // Shield absorbed the physical plane impact
            playSound("shield_down");
            setShieldHitsLeft(prev => {
              const next = prev - 3;
              if (next <= 0) {
                setShieldActive(false);
                return 0;
              }
              return next;
            });
            // bounce the enemy back slightly
            e.y -= 30;
          } else {
            // Boom! Game over
            triggerGameOver();
          }
        }

        // Delete enemy if escaped past bottom of screen
        if (e.y > canvas.height + 30) {
          enemies.current.splice(eIdx, 1);
          // Respawn another so player can still meet quota
          enemiesSpawnedCount.current = Math.max(0, enemiesSpawnedCount.current - 1);
          const maxMinorEnemies = level >= 5 ? (enemiesRequiredToWin.current - 1) : enemiesRequiredToWin.current;
          if (!bossSpawned.current && enemiesSpawnedCount.current < maxMinorEnemies) {
            spawnEnemy(level);
          }
        }
      });

      // Check Level Win criteria - All targets must be fully destroyed to end the level
      const isBossLevel = level >= 5;
      const isBossDefeated = isBossLevel && bossSpawned.current && !enemies.current.some(item => item.type === "boss");
      const isQuotaMet = enemiesDefeated.current >= enemiesRequiredToWin.current;

      if ((isBossDefeated || isQuotaMet) && enemies.current.length === 0) {
        handleLevelVictory();
      }

      // 8. ENEMY BULLET COLLISION AGAINST PLAYER (Securing the file assets)
      bullets.current.forEach((b, bIdx) => {
        if (b.isEnemy) {
          const distToPlayer = Math.sqrt((b.x - jetPos.current.x) ** 2 + (b.y - jetPos.current.y) ** 2);
          if (distToPlayer < jetRadius + 3) {
            triggerScreenShake(7, 12); // Bullet impact vibration
            // Delete bullet
            bullets.current.splice(bIdx, 1);

            if (shieldActive) {
              playSound("hit");
              setShieldHitsLeft(prev => {
                const next = prev - 1;
                if (next <= 0) {
                  setShieldActive(false);
                  return 0;
                }
                return next;
              });
              // spawn defensive green shield spark particles
              for (let i = 0; i < 5; i++) {
                particles.current.push(new Particle(b.x, b.y, "#10b981"));
              }
            } else {
              // Direct cyber penetration! Destroy interceptor
              triggerGameOver();
            }
          }
        }
      });

      // 9. PARTICLES UPDATE & DRAW
      particles.current.forEach((p, pIdx) => {
        p.update();
        p.draw(ctx);
        if (p.alpha <= 0) {
          particles.current.splice(pIdx, 1);
        }
      });

      // 10. ADVANCED HUD: RADAR TRACKER & AMMUNITION STATUS
      // A. Drawing Dynamic Ammunition HUD Bar (Bottom or Top-Left)
      const ammoX = 15;
      const ammoY = 25;
      const ammoW = 120;
      const ammoH = 7;
      
      ctx.save();
      // Draw ammunition box border
      ctx.fillStyle = "rgba(15, 23, 42, 0.6)";
      ctx.strokeStyle = "rgba(34, 211, 238, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.rect(ammoX - 5, ammoY - 15, ammoW + 10, ammoH + 25);
      ctx.fill();
      ctx.stroke();

      // Ammo Text label
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.font = "bold 8px monospace";
      ctx.textAlign = "left";
      if (isReloading.current) {
        ctx.fillStyle = "#f97316"; // Reload orange
        ctx.fillText(isAr ? `جاري الشحن: ${Math.floor(reloadProgress.current * 100)}%` : `RELOADING: ${Math.floor(reloadProgress.current * 100)}%`, ammoX, ammoY);
        
        // Reload Progress Bar
        ctx.fillStyle = "#ea580c";
        ctx.fillRect(ammoX, ammoY + 5, ammoW * reloadProgress.current, ammoH);
      } else {
        const ammoPct = currentAmmo.current / maxAmmo;
        ctx.fillStyle = ammoPct > 0.3 ? "#22d3ee" : "#ef4444";
        ctx.fillText(isAr ? `الذخيرة الكهرومغناطيسية: ${currentAmmo.current}/${maxAmmo}` : `EM_AMMO: ${currentAmmo.current}/${maxAmmo}`, ammoX, ammoY);

        // Segmented Ammunition bar (each segment is 3px wide with 1px gap)
        const totalSegments = maxAmmo;
        const segmentW = (ammoW - (totalSegments - 1)) / totalSegments;
        for (let s = 0; s < totalSegments; s++) {
          if (s < currentAmmo.current) {
            ctx.fillStyle = ammoPct > 0.3 ? "#22d3ee" : "#f43f5e";
          } else {
            ctx.fillStyle = "rgba(34, 211, 238, 0.08)";
          }
          ctx.fillRect(ammoX + s * (segmentW + 1), ammoY + 5, segmentW, ammoH);
        }
      }
      ctx.restore();

      // B. Drawing High-Tech Tactical Radar Scanner (Upper-Right Corner)
      const rCenter = { x: canvas.width - 65, y: 65 };
      const rRadius = 40;
      
      ctx.save();
      // Holographic glowing circular background
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(34, 211, 238, 0.3)";
      ctx.fillStyle = "rgba(3, 7, 18, 0.65)";
      ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rCenter.x, rCenter.y, rRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0; // reset shadow

      // Grid concentric circles
      ctx.strokeStyle = "rgba(34, 211, 238, 0.1)";
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.arc(rCenter.x, rCenter.y, rRadius * 0.66, 0, Math.PI * 2);
      ctx.arc(rCenter.x, rCenter.y, rRadius * 0.33, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]); // reset line dash

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(rCenter.x - rRadius, rCenter.y);
      ctx.lineTo(rCenter.x + rRadius, rCenter.y);
      ctx.moveTo(rCenter.x, rCenter.y - rRadius);
      ctx.lineTo(rCenter.x, rCenter.y + rRadius);
      ctx.stroke();

      // Swirling radar line
      const sweepAngle = (Date.now() / 650) % (Math.PI * 2);
      ctx.strokeStyle = "rgba(34, 211, 238, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rCenter.x, rCenter.y);
      ctx.lineTo(rCenter.x + Math.cos(sweepAngle) * rRadius, rCenter.y + Math.sin(sweepAngle) * rRadius);
      ctx.stroke();

      // Draw active enemy blips on radar
      enemies.current.forEach(e => {
        const dx = e.x - jetPos.current.x;
        const dy = e.y - jetPos.current.y;
        
        // Map playfield coordinates (700 x 400) onto radar circular radius
        // The radar represents a region of +/-350 horizontally, +/-200 vertically
        const radarX = (dx / 350) * rRadius;
        const radarY = (dy / 200) * rRadius;
        
        // Ensure within bounds of circular radar
        const distFromCenter = Math.sqrt(radarX * radarX + radarY * radarY);
        if (distFromCenter < rRadius - 2) {
          ctx.fillStyle = e.type === "boss" ? "#ef4444" : e.type === "bomber" ? "#c084fc" : "#eab308";
          ctx.beginPath();
          ctx.arc(rCenter.x + radarX, rCenter.y + radarY, e.type === "boss" ? 3.5 : 2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw player blip at the exact center (blue fighter indicator)
      ctx.fillStyle = "#60a5fa";
      ctx.beginPath();
      ctx.arc(rCenter.x, rCenter.y, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Radar Text Header
      ctx.fillStyle = "rgba(34, 211, 238, 0.65)";
      ctx.font = "bold 7px monospace";
      ctx.textAlign = "center";
      ctx.fillText(isAr ? "رادار الأهداف القريبة" : "TACTICAL_RADAR", rCenter.x, rCenter.y + rRadius + 10);
      ctx.restore();

      // 11. HUD LABELS RENDERING ON CANVAS CORNERS
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.font = "bold 8px monospace";
      ctx.textAlign = "left";
      ctx.fillText(`AIR_DRAG: 12%`, 15, canvas.height - 15);
      ctx.fillText(`THRUSTERS: ACTIVE`, 100, canvas.height - 15);
      ctx.fillText(`MALWARE_ALERT: DEFIANT`, canvas.width - 150, canvas.height - 15);

      ctx.restore(); // Restore camera shake translate offset

      gameLoopRef.current = requestAnimationFrame(gameTick);
    };

    // Begin looping
    gameLoopRef.current = requestAnimationFrame(gameTick);

    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, level, weaponLevel, engineSpeedLevel, shieldActive, shieldHitsLeft, soundEnabled]);

  const triggerGameOver = () => {
    setGameState("gameover");
    playSound("game_over");
    
    // reset multipliers to their permanent purchased levels instead of 1
    const savedWeapon = parseInt(localStorage.getItem("hagar_aero_weapon_level") || "1", 10);
    const savedEngine = parseInt(localStorage.getItem("hagar_aero_engine_speed_level") || "1", 10);
    setWeaponLevel(savedWeapon);
    setEngineSpeedLevel(savedEngine);
  };

  // Drag handlers for mouse & touch controls (Super clean physical glide control)
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDragging.current = true;
    updateJetPositionWithPointer(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDragging.current || gameState !== "playing") return;
    updateJetPositionWithPointer(e);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const updateJetPositionWithPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const targetX = (e.clientX - rect.left) * scaleX;
    const targetY = (e.clientY - rect.top) * scaleY;

    // smooth linear interpolation velocity towards pointer location
    const dx = targetX - jetPos.current.x;
    const dy = targetY - jetPos.current.y;
    
    // Apply gradual acceleration physics
    jetVel.current.x += dx * 0.18;
    jetVel.current.y += dy * 0.18;
  };

  return (
    <div className="bg-slate-950/70 border border-slate-900 rounded-3xl p-5 md:p-6 backdrop-blur-md relative overflow-hidden text-slate-100" id="aero-physics-root">
      {/* TRANSACTION SAFETY CONFIRMATION MODAL */}
      {pendingPurchase && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 max-w-md w-full relative shadow-[0_0_50px_rgba(6,182,212,0.15)] overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Ambient decorative glowing field */}
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Top scanning laser animation line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse" />

            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20">
                  <ShieldAlert className="w-5 h-5 animate-pulse" />
                </div>
                <h3 className="text-sm font-bold text-white tracking-wide">
                  {isAr ? pendingPurchase.titleAr : pendingPurchase.titleEn}
                </h3>
              </div>
              <button 
                onClick={() => setPendingPurchase(null)}
                className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content body */}
            <div className="space-y-4">
              <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-3.5 space-y-2">
                <p className={`text-xs text-slate-300 leading-relaxed ${isAr ? "text-right" : "text-left"}`}>
                  {isAr ? pendingPurchase.descriptionAr : pendingPurchase.descriptionEn}
                </p>

                {/* Simulated Ledger & Encrypted Transaction Verification */}
                <div className="border-t border-slate-900/60 pt-2.5 space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>{isAr ? "بروتوكول المعاملة:" : "TRANSACTION METHOD:"}</span>
                    <span className="text-cyan-400 font-bold uppercase">SHA256_SECURE_BLOCK</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>{isAr ? "القيمة المخصومة:" : "BOUNTY VALUE:"}</span>
                    <span className="text-emerald-400 font-bold">${pendingPurchase.cost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-slate-600 truncate">
                    <span>HASH:</span>
                    <span className="max-w-[200px] truncate">0x7f9a8b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a</span>
                  </div>
                </div>
              </div>

              {/* Physics Formula Context Footer */}
              <div className="bg-cyan-950/20 border border-cyan-500/10 rounded-lg px-3 py-2 text-[10px] text-cyan-400/90 font-mono flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className={isAr ? "text-right w-full" : "text-left w-full"}>
                  {isAr ? pendingPurchase.physicsAr : pendingPurchase.physicsEn}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setPendingPurchase(null)}
                  className="flex-1 py-2 px-4 bg-slate-950 hover:bg-slate-900 text-slate-300 border border-slate-800 rounded-xl font-mono text-xs font-semibold hover:text-white transition-all active:scale-95 cursor-pointer"
                >
                  {isAr ? "إلغاء المعاملة ✕" : "Abort Upgrade ✕"}
                </button>
                <button
                  onClick={pendingPurchase.action}
                  className="flex-1 py-2 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-mono text-xs font-black shadow-lg shadow-cyan-500/20 transition-all active:scale-95 cursor-pointer"
                >
                  {isAr ? "تأكيد المعاملة ✓" : "Authorize Buy ✓"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Decorative cyber laser beam backdrop */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/35 to-transparent" />
      <div className="absolute top-12 -right-12 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-4 mb-5">
        <div className={isRtl ? "text-right w-full md:w-auto" : "text-left w-full md:w-auto"}>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-cyan-950 rounded-lg text-cyan-400">
              <Rocket className="w-5 h-5 animate-pulse" />
            </div>
            <h3 className="text-md font-display font-bold text-white tracking-wide">
              {t.title}
            </h3>
            <span className="bg-red-500/10 border border-red-500/20 text-red-400 text-[9px] font-mono px-2 py-0.5 rounded-full font-bold">
              SYS_SECURE: ENCRYPTED
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            {t.desc}
          </p>
        </div>

        {/* STATS COLUMN */}
        <div className="flex items-center gap-3 shrink-0 w-full md:w-auto justify-end">
          <div className="bg-slate-900/60 border border-slate-800 px-3 py-1 rounded-xl flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <div className="leading-none text-left">
              <span className="text-[9px] text-slate-500 font-mono block">HIGH SCORE</span>
              <span className="text-xs font-mono font-extrabold text-amber-400">{highScore}</span>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 px-3 py-1 rounded-xl flex items-center gap-2">
            <Coins className="w-4 h-4 text-emerald-400 animate-spin-slow" />
            <div className="leading-none text-left">
              <span className="text-[9px] text-slate-500 font-mono block">BOUNTY</span>
              <span className="text-xs font-mono font-extrabold text-emerald-400">${getLevelReward(level)}</span>
            </div>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${soundEnabled ? "bg-slate-900/60 border-slate-800 text-cyan-400" : "bg-red-950/20 border-red-950/40 text-red-400"}`}
            title="Toggle Audio"
          >
            <Volume2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              const nextVal = !musicEnabled;
              setMusicEnabled(nextVal);
              localStorage.setItem("hagar_aero_music_enabled", nextVal.toString());
            }}
            className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold ${
              musicEnabled ? "bg-cyan-950/50 border-cyan-500 text-cyan-400" : "bg-red-950/20 border-red-950/40 text-red-400"
            }`}
            title={isAr ? "تشغيل/إيقاف الموسيقى التصويرية" : "Toggle Soundtrack"}
          >
            <span className={musicEnabled && !isPaused && gameState === "playing" ? "animate-bounce" : ""}>🎵</span>
            <span className="hidden sm:inline font-mono text-[10px]">
              {isAr ? "موسيقى" : "MUSIC"}
            </span>
          </button>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* PLAYFIELD (8 COLS) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div 
            style={{
              transform: isShaking ? `translate(${(Math.random() - 0.5) * 8}px, ${(Math.random() - 0.5) * 8}px) rotate(${(Math.random() - 0.5) * 0.4}deg)` : "none",
              transition: isShaking ? "none" : "transform 0.1s ease-out"
            }}
            className="relative bg-slate-950 rounded-2xl border border-slate-900/85 overflow-hidden aspect-[7/4] w-full shadow-2xl"
          >
            <canvas
              ref={canvasRef}
              width={700}
              height={400}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full h-full block touch-none cursor-crosshair"
            />

            {/* PAUSE CONTROL TOGGLE BUTTON */}
            {gameState === "playing" && (
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="absolute top-3 left-3 px-3 py-1.5 bg-slate-900/95 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white rounded-xl text-[10px] font-mono tracking-wider flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer z-30 shadow-lg backdrop-blur-md"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3 h-3 text-cyan-400 animate-pulse" />
                    <span>{isAr ? "استئناف اللعب" : "RESUME PLAY"}</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 text-yellow-400" />
                    <span>{isAr ? "إيقاف مؤقت" : "PAUSE"}</span>
                  </>
                )}
              </button>
            )}

            {/* PAUSE STATUS FULL STATISTICS OVERLAY */}
            {gameState === "playing" && isPaused && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-20 animate-fade-in">
                <div className="w-14 h-14 bg-yellow-500/10 border border-yellow-500/35 rounded-full flex items-center justify-center text-yellow-400 text-2xl animate-pulse mb-2">
                  ⏸️
                </div>
                
                <div className="space-y-1 mb-4">
                  <span className="text-[10px] font-mono text-yellow-400 tracking-widest font-extrabold block">TACTICAL SIMULATION PAUSED</span>
                  <h4 className="text-md font-display font-black text-white uppercase tracking-wider">
                    {isAr ? "المحاكاة موقوفة مؤقتاً" : "FLIGHT INTERCEPTION SUSPENDED"}
                  </h4>
                  <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                    {isAr 
                      ? "تم تعليق القوانين الفيزيائية ومحرك الدفع لحظر تسريب الملفات مؤقتاً." 
                      : "Physics models and thrusters frozen. Secure firewall remains fully operational."}
                  </p>
                </div>

                {/* Futurist Round Statistics Deck */}
                <div className="w-full max-w-md bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 mb-5 space-y-3 text-left">
                  <div className="text-[10px] font-mono text-cyan-400 font-bold border-b border-slate-800 pb-1.5 flex justify-between">
                    <span>{isAr ? "إحصائيات الجولة الحالية" : "CURRENT MISSION TELEMETRY"}</span>
                    <span>v1.02_SECURE</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900">
                      <span className="text-[9px] text-slate-500 font-mono block">{isAr ? "النقاط المحققة" : "SCORE ACCUMULATED"}</span>
                      <span className="text-sm font-mono font-bold text-cyan-400">{score}</span>
                    </div>

                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900">
                      <span className="text-[9px] text-slate-500 font-mono block">{isAr ? "المستوى الحالي" : "SECURITY LEVEL"}</span>
                      <span className="text-sm font-mono font-bold text-cyan-400">{level} / 25</span>
                    </div>

                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900">
                      <span className="text-[9px] text-slate-500 font-mono block">{isAr ? "الأهداف المدمرة" : "MALWARE INTERCEPTED"}</span>
                      <span className="text-sm font-mono font-bold text-emerald-400">{enemiesDefeated.current} / {enemiesRequiredToWin.current}</span>
                    </div>

                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900">
                      <span className="text-[9px] text-slate-500 font-mono block">{isAr ? "حالة الذخيرة" : "WEAPON AMMUNITION"}</span>
                      <span className="text-sm font-mono font-bold text-amber-400">
                        {currentAmmo.current} / {maxAmmo} {isReloading.current && " (RELOADING)"}
                      </span>
                    </div>

                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900 col-span-2">
                      <span className="text-[9px] text-slate-500 font-mono block">{isAr ? "قوة التشفير والدروع" : "FIREWALL SHIELD INTEGRITY"}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 bg-slate-900 h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all ${shieldActive ? "bg-emerald-500" : "bg-red-500"}`} 
                            style={{ width: shieldActive ? `${Math.min(100, (shieldHitsLeft / 8) * 100)}%` : "0%" }}
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400">
                          {shieldActive ? `${shieldHitsLeft} HP` : "OFFLINE"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-display font-black text-xs uppercase tracking-widest rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Play className="w-4 h-4 text-slate-950 fill-slate-950" />
                    <span>{isAr ? "استئناف المحاكاة" : "RESUME PROCESS"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* RADAR TARGET SWEEP GRID EFFECT */}
            <div className="absolute inset-0 bg-radial-sweep pointer-events-none opacity-20" />

            {/* MENU STATE OVERLAY */}
            {gameState === "menu" && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-5 animate-fade-in">
                <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/30 rounded-full flex items-center justify-center text-cyan-400 text-3xl animate-bounce">
                  🚀
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-cyan-400 tracking-widest font-extrabold block">TACTICAL FLIGHT INTERCEPT</span>
                  <h4 className="text-lg font-display font-black text-white uppercase tracking-widest">
                    {t.title}
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    {isAr 
                      ? `أكمل مستويات الحماية من 1 إلى 25 لتصفية برمجيات التخريب. الجائزة $5 لكل مستوى، والمستويات الكبرى (5، 10، 15، 20) تعطي $20!`
                      : `Engage threats across levels 1 to 25. Complete standard sweeps for $5 or major secure milestones (5, 10, 15, 20) for $20.`}
                  </p>
                </div>
                
                <div className="flex flex-col items-center gap-3">
                  <button
                    onClick={startGame}
                    className="px-8 py-3 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 hover:opacity-95 text-slate-950 font-display font-black text-xs uppercase tracking-widest rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>{t.play}</span>
                  </button>
                  
                  <button
                    onClick={() => openCardDesigner("menu")}
                    className="px-5 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-white font-display font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isAr ? "مصمم صور وبطاقات الطائرات 🎨" : "Aero Card & AI Image Designer 🎨"}</span>
                  </button>
                  
                  <span className="text-[10px] text-slate-500 font-mono">SECURE INTERCEPTOR READY v1.02</span>
                </div>
              </div>
            )}

            {/* LEVEL COMPLETED STATE OVERLAY */}
            {gameState === "levelcompleted" && (
              <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-5 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 text-3xl animate-bounce">
                  🎉
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-emerald-400 tracking-widest font-extrabold block">SWEEP CRITERIA MET</span>
                  <h4 className="text-lg font-display font-black text-white uppercase tracking-widest">
                    {t.levelCompleteTitle}
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    {t.levelCompleteDesc(level, getLevelReward(level))}
                  </p>
                </div>

                <div className="bg-slate-900/80 px-4 py-2.5 border border-slate-800 rounded-2xl inline-flex items-center gap-2 animate-pulse">
                  <Coins className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono text-slate-300">
                    {isAr ? "الجائزة المودعة بالمحفظة:" : "Simulated Bounty Deposited:"} 
                    <strong className="text-emerald-400 ml-1">+${getLevelReward(level).toFixed(2)}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={startGame}
                    className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-black text-xs uppercase tracking-widest rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{t.claimBounty}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => openCardDesigner("complete")}
                    className="px-5 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-white font-display font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    <span>{isAr ? "بطاقة الإنجاز بالذكاء الاصطناعي 🎨" : "Achievement Card 🎨"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* GAME OVER STATE OVERLAY */}
            {gameState === "gameover" && (
              <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-5 animate-fade-in">
                <div className="w-16 h-16 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center text-rose-400 text-3xl animate-pulse">
                  💥
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-rose-400 tracking-widest font-extrabold block">DESTRUCTION CRITICAL</span>
                  <h4 className="text-lg font-display font-black text-rose-400 uppercase tracking-widest">
                    {t.gameOverTitle}
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    {t.gameOverDesc}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={startGame}
                    className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-rose-950/40 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.restartBtn}</span>
                  </button>

                  <button
                    onClick={() => openCardDesigner("gameover")}
                    className="px-5 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-white font-display font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    <span>{isAr ? "بطاقة النتيجة وصور AI 🎨" : "AI Score & Card Designer 🎨"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* GRAND VICTORY (Completed Level 25!) */}
            {gameState === "victory" && (
              <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-5 animate-fade-in">
                <div className="w-20 h-20 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center text-amber-400 text-4xl animate-spin-slow">
                  👑
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-amber-400 tracking-widest font-extrabold block">ULTIMATE SECURE DEFENDER</span>
                  <h4 className="text-xl font-display font-black text-amber-400 uppercase tracking-widest">
                    {isAr ? "تهانينا! تم تأمين الفضاء الجوي بالكامل 👑" : "GRAND SECURE MASTERY ARCHIVED 👑"}
                  </h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    {isAr 
                      ? "رائع! لقد تغلبت على كافة المستويات من 1 إلى 25 ودمرت خادم التهديد النهائي! تم تأمين كافة ملفات وبيانات المستخدمين بنجاح."
                      : "Unbelievable! You have successfully intercepted all 25 aerospace threats, shielding user databases and files."}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => { setLevel(1); setGameState("menu"); }}
                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer"
                  >
                    {isAr ? "إعادة بدء اللعبة من البداية" : "RESET ALL TO LEVEL 1"}
                  </button>

                  <button
                    onClick={() => openCardDesigner("victory")}
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 hover:opacity-95 text-slate-950 font-display font-bold text-xs rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                    <span>{isAr ? "بطاقة النصر وصور AI 🎨" : "Grand Victory Card 🎨"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* INTERACTIVE HANGAR UPGRADE SHOP */}
          <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 space-y-4 relative overflow-hidden mt-4">
            {/* Ambient glass blur decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
                  <Coins className="w-4 h-4 animate-bounce" />
                </div>
                <div className={isRtl ? "text-right w-full" : "text-left w-full"}>
                  <h4 className="text-sm font-bold text-white tracking-wide">
                    {isAr ? "الهنقر الفيزيائي والترقيات الدائمة 🛠️" : "Aerodynamic Hangar & Permanent Upgrades 🛠️"}
                  </h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">
                    {isAr ? "أنفق أرباح التصفية لتغيير قوانين الدفع والضرب" : "Spend level bounty to bypass friction & augment velocity"}
                  </span>
                </div>
              </div>
              
              {/* Wallet display directly inside the shop */}
              <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2 self-stretch sm:self-auto justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">
                    {isAr ? "الرصيد المتاح" : "SECURE LEDGER"}
                  </span>
                </div>
                <span className="text-sm font-mono font-bold text-emerald-400">${walletBalance.toFixed(2)}</span>
              </div>
            </div>

            {/* Shop items grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              
              {/* ITEM 1: Electromagnet Gun Upgrade */}
              <div className="bg-slate-900/40 border border-slate-900 hover:border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-3 transition-all relative">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start">
                    <span className="p-1.5 bg-cyan-950/50 rounded-lg text-cyan-400 border border-cyan-900/50">
                      <Zap className="w-4 h-4" />
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/30 border border-cyan-950 px-1.5 py-0.5 rounded-md">
                      {isAr ? `مستوى ${weaponLevel}/5` : `Lv. ${weaponLevel}/5`}
                    </span>
                  </div>
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <h5 className="text-xs font-bold text-slate-200">
                      {isAr ? "مدافع الليزر الكهرومغناطيسية" : "Electromagnet Laser"}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-normal mt-1">
                      {isAr 
                        ? "زيادة عدد المقذوفات المتوازية باستخدام تراكب الأشعة." 
                        : "Increases simultaneous laser fire lanes using photon superposition."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1 border-t border-slate-950">
                  {/* Progress dots */}
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div 
                        key={lvl} 
                        className={`h-1.5 flex-1 rounded-full ${
                          weaponLevel >= lvl ? "bg-cyan-400 shadow-sm shadow-cyan-400/50" : "bg-slate-950"
                        }`} 
                      />
                    ))}
                  </div>
                  
                  {/* Buy Button */}
                  {weaponLevel >= 5 ? (
                    <div className="w-full py-1.5 bg-slate-950 text-slate-500 font-mono text-[10px] text-center rounded-lg border border-slate-900 font-bold">
                      {isAr ? "مستوى أقصى ✓" : "MAX POWER ✓"}
                    </div>
                  ) : (
                    <button
                      onClick={buyWeaponUpgrade}
                      className={`w-full py-1.5 font-mono text-[10px] text-center rounded-lg border transition-all cursor-pointer font-bold ${
                        walletBalance >= [0, 0, 15, 30, 55, 90][weaponLevel + 1]
                          ? "bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border-cyan-500/30 active:scale-95"
                          : "bg-slate-900/50 text-slate-500 border-slate-950 hover:bg-slate-900 cursor-pointer"
                      }`}
                    >
                      {isAr ? `ترقية: $${[0, 0, 15, 30, 55, 90][weaponLevel + 1]}` : `Upgrade: $${[0, 0, 15, 30, 55, 90][weaponLevel + 1]}`}
                    </button>
                  )}
                </div>
              </div>

              {/* ITEM 2: Inertial Thruster Tuning */}
              <div className="bg-slate-900/40 border border-slate-900 hover:border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-3 transition-all relative">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start">
                    <span className="p-1.5 bg-amber-950/50 rounded-lg text-amber-400 border border-amber-900/50">
                      <Rocket className="w-4 h-4" />
                    </span>
                    <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-950/30 border border-amber-950 px-1.5 py-0.5 rounded-md">
                      {isAr ? `مستوى ${engineSpeedLevel}/5` : `Lv. ${engineSpeedLevel}/5`}
                    </span>
                  </div>
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <h5 className="text-xs font-bold text-slate-200">
                      {isAr ? "دفع القصور الذاتي للمحرك" : "Inertial Engine Thruster"}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-normal mt-1">
                      {isAr 
                        ? "تعديل معامل تدافع القوة لنيوتن لتقليص الانزلاق والتحليق بسلاسة." 
                        : "Enhances force coefficients to counter drag and accelerate swiftly."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1 border-t border-slate-950">
                  {/* Progress dots */}
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div 
                        key={lvl} 
                        className={`h-1.5 flex-1 rounded-full ${
                          engineSpeedLevel >= lvl ? "bg-amber-400 shadow-sm shadow-amber-400/50" : "bg-slate-950"
                        }`} 
                      />
                    ))}
                  </div>
                  
                  {/* Buy Button */}
                  {engineSpeedLevel >= 5 ? (
                    <div className="w-full py-1.5 bg-slate-950 text-slate-500 font-mono text-[10px] text-center rounded-lg border border-slate-900 font-bold">
                      {isAr ? "مستوى أقصى ✓" : "MAX SPEED ✓"}
                    </div>
                  ) : (
                    <button
                      onClick={buyEngineSpeedUpgrade}
                      className={`w-full py-1.5 font-mono text-[10px] text-center rounded-lg border transition-all cursor-pointer font-bold ${
                        walletBalance >= [0, 0, 10, 20, 40, 70][engineSpeedLevel + 1]
                          ? "bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border-amber-500/30 active:scale-95"
                          : "bg-slate-900/50 text-slate-500 border-slate-950 hover:bg-slate-900 cursor-pointer"
                      }`}
                    >
                      {isAr ? `ترقية: $${[0, 0, 10, 20, 40, 70][engineSpeedLevel + 1]}` : `Upgrade: $${[0, 0, 10, 20, 40, 70][engineSpeedLevel + 1]}`}
                    </button>
                  )}
                </div>
              </div>

              {/* ITEM 3: Firewall Shield Supercharger */}
              <div className="bg-slate-900/40 border border-slate-900 hover:border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-3 transition-all relative">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start">
                    <span className="p-1.5 bg-emerald-950/50 rounded-lg text-emerald-400 border border-emerald-900/50">
                      <Shield className="w-4 h-4" />
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                      shieldActive ? "bg-emerald-950/60 text-emerald-400 border border-emerald-900/30" : "bg-slate-950 text-slate-500"
                    }`}>
                      {shieldActive ? `${shieldHitsLeft}/5 HP` : (isAr ? "معطل" : "Offline")}
                    </span>
                  </div>
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <h5 className="text-xs font-bold text-slate-200">
                      {isAr ? "درع التخميد الكهرومغناطيسي" : "Firewall Shield Cells"}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-normal mt-1">
                      {isAr 
                        ? "شحن طاقة الدرع بـ +1 HP لامتصاص الاصطدامات الفيزيائية الصعبة." 
                        : "Charges active shield matrix by +1 HP to withstand physical impacts."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1 border-t border-slate-950">
                  {/* Progress dots */}
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <div 
                        key={lvl} 
                        className={`h-1.5 flex-1 rounded-full ${
                          shieldHitsLeft >= lvl ? "bg-emerald-400 shadow-sm shadow-emerald-400/50" : "bg-slate-950"
                        }`} 
                      />
                    ))}
                  </div>
                  
                  {/* Buy Button */}
                  {shieldHitsLeft >= 5 ? (
                    <div className="w-full py-1.5 bg-slate-950 text-slate-500 font-mono text-[10px] text-center rounded-lg border border-slate-900 font-bold">
                      {isAr ? "مشحون بالكامل ✓" : "FULLY CHARGED ✓"}
                    </div>
                  ) : (
                    <button
                      onClick={buyShieldPoint}
                      className={`w-full py-1.5 font-mono text-[10px] text-center rounded-lg border transition-all cursor-pointer font-bold ${
                        walletBalance >= 5
                          ? "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30 active:scale-95"
                          : "bg-slate-900/50 text-slate-500 border-slate-950 hover:bg-slate-900 cursor-pointer"
                      }`}
                    >
                      {isAr ? `شحن +1: $5` : `Charge +1: $5`}
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Scientific formulas in watermarks simulating physics environment */}
            <div className="flex justify-between items-center text-[9px] text-slate-600 font-mono border-t border-slate-900/60 pt-2">
              <span>{"F_net = m * a  |  p = m * v"}</span>
              <span>{"E_k = 0.5 * m * v²"}</span>
              <span>{"Planck: ΔE * Δt ≥ ℏ/2"}</span>
            </div>
          </div>

          {/* PLAY CONTROL GUIDELINES HELPER */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-xl p-3 flex items-start gap-3 text-[11px] text-slate-400">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div className={isRtl ? "text-right" : "text-left"}>
              <span className="font-bold text-slate-300 block mb-0.5">
                {t.controlsHeader}
              </span>
              <span>
                {t.controlsBody}
              </span>
            </div>
          </div>
        </div>

        {/* CONTROLS & LEVEL SELECTOR SIDEBAR (4 COLS) */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-5 bg-slate-950/45 p-4 rounded-2xl border border-slate-900">
          
          {/* LEVEL DETAILS & PROGRESSION */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[9px] text-cyan-400 font-mono uppercase tracking-widest block font-bold">
                {t.level} {level} / 25
              </span>
              <h4 className="text-md font-bold text-white flex items-center gap-1.5">
                {isAr ? `تصفية التهديد: المستوى ${level}` : `SWEEP THREAT VECTOR: LV. ${level}`}
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold shrink-0 ${
                  level >= 20 ? "bg-red-950/80 text-red-400 border border-red-900/60" :
                  level >= 10 ? "bg-amber-950/80 text-amber-400 border border-amber-900/60" :
                  "bg-emerald-950/80 text-emerald-400 border border-emerald-900/60"
                }`}>
                  {level >= 20 ? "CRITICAL" : level >= 10 ? "SEVERE" : "MODERATE"}
                </span>
              </h4>
            </div>

            {/* ENEMY SENSOR PROGRESS METER */}
            {gameState === "playing" && (
              <div className="space-y-1 text-left">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-slate-500 uppercase">{t.progressLabel}:</span>
                  <span className="text-cyan-400 font-bold">
                    {enemiesDefeated.current} / {enemiesRequiredToWin.current}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-300"
                    style={{ width: `${Math.min(100, (enemiesDefeated.current / enemiesRequiredToWin.current) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* LIVE DATA DECK (UPGRADES STATS) */}
            <div className="bg-slate-900/50 border border-slate-900/80 rounded-xl p-3.5 space-y-3">
              <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase block font-bold">
                {isAr ? "معايرة أنظمة المقاتلة:" : "FIGHTER CALIBRATION MODULES:"}
              </span>
              
              {/* WEAPON UPGRADE LEVEL */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{t.weaponLabel}</span>
                </span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((idx) => (
                    <div 
                      key={idx}
                      className={`w-3.5 h-1.5 rounded-full ${
                        weaponLevel >= idx ? "bg-cyan-400 shadow-sm shadow-cyan-400" : "bg-slate-800"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* ENGINE SPEED UPGRADE LEVEL */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Rocket className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t.speedLabel}</span>
                </span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((idx) => (
                    <div 
                      key={idx}
                      className={`w-3.5 h-1.5 rounded-full ${
                        engineSpeedLevel >= idx ? "bg-amber-500 shadow-sm shadow-amber-500" : "bg-slate-800"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* SHIELD STATUS */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.shieldLabel}</span>
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                  shieldActive ? "bg-emerald-950 text-emerald-400 border border-emerald-900/50 animate-pulse" : "bg-slate-900 text-slate-500"
                }`}>
                  {shieldActive ? `${t.activeLabel} (${shieldHitsLeft}HP)` : t.inactiveLabel}
                </span>
              </div>
            </div>

            {/* COMPLETE GRID OF 25 LEVELS (With locked / unlocked states) */}
            <div className="border-t border-slate-900 pt-3 space-y-2">
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block font-bold text-left">
                {isAr ? "تحديد إحداثيات المستوى (1 - 25):" : "CHOOSE LEVEL VECTORS (1 - 25):"}
              </span>
              
              <div className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: 25 }).map((_, idx) => {
                  const num = idx + 1;
                  const isLocked = num > level;
                  const isCompleted = num < level;
                  const isCurrent = num === level;
                  
                  return (
                    <button
                      key={num}
                      disabled={isLocked || gameState === "playing"}
                      onClick={() => {
                        setLevel(num);
                        initLevel(num);
                        setGameState("menu");
                      }}
                      className={`py-2 rounded-lg border text-xs font-mono font-bold transition-all relative ${
                        isCurrent 
                          ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-950/50" 
                          : isCompleted 
                          ? "bg-emerald-950/30 border-emerald-900/60 text-emerald-400 hover:bg-emerald-950/50" 
                          : isLocked 
                          ? "bg-slate-950/20 border-slate-900 text-slate-700 cursor-not-allowed" 
                          : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                      title={isLocked ? "Level Locked" : `Select Level ${num}`}
                    >
                      {num}
                      {/* Payout Tag details */}
                      <span className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${
                        [5, 10, 15, 20].includes(num) ? "bg-amber-400 animate-pulse" : "bg-emerald-400"
                      }`} title={[5, 10, 15, 20].includes(num) ? "$20 Milestone" : "$5 Bounty"} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS FOOTER */}
          <div className="space-y-2 border-t border-slate-900 pt-4">
            {gameState !== "playing" ? (
              <button
                onClick={startGame}
                className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:opacity-95 text-slate-950 font-display font-black text-xs uppercase tracking-widest rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Rocket className="w-4 h-4 text-slate-950" />
                <span>{isAr ? "بدء الإقلاع وتأمين المجال الجوي" : "LAUNCH SECURE FIGHTER"}</span>
              </button>
            ) : (
              <button
                onClick={triggerGameOver}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-rose-400 font-mono font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-800 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isAr ? "إلغاء الرحلة وإعادة المعايرة" : "ABORT FLIGHT INTERCEPT"}</span>
              </button>
            )}
          </div>

          {/* Dynamic Card Designer Modal Overlap */}
          {showCardDesigner && (
            <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 overflow-y-auto flex items-center justify-center p-4 md:p-6 animate-fade-in">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl p-5 md:p-7 relative shadow-2xl space-y-4">
                <button
                  onClick={() => setShowCardDesigner(false)}
                  className="absolute top-4 right-4 p-2 bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer z-10 border border-slate-700/50"
                  title={isAr ? "إغلاق المصمم" : "Close Designer"}
                >
                  <X className="w-5 h-5" />
                </button>
                
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span>{isAr ? "مصمم بطاقات فضاء حِجر الكوني الذكي 🎨" : "Hagar Cosmic Card & AI Image Designer 🎨"}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isAr 
                      ? "قم بتعديل وتخصيص بطاقة إنجازك الفخمة وتوليد خلفية بالذكاء الاصطناعي بنقرة واحدة!" 
                      : "Customize your magnificent achievement card and generate high-fidelity AI backdrops in real-time!"}
                  </p>
                </div>
                
                <div className="max-h-[70vh] overflow-y-auto rounded-2xl bg-slate-950/40 p-1 border border-slate-800/60">
                  <CreativeCardDesigner 
                    lang={lang === "ar" ? "ar" : "en"} 
                    initialText={cardDesignerText} 
                    initialImagePrompt={cardDesignerPrompt} 
                  />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
