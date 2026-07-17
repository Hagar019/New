import React, { useEffect, useRef, useState } from "react";
import { Sparkles, Flame, Zap } from "lucide-react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: "circle" | "star" | "spark" | "square";
  angle: number;
  spin: number;
  opacity: number;
  decay: number;
  gravity: number;
  drag: number;
}

export default function PhysicsConfetti({ lang }: { lang: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(false);
  const [triggerInfo, setTriggerInfo] = useState<{ type: "milestone" | "streak"; value?: number } | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  // Synthesize a subtle cosmic sparkle sound using Web Audio API
  const playCosmicSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      // Cascade of sine wave oscillators simulating quantum frequency resonance
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major Harmony)
      
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        
        gain.gain.setValueAtTime(0.15, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.2);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 1.3);
      });
    } catch (e) {
      console.warn("Web Audio block:", e);
    }
  };

  const createParticles = (type: "milestone" | "streak") => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const particles: Particle[] = [];
    const colors = [
      "#06b6d4", // Cyan
      "#ec4899", // Pink
      "#eab308", // Yellow
      "#8b5cf6", // Violet
      "#10b981", // Emerald
      "#3b82f6"  // Blue
    ];

    const particleCount = type === "milestone" ? 180 : 125;

    // We launch particles from the bottom left and bottom right corners, with orbital trajectories
    for (let i = 0; i < particleCount; i++) {
      const isLeft = i % 2 === 0;
      const x = isLeft ? 0 : canvas.width;
      const y = canvas.height;

      // Physics vector calculations: velocity magnitude and angles
      // Launch angle: 45 to 75 degrees towards center
      const baseAngle = isLeft 
        ? (Math.PI / 180) * (35 + Math.random() * 40) // Left to Right
        : (Math.PI / 180) * (105 + Math.random() * 40); // Right to Left

      const speed = 12 + Math.random() * 16;
      const vx = Math.cos(baseAngle) * speed;
      const vy = -Math.sin(baseAngle) * speed;

      const size = 5 + Math.random() * 8;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shapes: Array<Particle["shape"]> = ["circle", "star", "spark", "square"];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];

      particles.push({
        x,
        y,
        vx,
        vy,
        size,
        color,
        shape,
        angle: Math.random() * Math.PI * 2,
        spin: -0.1 + Math.random() * 0.2,
        opacity: 1,
        decay: 0.008 + Math.random() * 0.012,
        gravity: 0.35 + Math.random() * 0.25, // Gravitational acceleration (g)
        drag: 0.985 + Math.random() * 0.01 // Drag coefficient
      });
    }

    particlesRef.current = particles;
    setActive(true);
    playCosmicSound();
  };

  useEffect(() => {
    const handleConfettiTrigger = (e: Event) => {
      const customEvent = e as CustomEvent;
      const detail = customEvent.detail || { type: "milestone" };
      setTriggerInfo({ type: detail.type, value: detail.count });
      createParticles(detail.type);

      // Dismiss overlay info display after 4 seconds
      setTimeout(() => {
        setTriggerInfo(null);
      }, 4000);
    };

    window.addEventListener("hagar_physics_confetti", handleConfettiTrigger);
    return () => {
      window.removeEventListener("hagar_physics_confetti", handleConfettiTrigger);
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const drawStar = (cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number, fillStyle: string) => {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
    };

    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Apply drag, gravitational force, and update velocity vectors
        p.vx *= p.drag;
        p.vy += p.gravity;
        
        // Update kinetic coordinates
        p.x += p.vx;
        p.y += p.vy;
        
        // Apply spin and fade out over time
        p.angle += p.spin;
        p.opacity -= p.decay;

        if (p.opacity <= 0 || p.y > canvas.height + p.size) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;

        if (p.shape === "circle") {
          // Atom/Electron orbital visualization
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          // Orbital ring
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.6, p.size * 0.5, Math.PI / 4, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (p.shape === "star") {
          drawStar(0, 0, 5, p.size, p.size / 2, p.color);
        } else if (p.shape === "spark") {
          // Cross-spark photons
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          ctx.moveTo(0, -p.size);
          ctx.lineTo(0, p.size);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          // Cosmic ribbon
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        animationId = requestAnimationFrame(update);
      } else {
        setActive(false);
      }
    };

    update();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [active]);

  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  if (!active && !triggerInfo) return null;

  return (
    <>
      {active && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-[99999]"
          style={{ width: "100%", height: "100%" }}
        />
      )}

      {triggerInfo && (
        <div 
          className="fixed top-24 left-1/2 -translate-x-1/2 z-[99999] p-4 bg-slate-900/95 border border-cyan-500/30 text-white rounded-3xl shadow-2xl backdrop-blur-md flex items-center gap-3.5 animate-bounce"
          style={{ direction: isRtl ? "rtl" : "ltr" }}
        >
          <div className="w-10 h-10 rounded-full bg-cyan-950/50 border border-cyan-500 flex items-center justify-center text-cyan-400">
            {triggerInfo.type === "milestone" ? (
              <Sparkles className="w-5 h-5 animate-pulse" />
            ) : (
              <Flame className="w-5 h-5 animate-pulse text-orange-400" />
            )}
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">
              {triggerInfo.type === "milestone" 
                ? (isRtl ? "إنجاز فيزيائي عظيم!" : "Quantum Milestone Reached!")
                : (isRtl ? "سلسلة علمية مستمرة!" : "Daily Physics Streak!")
              }
            </h4>
            <p className="text-[10.5px] text-slate-400 font-mono">
              {triggerInfo.type === "milestone"
                ? (isRtl ? "لقد ألغيت قفل شارة استكشاف جديدة بنجاح!" : "You have successfully forged a new knowledge badge!")
                : (isRtl ? `حافظت على سلسلة تعلمك لليوم الـ ${triggerInfo.value} بنجاح!` : `You have successfully maintained your study flow for ${triggerInfo.value} consecutive days!`)
              }
            </p>
          </div>
        </div>
      )}
    </>
  );
}
