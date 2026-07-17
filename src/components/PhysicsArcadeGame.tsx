import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  RotateCcw, 
  HelpCircle, 
  Trophy, 
  Coins, 
  Flame, 
  AlertTriangle,
  Compass,
  Sparkles,
  ChevronRight,
  RefreshCw,
  Orbit,
  Volume2,
  Rocket
} from "lucide-react";
import { showToast } from "./ToastNotification";
import { logWalletTransaction } from "../types";
import { AeroPhysicsGame } from "./AeroPhysicsGame";
import { CosmicCadetTraining } from "./CosmicCadetTraining";
import { syncLeaderboardEntry, fetchGlobalLeaderboard, ArcadeLeaderboardEntry } from "../lib/arcadeLeaderboard";
import { auth, googleSignIn } from "../lib/firebaseAuth";
import { onAuthStateChanged } from "firebase/auth";

interface PhysicsArcadeGameProps {
  lang: "en" | "ar" | "ku_ba" | "ku_so";
  onProgressSaved?: () => void;
}

interface Level {
  id: number;
  nameEn: string;
  nameAr: string;
  nameKu: string;
  descriptionEn: string;
  descriptionAr: string;
  descriptionKu: string;
  targetX: number;
  targetY: number;
  targetMass: number;
  targetCharge: number; // positive or negative
  obstacles: Obstacle[];
  reward: number;
  difficulty: "Easy" | "Medium" | "Hard" | "Quantum";
}

interface Obstacle {
  type: "black_hole" | "dark_matter" | "asteroid";
  x: number;
  y: number;
  radius: number;
  mass?: number;
  pullStrength?: number;
}

const LEVELS: Level[] = [
  {
    id: 1,
    nameEn: "Orbit Introduction",
    nameAr: "مدخل المدارات الفلكية",
    nameKu: "دهسپێکا خولگەهێن فەلەکی",
    descriptionEn: "Launch your proton to hit the gravity well of the quantum target. Adjust velocity and angle.",
    descriptionAr: "أطلق البروتون الخاص بك ليصطدم ببئر جاذبية الهدف الكمي. اضبط السرعة والزاوية المناسبة.",
    descriptionKu: "پرۆتۆنا خۆ بهاڤێژە داکو ل بیرا کێشکرنا نیشانا کوانتەم بدەی. لەزاتی و گۆشێ ڕێکبێخە.",
    targetX: 550,
    targetY: 200,
    targetMass: 600,
    targetCharge: 1,
    obstacles: [],
    reward: 5.00,
    difficulty: "Easy"
  },
  {
    id: 2,
    nameEn: "The Cosmic Abyss",
    nameAr: "الهاوية الكونية",
    nameKu: "کویرا گەردوونی",
    descriptionEn: "A supermassive Black Hole is pulling everything in. Curve your trajectory around its threat vector!",
    descriptionAr: "ثقب أسود هائل الكتلة يسحب كل شيء. قم بحني مسار بروتونك حول ناقل التهديد لتجنبه!",
    descriptionKu: "کونەکا ڕەش یا گران کێشکرنێ هەمی تشتان دکێشیتە خۆ. ڕێڕەوێ خۆ دوربکە ژ مەترسیا وێ!",
    targetX: 580,
    targetY: 120,
    targetMass: 550,
    targetCharge: 1,
    obstacles: [
      {
        type: "black_hole",
        x: 350,
        y: 200,
        radius: 25,
        mass: 1400,
        pullStrength: 1.5
      }
    ],
    reward: 10.00,
    difficulty: "Medium"
  },
  {
    id: 3,
    nameEn: "Binary Charge Fields",
    nameAr: "الحقول الشحنية الثنائية",
    nameKu: "حەقلێن بارگەیا دوقۆلی",
    descriptionEn: "The target has an opposite charge. Flip your polarization to experience electrostatic attraction or repulsion!",
    descriptionAr: "الهدف يحمل شحنة معاكسة. غيّر استقطاب البروتون لتشعر بقوة الجذب الكهرومغناطيسي أو التنافر!",
    descriptionKu: "نیشانێ بارگەیەکا بەروڤاژ هەیە. جەمسەرگیریا پرۆتۆنێ بگوهۆڕە داکو کێشکرن یان پالدانێ ببینی!",
    targetX: 540,
    targetY: 280,
    targetMass: 400,
    targetCharge: -1.5,
    obstacles: [
      {
        type: "asteroid",
        x: 320,
        y: 150,
        radius: 20,
        mass: 200
      },
      {
        type: "asteroid",
        x: 380,
        y: 350,
        radius: 20,
        mass: 200
      }
    ],
    reward: 15.00,
    difficulty: "Hard"
  },
  {
    id: 4,
    nameEn: "Spacetime Slingshot",
    nameAr: "مقلاع الزمكان",
    nameKu: "قۆچەقانا کات-جهی",
    descriptionEn: "Use the gravity of multiple celestial bodies to slingshot into the target in a chaotic multi-body system.",
    descriptionAr: "استخدم جاذبية الأجرام السماوية المتعددة لصنع مقلاع جاذبي يطلقك نحو الهدف في نظام فوضوي متعدد الأجسام.",
    descriptionKu: "کێشکرنا چەندین تەقنێن گەردوونی بكاربینە وەك قۆچەقان داکو بگەهیە نیشانێ د سیستەمەکێ ئالۆز دا.",
    targetX: 600,
    targetY: 200,
    targetMass: 800,
    targetCharge: 1.2,
    obstacles: [
      {
        type: "black_hole",
        x: 300,
        y: 120,
        radius: 20,
        mass: 1200,
        pullStrength: 1.3
      },
      {
        type: "dark_matter",
        x: 450,
        y: 300,
        radius: 35,
        pullStrength: 0.4
      }
    ],
    reward: 25.00,
    difficulty: "Quantum"
  }
];

