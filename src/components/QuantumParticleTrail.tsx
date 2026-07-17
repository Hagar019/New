import React, { useEffect, useRef } from "react";

interface QuantumParticleTrailProps {
  isAcademic?: boolean;
  isHighlighted?: boolean;
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  mass: number;
}

export default function QuantumParticleTrail({ isAcademic = false, isHighlighted = false }: QuantumParticleTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; px: number; py: number; active: boolean }>({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const particles: TrailParticle[] = [];

    // Choose color scheme based on user status
    let colors = ["#6366f1", "#3b82f6", "#22d3ee"]; // indigo, blue, cyan
    if (isHighlighted) {
      colors = ["#a855f7", "#ec4899", "#22d3ee", "#f43f5e"]; // purple, pink, cyan, rose (super energetic)
    } else if (isAcademic) {
      colors = ["#f59e0b", "#fbbf24", "#d97706", "#f59e0b"]; // amber, gold, yellow
    }

    // Handle element size resizing
    const resizeCanvas = () => {
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(parent);

    // Track mouse actions
    const handleMouseEnter = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseRef.current = {
        x,
        y,
        px: x,
        py: y,
        active: true,
      };
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const mouse = mouseRef.current;
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = x;
      mouse.y = y;
      mouse.active = true;

      // Spawn particles on mouse movement
      const dx = mouse.x - mouse.px;
      const dy = mouse.y - mouse.py;
      const speed = Math.sqrt(dx * dx + dy * dy);

      // Number of particles to spawn depends on movement speed
      const numToSpawn = Math.min(Math.floor(speed / 2) + 1, 4);

      for (let i = 0; i < numToSpawn; i++) {
        // Linear interpolation for smoother trails
        const ratio = i / numToSpawn;
        const spawnX = mouse.px + dx * ratio;
        const spawnY = mouse.py + dy * ratio;

        // Spread/dispersion calculations
        const angle = Math.random() * Math.PI * 2;
        const spreadSpeed = Math.random() * 0.6 + 0.1;

        particles.push({
          x: spawnX,
          y: spawnY,
          // Give initial velocity opposite to the mouse movement slightly to simulate drag
          vx: -dx * 0.1 + Math.cos(angle) * spreadSpeed,
          vy: -dy * 0.1 + Math.sin(angle) * spreadSpeed,
          size: Math.random() * 2.2 + 0.8,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1.0,
          decay: Math.random() * 0.02 + 0.015,
          mass: Math.random() * 1.5 + 0.5,
        });
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    // Attach mouse listeners to parent
    parent.addEventListener("mouseenter", handleMouseEnter);
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mouseleave", handleMouseLeave);

    // Physics Animation Loop
    const drawTrail = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Simulate Gravitational Attraction back to the active mouse cursor!
        // This creates a spectacular interactive "orbiting orbital/gravitational trail"
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy + 10;
          const dist = Math.sqrt(distSq);

          if (dist > 2) {
            // F = G * m1 * m2 / r^2
            // Let's make G relative to the active mouse cursor
            const G = 0.15;
            const force = (G * p.mass) / distSq;

            // Apply force to velocity
            p.vx += force * (dx / dist) * 15;
            p.vy += force * (dy / dist) * 15;
          }
        }

        // Apply friction drag so they slow down gracefully
        p.vx *= 0.94;
        p.vy *= 0.94;

        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Fade particle out
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle with quantum glow
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        
        // Glow effect
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = p.color;
        
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(drawTrail);
    };

    animationFrameId = requestAnimationFrame(drawTrail);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      parent.removeEventListener("mouseenter", handleMouseEnter);
      parent.removeEventListener("mousemove", handleMouseMove);
      parent.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isAcademic, isHighlighted]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden z-0"
    />
  );
}
