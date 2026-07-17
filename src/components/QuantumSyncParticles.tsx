import React, { useEffect, useRef } from "react";

interface QuantumSyncParticlesProps {
  isActive: boolean;
  progress: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  mass: number;
}

export const QuantumSyncParticles: React.FC<QuantumSyncParticlesProps> = ({ isActive, progress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 120);
    let height = (canvas.height = 40);

    const particles: Particle[] = [];
    const colors = ["#22d3ee", "#818cf8", "#c084fc", "#34d399"];

    // Central attractor representing the "Cosmic Server Node"
    const attractor = {
      x: width / 2,
      y: 10,
      mass: 500,
      radius: 4,
    };

    // Spawn physics particles
    const spawnParticle = () => {
      const angle = Math.random() * Math.PI + Math.PI * 0.1; // rise up from bottom
      const distance = Math.random() * 10 + 15;
      
      particles.push({
        x: width / 2 + Math.cos(angle) * distance,
        y: height - 5,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -Math.random() * 0.8 - 0.4,
        size: Math.random() * 1.5 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        mass: Math.random() * 2 + 1,
      });
    };

    // Physic cycle loop
    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw gravity well attractor
      ctx.save();
      ctx.beginPath();
      ctx.arc(attractor.x, attractor.y, attractor.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(34, 211, 238, ${0.4 + Math.sin(Date.now() / 100) * 0.2})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#22d3ee";
      ctx.fill();
      ctx.restore();

      // Update and draw particles simulating gravity pull (F = G * m1 * m2 / r^2)
      if (particles.length < 25 && Math.random() < 0.2) {
        spawnParticle();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Compute relative vector
        const dx = attractor.x - p.x;
        const dy = attractor.y - p.y;
        const distSq = dx * dx + dy * dy + 0.1;
        const dist = Math.sqrt(distSq);

        // Gravitational Constant approximation for cosmic speed
        const G = 0.04;
        const force = (G * attractor.mass * p.mass) / distSq;

        // Apply force to acceleration and update velocity (F = m * a  => a = F / m)
        const ax = (force * (dx / dist)) / p.mass;
        const ay = (force * (dy / dist)) / p.mass;

        p.vx += ax;
        p.vy += ay;

        // Apply friction/drag simulation
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Fade particle out near attractor
        if (dist < 5) {
          p.alpha -= 0.15;
        }

        if (p.alpha <= 0 || p.y < 0 || p.y > height || p.x < 0 || p.x > width) {
          particles.splice(i, 1);
          continue;
        }

        // Render particle
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-80 z-20"
      style={{ width: "120px", height: "40px" }}
    />
  );
};