// Particle class for beautiful orbit game physics-based quantum explosions
class OrbitParticle {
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
      this.radius = 4;
      this.maxRadius = Math.random() * 40 + 30;
      this.growthRate = Math.random() * 3 + 2;
      this.decay = 0.03;
      this.vx = 0;
      this.vy = 0;
      this.size = 0;
    } else if (type === "formula") {
      this.isFormula = true;
      const formulas = [
        "F_g = G·Mm/r²", "F_e = ke·q₁q₂/r²", "ΔE · Δt ≥ ℏ/2", "F_net = m·a", "L = r × p",
        "E_p = -G·Mm/r", "v = d/dt", "a = dv/dt", "r_g = 2GM/c²", "T_rev = 2π√(r³/GM)"
      ];
      this.formulaText = formulas[Math.floor(Math.random() * formulas.length)];
      this.vx = (Math.random() - 0.5) * 1.5;
      this.vy = -Math.random() * 1.0 - 0.5;
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 2 + 10;
    } else {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3.5 + 1.0;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.decay = Math.random() * 0.02 + 0.015;
      this.size = Math.random() * 3 + 1.2;
    }
  }

  update() {
    if (this.isRing) {
      this.radius += this.growthRate;
      this.alpha -= this.decay;
    } else if (this.isFormula) {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    } else {
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.97;
      this.vy *= 0.97;
      this.alpha -= this.decay;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);

    if (this.isRing) {
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1.8;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.isFormula) {
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 4;
      ctx.shadowColor = this.color;
      ctx.font = `bold ${Math.round(this.size)}px monospace`;
      ctx.textAlign = "center";
      ctx.fillText(this.formulaText || "", this.x, this.y);
    } else {
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export const PhysicsArcadeGame: React.FC<PhysicsArcadeGameProps> = ({ lang, onProgressSaved }) => {
  const isAr = lang === "ar";
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  const [gameTab, setGameTab] = useState<"orbit" | "aero">(() => {
    return (localStorage.getItem("hagar_active_game_tab") as "orbit" | "aero") || "orbit";
  });

  const [difficulty, setDifficulty] = useState<"Easy" | "Normal" | "Hard">(() => {
    return (localStorage.getItem("hagar_game_difficulty") as "Easy" | "Normal" | "Hard") || "Normal";
  });

  const [activeLevelIdx, setActiveLevelIdx] = useState<number>(0);
  const [angle, setAngle] = useState<number>(0); // degrees, relative to horizontal
  const [velocity, setVelocity] = useState<number>(45); // initial speed
  const [protonCharge, setProtonCharge] = useState<number>(1); // +1 or -1
  const [gameState, setGameState] = useState<"aiming" | "flying" | "won" | "lost">("aiming");
  const [highScore, setHighScore] = useState<number>(() => {
    return parseInt(localStorage.getItem("hagar_game_highscore") || "0", 10);
  });
  const [streak, setStreak] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showCadetTraining, setShowCadetTraining] = useState<boolean>(() => {
    return localStorage.getItem("hagar_arcade_trained") !== "true";
  });

  // Stats dashboard states
  const [distanceTraveled, setDistanceTraveled] = useState<number>(() => {
    return parseFloat(localStorage.getItem("hagar_game_total_distance") || "0.00");
  });
  const [highestOrbitLevel, setHighestOrbitLevel] = useState<number>(() => {
    return parseInt(localStorage.getItem("hagar_game_orbit_highest_level") || "1", 10);
  });
  const [highestAeroLevel, setHighestAeroLevel] = useState<number>(() => {
    return parseInt(localStorage.getItem("hagar_aero_level") || "1", 10);
  });

  // Global Firestore Leaderboard states
  const [globalLeaderboard, setGlobalLeaderboard] = useState<ArcadeLeaderboardEntry[]>([]);
  const [loadingGlobalLeaderboard, setLoadingGlobalLeaderboard] = useState<boolean>(true);
  const [userFirebase, setUserFirebase] = useState<any>(null);
  const [isSyncingScore, setIsSyncingScore] = useState<boolean>(false);

  // Method to load global leaderboard data
  const loadGlobalData = async () => {
    setLoadingGlobalLeaderboard(true);
    try {
      const data = await fetchGlobalLeaderboard();
      setGlobalLeaderboard(data);
    } catch (err) {
      console.error("[Arcade Leaderboard] Error loading global leaderboard:", err);
    } finally {
      setLoadingGlobalLeaderboard(false);
    }
  };

  // Auth listener & Initial load
  useEffect(() => {
    loadGlobalData();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserFirebase(user);
      // Reload leaderboard to ensure correct highlight on auth state changes
      loadGlobalData();
    });

    return () => unsubscribe();
  }, []);

  // Manual Trigger to Sync Scores
  const handleManualSync = async () => {
    if (!auth.currentUser) {
      showToast(
        isAr ? "يرجى تسجيل الدخول لحساب قوقل لمزامنة نقاطك عالمياً!" : "Please connect your Google account to sync your high scores globally!",
        isAr ? "مطلوب ربط الهوية" : "Authentication Required",
        "info"
      );
      return;
    }

    setIsSyncingScore(true);
    try {
      const orbitScore = parseInt(localStorage.getItem("hagar_game_highscore") || "0", 10);
      const orbitLevel = parseInt(localStorage.getItem("hagar_game_orbit_highest_level") || "1", 10);
      const aeroScore = parseInt(localStorage.getItem("hagar_aero_highscore") || "0", 10);
      const aeroLevel = parseInt(localStorage.getItem("hagar_aero_level") || "1", 10);

      let orbitSuccess = true;
      let aeroSuccess = true;

      if (orbitScore > 0) {
        orbitSuccess = await syncLeaderboardEntry("Orbit", orbitScore, orbitLevel);
      }
      if (aeroScore > 0) {
        aeroSuccess = await syncLeaderboardEntry("Aero", aeroScore, aeroLevel);
      }

      if (orbitSuccess && aeroSuccess) {
        showToast(
          isAr ? "تم مزامنة نقاطك ومستوياتك الفلكية مع خوادم حِجر وسحابة قوقل بنجاح! ⚡" : "All local high scores have been successfully synchronized with the global servers! ⚡",
          isAr ? "مزامنة سحابية ناجحة" : "Cloud Sync Completed",
          "success"
        );
        await loadGlobalData();
      } else {
        showToast(
          isAr ? "حدث خطأ أثناء مزامنة بعض النقاط." : "A minor issue occurred while syncing your scores.",
          isAr ? "تنبيه المزامنة" : "Sync Warning",
          "info"
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncingScore(false);
    }
  };

  const handleGoogleSignInLeaderboard = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        showToast(
          isAr ? `أهلاً بك يا ${result.user.displayName || "المستكشف الكوني"}! تم الاتصال بقفل السحابة بنجاح.` : `Welcome ${result.user.displayName || "Cosmic Explorer"}! Linked with cloud lock successfully.`,
          isAr ? "ربط الحساب" : "Account Connected",
          "success"
        );
        // Sync automatically after linking
        const orbitScore = parseInt(localStorage.getItem("hagar_game_highscore") || "0", 10);
        const orbitLevel = parseInt(localStorage.getItem("hagar_game_orbit_highest_level") || "1", 10);
        if (orbitScore > 0) {
          await syncLeaderboardEntry("Orbit", orbitScore, orbitLevel);
        }
        const aeroScore = parseInt(localStorage.getItem("hagar_aero_highscore") || "0", 10);
        const aeroLevel = parseInt(localStorage.getItem("hagar_aero_level") || "1", 10);
        if (aeroScore > 0) {
          await syncLeaderboardEntry("Aero", aeroScore, aeroLevel);
        }
        await loadGlobalData();
      }
    } catch (err: any) {
      console.error("[Google Link Error]:", err);
      const isPopupClosed = err?.code === "auth/popup-closed-by-user" || 
                            err?.message?.includes("popup-closed-by-user") ||
                            err?.message?.includes("closed-by-user");
      
      if (isPopupClosed) {
        showToast(
          isAr 
            ? "تم إغلاق نافذة تسجيل الدخول قبل اكتمال عملية الربط السحابي." 
            : "The sign-in window was closed before completing the cloud link.",
          isAr ? "تم إلغاء الاتصال" : "Link Cancelled",
          "info"
        );
      } else {
        showToast(err.message || "Failed to link Google account", "Sync Error", "info");
      }
    }
  };

  useEffect(() => {
    const handleDistance = (e: Event) => {
      const customEvent = e as CustomEvent<{ increment: number }>;
      if (customEvent.detail && customEvent.detail.increment) {
        setDistanceTraveled(prev => {
          const newVal = prev + customEvent.detail.increment;
          localStorage.setItem("hagar_game_total_distance", newVal.toFixed(2));
          return newVal;
        });
      }
    };

    const handleStatsUpdate = () => {
      setHighestAeroLevel(parseInt(localStorage.getItem("hagar_aero_level") || "1", 10));
      setHighestOrbitLevel(parseInt(localStorage.getItem("hagar_game_orbit_highest_level") || "1", 10));
    };

    window.addEventListener("hagar_game_distance_travelled", handleDistance);
    window.addEventListener("hagar_stats_updated", handleStatsUpdate);
    return () => {
      window.removeEventListener("hagar_game_distance_travelled", handleDistance);
      window.removeEventListener("hagar_stats_updated", handleStatsUpdate);
    };
  }, []);

  // Simulation position coordinates
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  // Physics dynamic variables
  const protonPos = useRef({ x: 50, y: 200 });
  const protonVel = useRef({ x: 0, y: 0 });
  const pathHistory = useRef<{ x: number; y: number }[]>([]);
  const orbitParticles = useRef<OrbitParticle[]>([]);

  const currentLevel = LEVELS[activeLevelIdx];

  // Synthesize game sound effect using Web Audio API (highly compliant with high-tech physics theme)
  const playSound = (type: "launch" | "win" | "lose" | "collision" | "blackhole") => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "launch") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === "win") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
        osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.4); // C6
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else if (type === "lose") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(330, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else if (type === "blackhole") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      } else if (type === "collision") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      }
    } catch (e) {
      console.warn("Web Audio system not ready", e);
    }
  };

  // Reset launch position
  const resetProton = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    protonPos.current = { x: 50, y: 200 };
    protonVel.current = { x: 0, y: 0 };
    pathHistory.current = [];
    orbitParticles.current = [];
    setGameState("aiming");
  };

  useEffect(() => {
    resetProton();
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [activeLevelIdx]);

  // Game loop animation and physical math calculations
  const launchProton = () => {
    if (gameState === "flying") return;
    
    playSound("launch");
    setGameState("flying");
    pathHistory.current = [];

    // Convert angle to radians and construct velocity components
    const rad = (-angle * Math.PI) / 180; // Negative because canvas Y-axis is inverted
    protonPos.current = { x: 50, y: 200 };
    protonVel.current = {
      x: Math.cos(rad) * (velocity * 0.15),
      y: Math.sin(rad) * (velocity * 0.15)
    };

    let steps = 0;
    const runPhysicsSimulation = () => {
      const pos = protonPos.current;
      const vel = protonVel.current;

      // Gravitational constant & electrostatic multiplier
      const G = 0.05;
      const k_e = 0.8; // Coulomb's electrostatic constant simulator

      let ax = 0;
      let ay = 0;

      // 1. Calculate gravity and charge pull towards the Target Star
      const dxTarget = currentLevel.targetX - pos.x;
      const dyTarget = currentLevel.targetY - pos.y;
      const distSqTarget = dxTarget * dxTarget + dyTarget * dyTarget + 100; // prevent divide-by-zero
      const distTarget = Math.sqrt(distSqTarget);

      // F_g = G * (m1 * m2) / r^2
      const gravityForceTarget = (G * currentLevel.targetMass) / distSqTarget;
      // F_e = k_e * (q1 * q2) / r^2
      const electrostaticForceTarget = (k_e * protonCharge * currentLevel.targetCharge * 400) / distSqTarget;

      const totalForceTarget = gravityForceTarget + electrostaticForceTarget;

      ax += (totalForceTarget * dxTarget) / distTarget;
      ay += (totalForceTarget * dyTarget) / distTarget;

      // 2. Calculate gravity/pull towards active level obstacles (e.g. Black Hole, Asteroids)
      currentLevel.obstacles.forEach((obs) => {
        const dxObs = obs.x - pos.x;
        const dyObs = obs.y - pos.y;
        const distSqObs = dxObs * dxObs + dyObs * dyObs + 40;
        const distObs = Math.sqrt(distSqObs);

        if (obs.type === "black_hole") {
          const forceObs = (G * (obs.mass || 1000) * (obs.pullStrength || 1.0)) / distSqObs;
          ax += (forceObs * dxObs) / distObs;
          ay += (forceObs * dyObs) / distObs;
        } else if (obs.type === "asteroid") {
          const forceObs = (G * (obs.mass || 200)) / distSqObs;
          ax += (forceObs * dxObs) / distObs;
          ay += (forceObs * dyObs) / distObs;
        } else if (obs.type === "dark_matter") {
          // Dark matter causes deceleration / drag matrix in space instead of solid collision
          if (distObs < obs.radius) {
            vel.x *= 0.95; // Friction coefficient inside dark matter
            vel.y *= 0.95;
          }
        }
      });

      // Update velocities based on forces
      vel.x += ax;
      vel.y += ay;

      // Limit max terminal speed in spacetime matrix
      const speed = Math.sqrt(vel.x * vel.x + vel.y * vel.y);
      if (speed > 18) {
        vel.x = (vel.x / speed) * 18;
        vel.y = (vel.y / speed) * 18;
      }

      // Update positions
      pos.x += vel.x;
      pos.y += vel.y;

      // Increment distance based on actual displacement (scale pixel velocity to virtual kilometers)
      const stepDist = Math.sqrt(vel.x * vel.x + vel.y * vel.y) * 0.008;
      window.dispatchEvent(new CustomEvent("hagar_game_distance_travelled", { detail: { increment: stepDist } }));

      // Log path trajectory history
      steps++;
      if (steps % 2 === 0) {
        pathHistory.current.push({ x: pos.x, y: pos.y });
      }

      // 3. Check win conditions (did we orbit/reach the target star?)
      const finalDistToTarget = Math.sqrt(
        (pos.x - currentLevel.targetX) ** 2 + (pos.y - currentLevel.targetY) ** 2
      );
      if (finalDistToTarget < 28) {
        setGameState("won");
        playSound("win");
        handleLevelCompleted();
        // Spawn spectacular victory orbits (Conservation of momentum & thermal photon emission)
        const color = protonCharge > 0 ? "#22d3ee" : "#e879f9";
        for (let i = 0; i < 35; i++) {
          orbitParticles.current.push(new OrbitParticle(pos.x, pos.y, color, "normal"));
        }
        orbitParticles.current.push(new OrbitParticle(pos.x, pos.y, color, "ring"));
        orbitParticles.current.push(new OrbitParticle(pos.x, pos.y, "#a855f7", "ring"));
        for (let i = 0; i < 3; i++) {
          orbitParticles.current.push(new OrbitParticle(pos.x, pos.y, "#34d399", "formula"));
        }
        return;
      }

      // 4. Check obstacle crash boundaries
      let crashed = false;
      currentLevel.obstacles.forEach((obs) => {
        const distToObs = Math.sqrt((pos.x - obs.x) ** 2 + (pos.y - obs.y) ** 2);
        if (obs.type !== "dark_matter" && distToObs < obs.radius + 6) {
          crashed = true;
          if (obs.type === "black_hole") {
            playSound("blackhole");
          } else {
            playSound("collision");
          }
        }
      });

      if (crashed) {
        setGameState("lost");
        playSound("lose");
        setStreak(0);
        // Spawn crash fragments (Kinetic energy impact deformation)
        for (let i = 0; i < 20; i++) {
          orbitParticles.current.push(new OrbitParticle(pos.x, pos.y, "#f43f5e", "normal"));
        }
        orbitParticles.current.push(new OrbitParticle(pos.x, pos.y, "#ef4444", "ring"));
        orbitParticles.current.push(new OrbitParticle(pos.x, pos.y, "#94a3b8", "formula"));
        return;
      }

      // 5. Out of bounds detection
      if (pos.x < 0 || pos.x > 700 || pos.y < 0 || pos.y > 400) {
        setGameState("lost");
        playSound("lose");
        setStreak(0);
        // Spawn edge collision sparks (Momentum termination boundary friction)
        const clampX = Math.max(0, Math.min(700, pos.x));
        const clampY = Math.max(0, Math.min(400, pos.y));
        for (let i = 0; i < 15; i++) {
          orbitParticles.current.push(new OrbitParticle(clampX, clampY, "#fbbf24", "normal"));
        }
        orbitParticles.current.push(new OrbitParticle(clampX, clampY, "#94a3b8", "formula"));
        return;
      }

      animationRef.current = requestAnimationFrame(runPhysicsSimulation);
    };

    animationRef.current = requestAnimationFrame(runPhysicsSimulation);
  };

  // Handle victory logic and allocate simulated reward to the user's account
  const handleLevelCompleted = () => {
    const reward = currentLevel.reward;
    const nextStreak = streak + 1;
    setStreak(nextStreak);

    // Update highest score
    const newScore = Math.max(highScore, nextStreak * 100 + activeLevelIdx * 250);
    setHighScore(newScore);
    localStorage.setItem("hagar_game_highscore", newScore.toString());

    // Sync score to global Firestore leaderboard if authenticated
    syncLeaderboardEntry("Orbit", newScore, activeLevelIdx + 1)
      .then(() => loadGlobalData())
      .catch(console.error);

    // Update global wallet balance (simulated)
    const currentRevStr = localStorage.getItem("ad_simulation_revenue") || "108.60";
    const currentRev = parseFloat(currentRevStr);
    const newRev = currentRev + reward;
    localStorage.setItem("ad_simulation_revenue", newRev.toFixed(2));

    // Log the transaction
    logWalletTransaction(
      "earn",
      reward,
      `Cosmic Orbit Level ${currentLevel.id} Mastery Reward`,
      `مكافأة إتقان مستوى المدار الكوني رقم ${currentLevel.id}`
    );

    // Show congratulations
    showToast(
      isAr 
        ? `تهانينا! لقد تغلبت على الجاذبية وأكملت المستوى! تم كسب $${reward.toFixed(2)} محاكاة تم إيداعها بمحفظتك.`
        : `Splendid! You have mastered orbital velocity! Earned $${reward.toFixed(2)} simulated credits securely added to your vault.`,
      isAr ? "تم الاندماج والربط الفلكي! ✓" : "Cosmic Orbit Locked! ✓",
      "success"
    );

    // Save highest orbit level completed/unlocked
    const reachedLevel = Math.min(4, activeLevelIdx + 2);
    const savedHighestOrbit = parseInt(localStorage.getItem("hagar_game_orbit_highest_level") || "1", 10);
    if (reachedLevel > savedHighestOrbit) {
      localStorage.setItem("hagar_game_orbit_highest_level", reachedLevel.toString());
    }

    // Trigger local events to update wallet stats in App headers
    window.dispatchEvent(new Event("hagar_stats_updated"));
    if (onProgressSaved) onProgressSaved();
  };

  // Canvas rendering effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let localAnimId: number;

    const draw = () => {
      // Clear canvas with space darkness background
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle spatial grid coordinate lines
      ctx.strokeStyle = "rgba(30, 41, 59, 0.4)";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw orbit launchpad launcher indicator
      ctx.save();
      ctx.translate(50, 200);
      ctx.rotate((-angle * Math.PI) / 180);
      ctx.fillStyle = "rgba(34, 211, 238, 0.2)";
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Launch vector arrow
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(30, 0);
      ctx.lineTo(25, -4);
      ctx.moveTo(30, 0);
      ctx.lineTo(25, 4);
      ctx.stroke();
      ctx.restore();

      // Draw level obstacles
      currentLevel.obstacles.forEach((obs) => {
        if (obs.type === "black_hole") {
          // Beautiful warping gravitational circle
          const gradient = ctx.createRadialGradient(obs.x, obs.y, 2, obs.x, obs.y, obs.radius);
          gradient.addColorStop(0, "#000000");
          gradient.addColorStop(0.5, "#312e81");
          gradient.addColorStop(0.8, "rgba(99, 102, 241, 0.4)");
          gradient.addColorStop(1, "rgba(99, 102, 241, 0)");

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, obs.radius * 1.5, 0, Math.PI * 2);
          ctx.fill();

          // Black hole center core
          ctx.fillStyle = "#000000";
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(129, 140, 248, 0.8)";
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Event Horizon rotating sparks
          const pulse = Math.sin(Date.now() / 150) * 3;
          ctx.strokeStyle = "rgba(192, 132, 252, 0.6)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, obs.radius + pulse + 4, 0, Math.PI * 2);
          ctx.stroke();
        } else if (obs.type === "asteroid") {
          // Rough craggy asteroid rocks
          ctx.fillStyle = "#475569";
          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Asteroid craters detail
          ctx.fillStyle = "#334155";
          ctx.beginPath();
          ctx.arc(obs.x - 5, obs.y - 5, 4, 0, Math.PI * 2);
          ctx.arc(obs.x + 6, obs.y + 4, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (obs.type === "dark_matter") {
          // Intangible dark matter dust cloud
          const pulse = Math.sin(Date.now() / 300) * 4;
          const gradient = ctx.createRadialGradient(obs.x, obs.y, 10, obs.x, obs.y, obs.radius + pulse);
          gradient.addColorStop(0, "rgba(168, 85, 247, 0.35)");
          gradient.addColorStop(1, "rgba(168, 85, 247, 0)");

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(obs.x, obs.y, obs.radius + pulse, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw target celestial quantum star
      const starPulse = Math.sin(Date.now() / 200) * 4;
      const starGrad = ctx.createRadialGradient(
        currentLevel.targetX,
        currentLevel.targetY,
        5,
        currentLevel.targetX,
        currentLevel.targetY,
        25 + starPulse
      );
      
      const targetIsPositive = currentLevel.targetCharge >= 0;
      const coreColor = targetIsPositive ? "#22d3ee" : "#f43f5e";
      const outerGlow = targetIsPositive ? "rgba(34, 211, 238, 0.35)" : "rgba(244, 63, 94, 0.35)";

      starGrad.addColorStop(0, "#ffffff");
      starGrad.addColorStop(0.3, coreColor);
      starGrad.addColorStop(0.7, outerGlow);
      starGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = starGrad;
      ctx.beginPath();
      ctx.arc(currentLevel.targetX, currentLevel.targetY, 25 + starPulse, 0, Math.PI * 2);
      ctx.fill();

      // Core sphere
      ctx.fillStyle = coreColor;
      ctx.beginPath();
      ctx.arc(currentLevel.targetX, currentLevel.targetY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw charge sign on target star (+ or -)
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 14px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(targetIsPositive ? "+" : "-", currentLevel.targetX, currentLevel.targetY);

      // Draw trajectory trace line
      if (pathHistory.current.length > 1) {
        ctx.strokeStyle = protonCharge > 0 ? "rgba(34, 211, 238, 0.55)" : "rgba(232, 121, 249, 0.55)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(pathHistory.current[0].x, pathHistory.current[0].y);
        for (let i = 1; i < pathHistory.current.length; i++) {
          ctx.lineTo(pathHistory.current[i].x, pathHistory.current[i].y);
        }
        ctx.stroke();
      }

      // Draw flight particle representing the proton
      if (gameState === "flying" || gameState === "won" || gameState === "lost") {
        const pColor = protonCharge > 0 ? "#22d3ee" : "#e879f9";
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = pColor;
        ctx.fillStyle = pColor;
        ctx.beginPath();
        ctx.arc(protonPos.current.x, protonPos.current.y, 6, 0, Math.PI * 2);
        ctx.fill();

        // White core representing mass density
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(protonPos.current.x, protonPos.current.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw dynamic physical orbit particles
      orbitParticles.current.forEach((p, pIdx) => {
        p.update();
        p.draw(ctx);
        if (p.alpha <= 0) {
          orbitParticles.current.splice(pIdx, 1);
        }
      });

      // Live Telemetry on Canvas corner
      ctx.fillStyle = "rgba(148, 163, 184, 0.8)";
      ctx.font = "9px monospace";
      ctx.textAlign = "left";
      ctx.fillText(`X_COORD: ${protonPos.current.x.toFixed(1)}m`, 10, 20);
      ctx.fillText(`Y_COORD: ${protonPos.current.y.toFixed(1)}m`, 10, 32);
      ctx.fillText(`VELOCITY: ${Math.sqrt(protonVel.current.x**2 + protonVel.current.y**2).toFixed(2)} mach`, 10, 44);

      localAnimId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(localAnimId);
    };
  }, [activeLevelIdx, angle, velocity, protonCharge, gameState]);

  // Navigate levels
  const handleNextLevel = () => {
    if (activeLevelIdx < LEVELS.length - 1) {
      setActiveLevelIdx(prev => prev + 1);
    } else {
      setActiveLevelIdx(0); // loop back
    }
    resetProton();
  };

  const getLeaderboardEntries = (): ArcadeLeaderboardEntry[] => {
    // 1. Get global entries (either loaded from Firestore or fallback INITIAL_RIVALS)
    const baseList = [...globalLeaderboard];

    let uName = "Dr. Hagar Astro";
    const storedProfile = localStorage.getItem("hagar_user_profile");
    if (storedProfile) {
      try {
        uName = JSON.parse(storedProfile).name || "Dr. Hagar Astro";
      } catch (e) {}
    }

    const orbitHighScore = parseInt(localStorage.getItem("hagar_game_highscore") || "0", 10);
    const orbitLevel = parseInt(localStorage.getItem("hagar_game_orbit_highest_level") || "1", 10);
    const aeroHighScore = parseInt(localStorage.getItem("hagar_aero_highscore") || "0", 10);
    const aeroLevel = parseInt(localStorage.getItem("hagar_aero_level") || "1", 10);

    const loggedInUid = auth.currentUser?.uid;
    const userEntries: ArcadeLeaderboardEntry[] = [];

    // Inject "Orbit" local highscore if it is not already synced on the global Firestore leaderboard
    const hasGlobalOrbit = loggedInUid && baseList.some(e => e.userId === loggedInUid && e.gameType === "Orbit");
    if (!hasGlobalOrbit && orbitHighScore > 0) {
      userEntries.push({
        id: "local_user_orbit",
        name: `${uName} (You)`,
        score: orbitHighScore,
        level: orbitLevel,
        gameType: "Orbit",
        avatar: "🚀",
        userId: loggedInUid || "local",
        createdAt: new Date().toISOString()
      });
    }

    // Inject "Aero" local highscore if it is not already synced on the global Firestore leaderboard
    const hasGlobalAero = loggedInUid && baseList.some(e => e.userId === loggedInUid && e.gameType === "Aero");
    if (!hasGlobalAero && aeroHighScore > 0) {
      userEntries.push({
        id: "local_user_aero",
        name: `${uName} (You)`,
        score: aeroHighScore,
        level: aeroLevel,
        gameType: "Aero",
        avatar: "✈️",
        userId: loggedInUid || "local",
        createdAt: new Date().toISOString()
      });
    }

    // Combine and sort
    const combined = [...baseList, ...userEntries]
      .sort((a, b) => b.score - a.score);

    return combined.slice(0, 5);
  };

  const renderLeaderboard = () => {
    const entries = getLeaderboardEntries();
    const isLoggedIn = !!auth.currentUser;

    return (
      <div className="mt-8 bg-slate-950/80 border border-slate-900 rounded-2xl p-5 relative overflow-hidden text-left" id="arcade-global-leaderboard">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-5 pb-3 border-b border-slate-900/80">
          <div className="space-y-1">
            <h4 className="text-sm font-display font-extrabold text-white uppercase tracking-widest flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>{isAr ? "لوحة صدارة الآركيد العالمية 🏆" : "QUANTUM ARCADE GLOBAL LEADERBOARD 🏆"}</span>
            </h4>
            <p className="text-[11px] text-slate-400 font-sans">
              {isAr 
                ? "قاعدة بيانات فضاء حجر السحابية لتسجيل أعلى 5 نتائج في تجارب الفيزياء الفلكية" 
                : "Firestore-backed database tracking the top 5 scores achieved across physics simulations"}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {isLoggedIn ? (
              <button
                onClick={handleManualSync}
                disabled={isSyncingScore}
                className="text-[10px] cursor-pointer font-mono text-cyan-400 font-semibold bg-cyan-950/30 hover:bg-cyan-900/40 transition-colors px-3 py-1.5 rounded-lg border border-cyan-500/20 flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3 h-3 ${isSyncingScore ? "animate-spin" : ""}`} />
                <span>{isAr ? "مزامنة سحابية نشطة ⚡" : "CLOUD SYNC ACTIVE ⚡"}</span>
              </button>
            ) : (
              <button
                onClick={handleGoogleSignInLeaderboard}
                className="text-[10.5px] cursor-pointer font-sans text-white font-bold bg-indigo-600 hover:bg-indigo-500 transition-all px-3.5 py-1.5 rounded-xl border border-indigo-500/30 flex items-center gap-1.5 shadow-lg shadow-indigo-500/10"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                <span>{isAr ? "سجل بربط حساب قوقل لحفظ نتيجتك 🌐" : "Connect Google to Save Highscore 🌐"}</span>
              </button>
            )}
          </div>
        </div>

        {loadingGlobalLeaderboard ? (
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i} 
                className="p-3.5 rounded-xl border border-slate-900 bg-slate-900/20 animate-pulse flex flex-row sm:flex-col items-center justify-between h-[100px] sm:h-[150px]"
              >
                <div className="w-8 h-8 rounded-full bg-slate-900 shrink-0" />
                <div className="h-3 w-2/3 bg-slate-900 rounded my-2" />
                <div className="h-2 w-1/2 bg-slate-900 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {entries.map((entry, idx) => {
              const isUser = entry.userId === auth.currentUser?.uid || entry.id.startsWith("local_user_");
              const isFirst = idx === 0;
              const isSecond = idx === 1;
              const isThird = idx === 2;

              return (
                <div 
                  key={entry.id + "_" + idx}
                  className={`p-3.5 rounded-xl border flex flex-row sm:flex-col justify-between items-center text-center transition-all duration-300 relative overflow-hidden ${
                    isUser 
                      ? "bg-indigo-950/25 border-indigo-500 shadow-xl shadow-indigo-500/5 hover:border-indigo-400" 
                      : "bg-slate-900/30 border-slate-900/80 hover:border-slate-850"
                  }`}
                >
                  <div className="absolute top-1.5 left-1.5 w-5 h-5 flex items-center justify-center font-mono text-[10px] font-black rounded-lg">
                    {isFirst ? "🥇" : isSecond ? "🥈" : isThird ? "🥉" : `${idx + 1}`}
                  </div>

                  <div className="w-10 h-10 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center text-lg shadow-inner mb-0 sm:mb-2 shrink-0">
                    {entry.avatar}
                  </div>

                  <div className="flex-1 sm:flex-initial text-left sm:text-center px-3 sm:px-0">
                    <span className={`text-xs font-bold block truncate leading-none ${isUser ? "text-indigo-300 font-extrabold" : "text-slate-200"}`}>
                      {entry.name}
                    </span>
                    <span className="text-[9px] font-mono font-medium text-slate-500 uppercase tracking-wider block mt-1">
                      {entry.gameType === "Orbit" 
                        ? (isAr ? "مدارات كوانتوم" : "Orbital Sling") 
                        : (isAr ? "اعتراض فضائي" : "Aero Interceptor")}
                    </span>
                  </div>

                  <div className="text-right sm:text-center mt-0 sm:mt-2 shrink-0">
                    <span className="text-xs font-mono font-black text-cyan-400 block tracking-tight">
                      {entry.score.toLocaleString()}
                    </span>
                    <span className="text-[9px] font-mono font-bold text-slate-500 block">
                      {isAr ? `مستوى ${entry.level}` : `Level ${entry.level}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-slate-950/70 border border-slate-900 rounded-3xl p-5 md:p-6 backdrop-blur-md relative overflow-hidden text-slate-100" id="physics-arcade-root">
      {/* Decorative cosmic particles background lines */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* HIGH-TECH PHYSICAL TELEMETRY DASHBOARD (TOP STATS PANEL) */}
      <div className="bg-slate-950/90 border border-cyan-500/10 rounded-2xl p-4 mb-5 relative overflow-hidden backdrop-blur-lg shadow-inner">
        {/* Glow laser line on top border to simulate physics field */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 animate-pulse" />
        
        {/* Subatomic grid lines background */}
        <div className="absolute inset-0 opacity-[0.03] bg-grid-pattern pointer-events-none" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-center relative z-10">
          
          {/* STAT 1: Distance Traveled */}
          <div className="flex items-center gap-3 bg-slate-900/40 border border-slate-900/80 px-4 py-3 rounded-xl transition-all hover:border-cyan-500/20 group">
            <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20 group-hover:scale-105 transition-all duration-300">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div className={isRtl ? "text-right" : "text-left"}>
              <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider block">
                {isAr ? "المسافة الكونية المقطوعة" : "Total Traveled Distance"}
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-xl font-mono font-black text-cyan-400 tracking-tight glow-text drop-shadow-[0_0_8px_rgba(34,211,238,0.2)]">
                  {distanceTraveled.toFixed(2)}
                </span>
                <span className="text-xs font-bold text-slate-500 font-mono">
                  {isAr ? "كم" : "km"}
                </span>
              </div>
            </div>
          </div>

          {/* STAT 2: Highest Orbit Level */}
          <div className="flex items-center gap-3 bg-slate-900/40 border border-slate-900/80 px-4 py-3 rounded-xl transition-all hover:border-indigo-500/20 group">
            <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 group-hover:scale-105 transition-all duration-300">
              <Orbit className="w-5 h-5 animate-pulse" />
            </div>
            <div className={isRtl ? "text-right" : "text-left"}>
              <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider block">
                {isAr ? "أعلى مدار تم فكه" : "Max Orbit Reached"}
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-lg font-mono font-extrabold text-indigo-300">
                  {isAr ? `المستوى ${highestOrbitLevel}` : `Level ${highestOrbitLevel}`}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">/ 4</span>
              </div>
            </div>
          </div>

          {/* STAT 3: Highest Interceptor Level */}
          <div className="flex items-center gap-3 bg-slate-900/40 border border-slate-900/80 px-4 py-3 rounded-xl transition-all hover:border-purple-500/20 group sm:col-span-2 lg:col-span-1">
            <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20 group-hover:scale-105 transition-all duration-300">
              <Rocket className="w-5 h-5" />
            </div>
            <div className={isRtl ? "text-right" : "text-left"}>
              <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider block">
                {isAr ? "أعلى مستوى اعتراض ثنائي" : "Max Interceptor Reached"}
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-lg font-mono font-extrabold text-purple-300">
                  {isAr ? `المستوى ${highestAeroLevel}` : `Level ${highestAeroLevel}`}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">/ 25</span>
              </div>
            </div>
          </div>

        </div>

        {/* Decorative dynamic wave/frequency graph simulating gravity waves in background */}
        <div className="absolute right-4 bottom-1 w-24 h-6 opacity-20 pointer-events-none hidden sm:block">
          <svg viewBox="0 0 100 25" className="w-full h-full stroke-cyan-500 fill-none stroke-[1.5]">
            <path d="M 0,12.5 Q 12.5,5 25,12.5 T 50,12.5 T 75,12.5 T 100,12.5" className="animate-pulse" />
          </svg>
        </div>
      </div>

      {/* Physics Game Selectors & Difficulty System */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-900/90 pb-4 mb-5 gap-4">
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => {
              setGameTab("orbit");
              localStorage.setItem("hagar_active_game_tab", "orbit");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
              gameTab === "orbit"
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-950/40 font-extrabold"
                : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Orbit className="w-4 h-4 animate-spin-slow" />
            <span>{isAr ? "محاكي المدارات الفلكية 🌌" : "Orbital Sling Master 🌌"}</span>
          </button>

          <button
            onClick={() => {
              setGameTab("aero");
              localStorage.setItem("hagar_active_game_tab", "aero");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
              gameTab === "aero"
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-950/40 font-extrabold"
                : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Rocket className="w-4 h-4" />
            <span>{isAr ? "معركة طائرات الحماية 🛩️" : "Aerospace Interceptor 🛩️"}</span>
          </button>
        </div>

        {/* Difficulty Selector Menu */}
        <div className="flex items-center gap-2 bg-slate-900/40 border border-slate-900/80 px-3 py-1.5 rounded-xl shrink-0">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
            {isAr ? "الصعوبة:" : "DIFFICULTY:"}
          </span>
          <div className="flex gap-1.5">
            {(["Easy", "Normal", "Hard"] as const).map((lvl) => {
              const isSelected = difficulty === lvl;
              let btnColor = "text-slate-400 border-slate-800 bg-slate-950/45 hover:text-slate-200";
              if (isSelected) {
                if (lvl === "Easy") btnColor = "bg-emerald-500 text-slate-950 border-emerald-500 shadow-md shadow-emerald-950/20";
                else if (lvl === "Normal") btnColor = "bg-cyan-500 text-slate-950 border-cyan-500 shadow-md shadow-cyan-950/20";
                else btnColor = "bg-rose-500 text-slate-950 border-rose-500 shadow-md shadow-rose-950/20";
              }

              return (
                <button
                  key={lvl}
                  onClick={() => {
                    setDifficulty(lvl);
                    localStorage.setItem("hagar_game_difficulty", lvl);
                  }}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all duration-200 cursor-pointer ${btnColor}`}
                >
                  {isAr 
                    ? lvl === "Easy" ? "سهل" : lvl === "Normal" ? "متوسط" : "صعب" 
                    : lvl}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {gameTab === "aero" ? (
        <AeroPhysicsGame lang={lang} onProgressSaved={onProgressSaved} difficulty={difficulty} />
      ) : (
        <>
          {/* Header info */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-4 mb-5">
            <div className={isRtl ? "text-right" : "text-left"}>
              <div className="flex items-center gap-2">
                <div className="p-1 bg-cyan-950 rounded-lg text-cyan-400">
                  <Orbit className="w-5 h-5 animate-spin-slow" />
                </div>
                <h3 className="text-lg font-display font-bold text-white tracking-wide">
                  {isAr ? "محاكي المدارات الكونية المصغر 🌌" : "Cosmic Orbit Sling Master 🌌"}
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {isAr 
                  ? "تحكم بزوايا الإطلاق وجاذبية الكواكب لضرب الهدف وكسب مكافآت المحفظة الفلكية الحقيقية." 
                  : "Command launcher angles and solar gravity to strike celestial targets and earn simulated wallet dividends."}
              </p>
            </div>

            {/* Stats deck */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <div className="bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <div className="leading-none text-left">
                  <span className="text-[9px] text-slate-500 font-mono block">HIGH SCORE</span>
                  <span className="text-xs font-mono font-extrabold text-amber-400">{highScore}</span>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
                <div className="leading-none text-left">
                  <span className="text-[9px] text-slate-500 font-mono block">STREAK</span>
                  <span className="text-xs font-mono font-extrabold text-orange-500">{streak} wins</span>
                </div>
              </div>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${soundEnabled ? "bg-slate-900/60 border-slate-800 text-cyan-400" : "bg-red-950/20 border-red-950/40 text-red-400"}`}
                title={isAr ? "كتم/تفعيل الأصوات الكونيات" : "Mute/Unmute Celestial Synth Sounds"}
              >
                <Volume2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowCadetTraining(true)}
                className="p-2 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900 text-indigo-400 hover:text-indigo-300 transition-all cursor-pointer flex items-center gap-1.5"
                title={isAr ? "دليل أكاديمية الطيران" : "Cadet Training Manual"}
              >
                <HelpCircle className="w-4 h-4" />
                <span className="hidden sm:inline text-[10px] font-mono font-bold">{isAr ? "دليل التدريب" : "MANUAL"}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Playfield Canvas Container (8 Cols) */}
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="relative bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden shadow-inner aspect-[7/4] w-full">
                <canvas
                  ref={canvasRef}
                  width={700}
                  height={400}
                  className="w-full h-full block"
                />

                {/* Overlays on Canvas according to game states */}
                {gameState === "won" && (
                  <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 space-y-4 animate-fade-in">
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 text-3xl animate-bounce">
                      ✨
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-display font-extrabold text-emerald-400 uppercase tracking-widest">
                        {isAr ? "تم الالتحام بالمدار الكوني! ✓" : "ORBIT COLLISION DETECTED ✓"}
                      </h4>
                      <p className="text-xs text-slate-300 max-w-md mx-auto">
                        {isAr 
                          ? "تهانينا! لقد تغلبت على التجاذبات الكونية واستقرت مدارات البروتون لتصيب النواة الهدف." 
                          : "Outstanding precision physics alignment! The launch trajectory matched celestial coordinates successfully."}
                      </p>
                    </div>
                    <div className="bg-slate-900/80 px-4 py-2 border border-slate-800 rounded-2xl inline-flex items-center gap-2">
                      <Coins className="w-4 h-4 text-amber-400 animate-spin" />
                      <span className="text-xs font-mono text-slate-300">
                        {isAr ? "مكافأة الفوز المودعة:" : "Masters payout added:"} 
                        <strong className="text-emerald-400 ml-1">+${currentLevel.reward.toFixed(2)}</strong>
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={resetProton}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold cursor-pointer transition-all"
                      >
                        {isAr ? "إعادة تشغيل" : "Play Again"}
                      </button>
                      <button
                        onClick={handleNextLevel}
                        className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer"
                      >
                        <span>{isAr ? "المستوى التالي" : "Next Flight Level"}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {gameState === "lost" && (
                  <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 space-y-4 animate-fade-in">
                    <div className="w-16 h-16 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center text-rose-400 text-3xl animate-pulse">
                      💥
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-display font-extrabold text-rose-400 uppercase tracking-widest">
                        {isAr ? "انحلال وتلاشي الجسيم!" : "PARTICLE COLLAPSED / DECAYED"}
                      </h4>
                      <p className="text-xs text-slate-300 max-w-md mx-auto">
                        {isAr 
                          ? "عذراً! لقد انهار بروتونك بفعل سحب الثقب الأسود أو تجاوز الحدود الآمنة للزمكان. حاول تعديل السرعة والزاوية." 
                          : "Your wave packet crashed into a celestial anomaly or drifted into the outer void. Adjust velocity vectors and try again."}
                      </p>
                    </div>
                    <button
                      onClick={resetProton}
                      className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-rose-950/50 active:scale-95 transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{isAr ? "محاولة إطلاق جديدة" : "Recalibrate Launcher"}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Quick interactive aim instructions helper */}
              <div className="bg-slate-900/30 border border-slate-900 rounded-xl p-3 flex items-start gap-2.5 text-[11px] text-slate-400">
                <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className={isRtl ? "text-right" : "text-left"}>
                  <span className="font-bold text-slate-300 block mb-0.5">
                    {isAr ? "ميكانيكا الإطلاق والتحليق:" : "Launch Mechanics Guideline:"}
                  </span>
                  <span>
                    {isAr 
                      ? "تتحكم أزرار الإطلاق الجانبية والزاوية في المسار الابتدائي للبروتون. تذكر أن النواة الهدف والهاويات الكونية (الثقوب السوداء) تولد قوى جذب مستمرة وفقاً لمعادلات نيوتن للجاذبية وقانون كولوم!"
                      : "Launcher angle and kinetic velocity dictate initial vectors. The target star and active black holes generate continuous gravitational forces according to Newton's universal gravitational constants and Coulomb's electrostatic fields!"}
                  </span>
                </div>
              </div>
            </div>

            {/* Level & Controls Sidebar (4 Cols) */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-5 bg-slate-950/45 p-4 rounded-2xl border border-slate-900">
              
              {/* Level selection info list */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-widest block font-bold">
                    {isAr ? `مهمة المدار: ${currentLevel.id} من 4` : `ORBIT MISSION: LEVEL ${currentLevel.id} OF ${LEVELS.length}`}
                  </span>
                  <h4 className="text-md font-bold text-white flex items-center gap-1.5">
                    <span>{lang === "en" ? currentLevel.nameEn : currentLevel.nameAr}</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold shrink-0 ${
                      currentLevel.difficulty === "Easy" ? "bg-emerald-950/80 text-emerald-400 border border-emerald-900/60" :
                      currentLevel.difficulty === "Medium" ? "bg-cyan-950/80 text-cyan-400 border border-cyan-900/60" :
                      currentLevel.difficulty === "Hard" ? "bg-amber-950/80 text-amber-400 border border-amber-900/60" :
                      "bg-rose-950/80 text-rose-400 border border-rose-900/60 animate-pulse"
                    }`}>
                      {currentLevel.difficulty}
                    </span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">
                    {lang === "en" ? currentLevel.descriptionEn : currentLevel.descriptionAr}
                  </p>
                </div>

                {/* Simulated Reward Indicator */}
                <div className="bg-slate-900/40 border border-slate-900/80 rounded-xl p-2.5 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">REWARD PAYOUT:</span>
                  <span className="font-mono font-bold text-emerald-400 flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5" />
                    <span>+${currentLevel.reward.toFixed(2)}</span>
                  </span>
                </div>

                <div className="border-t border-slate-900 my-2 pt-3 space-y-4">
                  {/* Angle Control slider */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-mono">LAUNCH ANGLE (θ):</span>
                      <span className="text-cyan-400 font-mono font-bold">{angle}°</span>
                    </div>
                    <input
                      type="range"
                      min={-60}
                      max={60}
                      step={1}
                      value={angle}
                      disabled={gameState === "flying"}
                      onChange={(e) => setAngle(parseInt(e.target.value, 10))}
                      className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400 disabled:opacity-45"
                    />
                  </div>

                  {/* Velocity Control slider */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-mono">LAUNCH SPEED (V₀):</span>
                      <span className="text-cyan-400 font-mono font-bold">{velocity} m/s</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={85}
                      step={1}
                      value={velocity}
                      disabled={gameState === "flying"}
                      onChange={(e) => setVelocity(parseInt(e.target.value, 10))}
                      className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400 disabled:opacity-45"
                    />
                  </div>

                  {/* Charge Polarization Toggle */}
                  <div className="space-y-2 text-left">
                    <span className="text-slate-400 font-mono text-[11px] block">PROTON POLARIZATION (q):</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setProtonCharge(1)}
                        disabled={gameState === "flying"}
                        className={`py-1.5 rounded-lg border text-xs font-bold font-mono transition-all cursor-pointer ${
                          protonCharge === 1
                            ? "bg-cyan-950/50 border-cyan-500 text-cyan-400"
                            : "bg-slate-900/30 border-slate-900 text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        + Positive (Proton)
                      </button>
                      <button
                        onClick={() => setProtonCharge(-1)}
                        disabled={gameState === "flying"}
                        className={`py-1.5 rounded-lg border text-xs font-bold font-mono transition-all cursor-pointer ${
                          protonCharge === -1
                            ? "bg-purple-950/50 border-purple-500 text-purple-400"
                            : "bg-slate-900/30 border-slate-900 text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        - Negative (Electron)
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="space-y-2 border-t border-slate-900 pt-4">
                {gameState === "aiming" ? (
                  <button
                    onClick={launchProton}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:opacity-95 text-slate-950 font-display font-black text-xs uppercase tracking-widest rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
                    <span>{isAr ? "إطلاق النواة الكونية ⚛️" : "INITIATE QUANTUM LAUNCH ⚛️"}</span>
                  </button>
                ) : (
                  <button
                    onClick={resetProton}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-800 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{isAr ? "إلغاء وإعادة محاذاة" : "ABORT & RESET PHYSICS"}</span>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {LEVELS.map((level, idx) => (
                    <button
                      key={level.id}
                      onClick={() => {
                        setActiveLevelIdx(idx);
                        resetProton();
                      }}
                      className={`py-1 rounded-lg border text-[10px] font-mono font-bold transition-all cursor-pointer ${
                        activeLevelIdx === idx
                          ? "bg-indigo-950/40 border-indigo-500 text-indigo-300"
                          : "bg-slate-900/20 border-slate-900 text-slate-500 hover:text-slate-400"
                      }`}
                    >
                      Lv. {level.id}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </>
      )}

      {/* Global Arcade High Scores Leaderboard */}
      {renderLeaderboard()}

      {/* Cosmic Cadet Training Modal */}
      {showCadetTraining && (
        <CosmicCadetTraining lang={lang} onClose={() => setShowCadetTraining(false)} />
      )}
    </div>
  );
};
