import React, { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import { Play, Pause, RotateCcw, Trash2, HelpCircle, Eye, EyeOff, Sparkles, Sliders, Layers, Info } from "lucide-react";
import { Language } from "../translations";
import { triggerHaptic, hapticPresets } from "../lib/haptic";

interface GravitySimulatorProps {
  lang?: Language;
}

interface CelestialBody {
  id: string;
  name: string;
  type: "star" | "planet" | "moon" | "blackhole";
  mass: number;
  radius: number;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  trail: { x: number; y: number }[];
  isStatic?: boolean;
}

const simTranslations = {
  en: {
    tabTitle: "Cosmic Gravity Simulator",
    tabDesc: "Create stars, planets, and black holes to observe Newtonian orbital dynamics. Drag to set custom launch velocity vectors or reload system presets.",
    controls: "Simulator Control Room",
    presetTitle: "Astronomical Presets",
    physicsSettings: "Quantum Physics Parameters",
    clearSim: "Clear Cosmic Stage",
    resetSim: "Reset Current Preset",
    gravityConstant: "Gravitational Strength (G)",
    simSpeed: "Simulation Timescale / Speed",
    spawnBodyType: "Celestial Specimen Launcher",
    autoOrbit: "Auto-Calculate Orbit Velocity",
    launchInst: "Drag inside the canvas to set velocity, or click to spawn immediately with orbit speed.",
    selectedSpecimen: "Specimen Inspection",
    mass: "Specimen Mass",
    radius: "Specimen Radius",
    velocity: "Orbit Velocity",
    staticBody: "Static Core (Infinite Inertia)",
    deleteBody: "Vanish Specimen",
    closeIns: "Close Inspector",
    collisionWarning: "Frictional collision merged! Momentum conserved.",
    showTrails: "Render Orbital Trails",
    showVectors: "Render Velocity Vectors",
    autoOrbitActive: "Automatic Stable Orbit Calculation ON",
    clickToPlace: "Launch Mode",
    activeSpecimens: "Active Specimens",
    noSelected: "Click on any celestial body to inspect its physical variables in real-time.",
    presets: {
      solarSystem: "Inner Solar System",
      binaryStars: "Binary Star Core",
      keplerRings: "Accretion Disk Ring",
      chaos: "Gravitational Chaos",
      bhCatastrophe: "Event Horizon Feed"
    },
    types: {
      star: "Star / Sun",
      planet: "Main Planet",
      moon: "Orbital Moon",
      blackhole: "Gravitational Singularity"
    },
    helpTitle: "Orbital Command Reference",
    helpDrag: "1. Drag: Click and hold inside the cosmos, then pull back and release to slingshot a planet.",
    helpOrbit: "2. Auto-Orbit: Spawns planets with pre-calculated tangential velocity to keep them in orbit.",
    helpZoom: "3. Zoom & Pan: Scroll wheel to zoom. Click & drag the background to explore deep space.",
    helpMerge: "4. Accretion: When bodies touch, they merge into a single larger body conserving momentum."
  },
  ar: {
    tabTitle: "محاكي الجاذبية الكونية التفاعلي",
    tabDesc: "أطلق النجوم والكواكب والثقوب السوداء لمشاهدة ديناميكيات الميكانيكا المدارية لنيوتن في الوقت الفعلي. اسحب لتحديد متجه سرعة الإطلاق.",
    controls: "غرفة التحكم بالمحاكاة",
    presetTitle: "السيناريوهات الجاهزة",
    physicsSettings: "محددات الفيزياء الكمية",
    clearSim: "تطهير الساحة الكونية",
    resetSim: "إعادة تعيين السيناريو",
    gravityConstant: "ثابت الجاذبية العام (G)",
    simSpeed: "سرعة المحاكاة والمقياس الزمني",
    spawnBodyType: "قاذف الأجرام السماوية المدارية",
    autoOrbit: "حساب سرعة المدار تلقائياً",
    launchInst: "اسحب داخل الفضاء لرسم متجه السرعة والاتجاه، أو انقر للإطلاق الفوري بالسرعة المدارية.",
    selectedSpecimen: "تفاصيل وبينات الجرم السماوي",
    mass: "كتلة الجرم",
    radius: "نصف قطر الجرم",
    velocity: "السرعة المدارية الحالية",
    staticBody: "تثبيت الجرم (موقع غير قابل للتحريك)",
    deleteBody: "محو الجرم السماوي",
    closeIns: "إغلاق المفتش",
    collisionWarning: "تم اندماج فلكي! تم حفظ الزخم الخطي الكلي.",
    showTrails: "عرض مسارات المدارات",
    showVectors: "عرض متجهات السرعة الحالية",
    autoOrbitActive: "تفعيل الحساب التلقائي للمدار المستقر",
    clickToPlace: "نمط الإطلاق",
    activeSpecimens: "الأجرام السماوية النشطة",
    noSelected: "انقر على أي جرم سماوي في المحاكي لمعاينة وضبط متغيراته الفيزيائية الحركية.",
    presets: {
      solarSystem: "النظام الشمسي الداخلي",
      binaryStars: "ثنائي النجوم المتراقص",
      keplerRings: "حلقة القرص المزود الكوني",
      chaos: "الفوضى الجاذبية العشوائية",
      bhCatastrophe: "افتراس الثقب الأسود"
    },
    types: {
      star: "نجم / شمس عظمى",
      planet: "كوكب رئيسي",
      moon: "قمر تودد صغير",
      blackhole: "تفرد ثقب أسود هائل"
    },
    helpTitle: "كتيب إرشادات الملاحة الكونية",
    helpDrag: "1. السحب والإطلاق: اضغط واسحب للخلف لرسم سهم السرعة والاتجاه لرمي كوكب كالمقلاع.",
    helpOrbit: "2. المدار التلقائي: يقوم بحساب السرعة المماسية المناسبة للدوران حول أثقل جرم سماوي.",
    helpZoom: "3. التكبير والتحريك: استخدم بكرة الفأرة للتكبير، والضغط مع السحب في الخلفية للتنقل بالفضاء.",
    helpMerge: "4. الاندماج الفلكي: عند ملامسة الأجرام لبعضها تندمج لتشكل جرماً أكبر مع الحفاظ على الزخم."
  }
};

export default function GravitySimulator({ lang = "en" }: GravitySimulatorProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePreset, setActivePreset] = useState<string>("solarSystem");
  const [activeSimMode, setActiveSimMode] = useState<"orbits" | "freefall">("orbits");
  
  // Simulation Constants
  const [gravityG, setGravityG] = useState(0.8);
  const [timeStepDt, setTimeStepDt] = useState(0.5);
  
  // Custom Spawn Type & State
  const [spawnType, setSpawnType] = useState<"star" | "planet" | "moon" | "blackhole">("planet");
  const [autoOrbit, setAutoOrbit] = useState(true);
  
  // Visual Toggles
  const [showTrails, setShowTrails] = useState(true);
  const [showVectors, setShowVectors] = useState(false);
  const [showHelp, setShowHelp] = useState(true);
  
  // Active selection
  const [selectedBodyId, setSelectedBodyId] = useState<string | null>(null);
  
  // Logs & Notifications
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Refs for D3 layout and real-time animation loops
  const svgRef = useRef<SVGSVGElement | null>(null);
  const viewportRef = useRef<SVGGElement | null>(null);
  const bodiesRef = useRef<CelestialBody[]>([]);
  const requestRef = useRef<number | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const timeStepDtRef = useRef(timeStepDt);
  const gravityGRef = useRef(gravityG);

  // Drag interaction refs for spawning
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const [dragCurrent, setDragCurrent] = useState<{ start: { x: number; y: number }; end: { x: number; y: number } } | null>(null);

  const t = simTranslations[lang];
  const isAr = lang === "ar";

  // Synchronize play/pause and physics variables into refs
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { timeStepDtRef.current = timeStepDt; }, [timeStepDt]);
  useEffect(() => { gravityGRef.current = gravityG; }, [gravityG]);

  // Load Presets
  const loadPreset = (presetName: string) => {
    setActivePreset(presetName);
    setSelectedBodyId(null);
    let newBodies: CelestialBody[] = [];

    const G_val = gravityGRef.current;

    switch (presetName) {
      case "solarSystem":
        // Central Star
        newBodies.push({
          id: "star_sun",
          name: isAr ? "شمس هليوس" : "Helios Star",
          type: "star",
          mass: 20000,
          radius: 25,
          color: "#f97316",
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          trail: [],
          isStatic: true
        });

        // Venus analogue
        newBodies.push({
          id: "planet_venus",
          name: isAr ? "الزهرة الكبريتي" : "Venus Analogue",
          type: "planet",
          mass: 12,
          radius: 6,
          color: "#fbbf24",
          x: -110,
          y: 0,
          vx: 0,
          vy: -Math.sqrt((G_val * 20000) / 110),
          trail: []
        });

        // Earth & Moon analogue
        newBodies.push({
          id: "planet_earth",
          name: isAr ? "الأرض المائية" : "Gaia (Earth)",
          type: "planet",
          mass: 20,
          radius: 8,
          color: "#38bdf8",
          x: 180,
          y: 0,
          vx: 0,
          vy: Math.sqrt((G_val * 20000) / 180),
          trail: []
        });

        newBodies.push({
          id: "moon_earth",
          name: isAr ? "لونا الفضي" : "Selene (Moon)",
          type: "moon",
          mass: 0.15,
          radius: 3.2,
          color: "#94a3b8",
          x: 180,
          y: 22,
          vx: Math.sqrt((G_val * 20000) / 180) + Math.sqrt((G_val * 20) / 22),
          vy: 0,
          trail: []
        });

        // Mars analogue
        newBodies.push({
          id: "planet_mars",
          name: isAr ? "المريخ الأحمر" : "Ares (Mars)",
          type: "planet",
          mass: 8,
          radius: 5,
          color: "#f43f5e",
          x: 0,
          y: 260,
          vx: -Math.sqrt((G_val * 20000) / 260),
          vy: 0,
          trail: []
        });
        break;

      case "binaryStars":
        // Two massive stars revolving around mutual barycenter
        newBodies.push({
          id: "star_alpha",
          name: isAr ? "النجم القرمزي أ" : "Star Alpha",
          type: "star",
          mass: 10000,
          radius: 16,
          color: "#ec4899",
          x: -120,
          y: 0,
          vx: 0,
          vy: 2.1,
          trail: []
        });
        newBodies.push({
          id: "star_beta",
          name: isAr ? "النجم الفيروزي ب" : "Star Beta",
          type: "star",
          mass: 10000,
          radius: 16,
          color: "#06b6d4",
          x: 120,
          y: 0,
          vx: 0,
          vy: -2.1,
          trail: []
        });
        break;

      case "keplerRings":
        // Central immense Sun with a cloud / disc of small fragments
        newBodies.push({
          id: "ring_sun",
          name: isAr ? "العملاق المستعر" : "Supermassive Sun",
          type: "star",
          mass: 45000,
          radius: 32,
          color: "#e11d48",
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          trail: [],
          isStatic: true
        });

        // Generate concentric orbital debris rings
        for (let i = 0; i < 45; i++) {
          const r = 90 + i * 4.5;
          const angle = Math.random() * Math.PI * 2;
          const px = r * Math.cos(angle);
          const py = r * Math.sin(angle);
          const orbitV = Math.sqrt((G_val * 45000) / r);
          const pvx = -orbitV * Math.sin(angle);
          const pvy = orbitV * Math.cos(angle);

          newBodies.push({
            id: `debris_${i}_${Date.now()}`,
            name: `${isAr ? "شظية" : "Debris"} ${i+1}`,
            type: "moon",
            mass: 0.1,
            radius: 2.2,
            color: ["#cbd5e1", "#818cf8", "#22d3ee", "#e2e8f0"][Math.floor(Math.random() * 4)],
            x: px,
            y: py,
            vx: pvx,
            vy: pvy,
            trail: []
          });
        }
        break;

      case "chaos":
        // Random multi-body layout with equivalent larger masses
        newBodies.push({
          id: "chaos_1",
          name: isAr ? "قرص الطاقة الأزرق" : "Heavy Cyan",
          type: "star",
          mass: 6000,
          radius: 14,
          color: "#06b6d4",
          x: -150,
          y: -100,
          vx: 1.0,
          vy: -1.2,
          trail: []
        });
        newBodies.push({
          id: "chaos_2",
          name: isAr ? "الجرم الأرجواني" : "Heavy Purple",
          type: "star",
          mass: 7500,
          radius: 15,
          color: "#8b5cf6",
          x: 150,
          y: 120,
          vx: -1.2,
          vy: 1.1,
          trail: []
        });
        newBodies.push({
          id: "chaos_3",
          name: isAr ? "المقذوف الكهرومغناطيسي" : "Heavy Amber",
          type: "star",
          mass: 8000,
          radius: 15.5,
          color: "#f59e0b",
          x: 0,
          y: -20,
          vx: 0.5,
          vy: 0.8,
          trail: []
        });
        break;

      case "bhCatastrophe":
        // Giant black hole eating star system
        newBodies.push({
          id: "bh_singularity",
          name: isAr ? "متفرد الثقب الأسود الغول" : "Gargantua Singularity",
          type: "blackhole",
          mass: 90000,
          radius: 16,
          color: "#0f172a",
          x: -120,
          y: 0,
          vx: 0.2,
          vy: 0.1,
          trail: [],
          isStatic: true
        });

        // A small sun orbiting in danger zones
        newBodies.push({
          id: "bh_star",
          name: isAr ? "النجم الضحية" : "Victim Dwarf Star",
          type: "star",
          mass: 8000,
          radius: 12,
          color: "#fb923c",
          x: 140,
          y: -50,
          vx: -1.0,
          vy: Math.sqrt((G_val * 90000) / 200),
          trail: []
        });

        newBodies.push({
          id: "bh_planet1",
          name: isAr ? "حطام كوكبي أ" : "Escaping World A",
          type: "planet",
          mass: 25,
          radius: 7,
          color: "#10b981",
          x: 230,
          y: 10,
          vx: -0.8,
          vy: Math.sqrt((G_val * 90000) / 350),
          trail: []
        });
        break;

      default:
        break;
    }

    bodiesRef.current = newBodies;
  };

  // Run initial preset loading
  useEffect(() => {
    loadPreset("solarSystem");
  }, []);

  // Set up the D3 SVG with Zoom, mouse dragging, and vector launcher
  useEffect(() => {
    if (!svgRef.current || !viewportRef.current) return;

    const svg = d3.select(svgRef.current);
    const viewport = d3.select(viewportRef.current);

    // D3 Zoom handler
    const zoom = d3.zoom()
      .scaleExtent([0.08, 12])
      .on("zoom", (event) => {
        viewport.attr("transform", event.transform);
      });

    svg.call(zoom as any);

    // Center the viewport initially
    const width = svgRef.current.clientWidth || 700;
    const height = svgRef.current.clientHeight || 500;
    svg.call(zoom.transform as any, d3.zoomIdentity.translate(width / 2, height / 2).scale(1.1));

    // Handle Resize
    const handleResize = () => {
      const w = svgRef.current?.clientWidth || 700;
      const h = svgRef.current?.clientHeight || 500;
      // Do not force reset zoom, but keep viewport centered.
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Gravity Newtonian Engine Physics Calculation
  const runPhysicsStep = () => {
    const bodies = bodiesRef.current;
    if (bodies.length === 0) return;

    const G = gravityGRef.current;
    const dt = timeStepDtRef.current;

    const forcesX = new Array(bodies.length).fill(0);
    const forcesY = new Array(bodies.length).fill(0);

    const mergedBodyIds = new Set<string>();

    // Calculate gravitational forces between pairs of bodies
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const b1 = bodies[i];
        const b2 = bodies[j];

        if (mergedBodyIds.has(b1.id) || mergedBodyIds.has(b2.id)) continue;

        const dx = b2.x - b1.x;
        const dy = b2.y - b1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Collision Check: merge the bodies!
        if (dist < (b1.radius + b2.radius)) {
          // Identify larger and smaller mass
          const [larger, smaller] = b1.mass >= b2.mass ? [b1, b2] : [b2, b1];
          
          mergedBodyIds.add(smaller.id);

          // Conserve momentum: m_new = m1 + m2. v_new = (m1*v1 + m2*v2) / m_new
          const totalMass = larger.mass + smaller.mass;
          
          if (!larger.isStatic) {
            larger.vx = (larger.vx * larger.mass + smaller.vx * smaller.mass) / totalMass;
            larger.vy = (larger.vy * larger.mass + smaller.vy * smaller.mass) / totalMass;
            larger.x = (larger.x * larger.mass + smaller.x * smaller.mass) / totalMass;
            larger.y = (larger.y * larger.mass + smaller.y * smaller.mass) / totalMass;
          }

          larger.mass = totalMass;
          
          // Radius expands slightly proportional to combined volume/mass (cube root or squareroot)
          larger.radius = Math.max(larger.radius, Math.min(larger.radius + smaller.radius * 0.35, 70));
          
          // If the larger body absorbs a black hole, or is a black hole, ensure it is set correctly
          if (smaller.type === "blackhole") {
            larger.type = "blackhole";
            larger.color = "#0f172a";
          }

          // Trigger collision toast and haptic vibration feedback
          triggerHaptic(hapticPresets.heavy);
          setAlertMsg(`${t.collisionWarning} ("${smaller.name}" ➔ "${larger.name}")`);
          setTimeout(() => setAlertMsg(null), 3800);
          continue;
        }

        // Standard Newtonian Gravitational Pull
        // Avoid division by zero
        if (dist > 1) {
          const forceMag = (G * b1.mass * b2.mass) / (dist * dist);
          const fx = forceMag * (dx / dist);
          const fy = forceMag * (dy / dist);

          forcesX[i] += fx;
          forcesY[i] += fy;

          forcesX[j] -= fx;
          forcesY[j] -= fy;
        }
      }
    }

    // Filter out merged bodies
    const survivingBodies = bodies.filter(b => !mergedBodyIds.has(b.id));

    // Update coordinates, velocities, and orbital paths
    for (let i = 0; i < survivingBodies.length; i++) {
      const b = survivingBodies[i];
      const originalIdx = bodies.findIndex(ob => ob.id === b.id);

      if (b.isStatic) {
        b.vx = 0;
        b.vy = 0;
      } else if (originalIdx !== -1) {
        // Compute acceleration a = F/m
        const ax = forcesX[originalIdx] / b.mass;
        const ay = forcesY[originalIdx] / b.mass;

        b.vx += ax * dt;
        b.vy += ay * dt;

        b.x += b.vx * dt;
        b.y += b.vy * dt;
      }

      // Record past positions for orbital trails
      if (showTrails) {
        b.trail.push({ x: b.x, y: b.y });
        if (b.trail.length > 150) {
          b.trail.shift();
        }
      } else {
        b.trail = [];
      }
    }

    bodiesRef.current = survivingBodies;
  };

  // Perform continuous DOM updates with D3 in a high-speed requestAnimationFrame loop
  const gameLoop = () => {
    if (isPlayingRef.current) {
      runPhysicsStep();
    }

    const viewport = d3.select(viewportRef.current);
    const bodies = bodiesRef.current;

    // Draw / update trails
    if (showTrails) {
      const trailData = bodies.map(b => ({
        id: b.id,
        color: b.color,
        points: [...b.trail]
      })).filter(t => t.points.length > 1);

      const lineGenerator = d3.line<{ x: number; y: number }>()
        .x(d => d.x)
        .y(d => d.y);

      const trails = viewport.selectAll(".orbital-trail")
        .data(trailData, (d: any) => d.id);

      trails.exit().remove();

      trails.enter()
        .append("path")
        .attr("class", "orbital-trail")
        .attr("fill", "none")
        .attr("stroke", (d: any) => d.color)
        .attr("stroke-width", 1.2)
        .attr("stroke-dasharray", "2,3")
        .attr("opacity", 0.45)
        .merge(trails as any)
        .attr("d", (d: any) => lineGenerator(d.points));
    } else {
      viewport.selectAll(".orbital-trail").remove();
    }

    // Render speed indicator vector arrows
    if (showVectors) {
      const vectorData = bodies.map(b => ({
        id: b.id,
        x1: b.x,
        y1: b.y,
        x2: b.x + b.vx * 12,
        y2: b.y + b.vy * 12,
        color: b.color
      }));

      const vectors = viewport.selectAll(".velocity-vector")
        .data(vectorData, (d: any) => d.id);

      vectors.exit().remove();

      vectors.enter()
        .append("line")
        .attr("class", "velocity-vector")
        .attr("stroke-width", 1.8)
        .attr("marker-end", "url(#arrowhead)")
        .merge(vectors as any)
        .attr("x1", (d: any) => d.x1)
        .attr("y1", (d: any) => d.y1)
        .attr("x2", (d: any) => d.x2)
        .attr("y2", (d: any) => d.y2)
        .attr("stroke", (d: any) => d.color);
    } else {
      viewport.selectAll(".velocity-vector").remove();
    }

    // Render celestial circles (bodies)
    const bodySelection = viewport.selectAll(".celestial-group")
      .data(bodies, (d: any) => d.id);

    // Handle deletion
    bodySelection.exit().remove();

    // Create new elements (enter)
    const enterGroups = bodySelection.enter()
      .append("g")
      .attr("class", "celestial-group")
      .style("cursor", "pointer")
      .on("click", (event, d) => {
        event.stopPropagation();
        setSelectedBodyId((d as any).id);
      });

    // 1. Atmosphere Glow ring
    enterGroups.append("circle")
      .attr("class", "atmosphere-glow")
      .attr("fill", "none")
      .attr("opacity", 0.25);

    // 2. Core Sphere
    enterGroups.append("circle")
      .attr("class", "body-core")
      .attr("stroke", "#020617")
      .attr("stroke-width", 1.5);

    // 3. Label Text
    enterGroups.append("text")
      .attr("class", "body-label")
      .attr("text-anchor", "middle")
      .attr("font-family", "monospace")
      .attr("font-weight", "500")
      .attr("font-size", "9.5px")
      .attr("fill", "#e2e8f0");

    // Merge enter + update
    const mergedGroups = enterGroups.merge(bodySelection as any);

    // Move group to proper coordinates
    mergedGroups.attr("transform", (d: any) => `translate(${d.x}, ${d.y})`);

    // Update Core Sphere attributes
    mergedGroups.select(".body-core")
      .attr("r", (d: any) => d.radius)
      .attr("fill", (d: any) => d.color)
      .style("filter", (d: any) => d.type === "blackhole" ? "drop-shadow(0 0 10px #f43f5e)" : "none")
      .attr("stroke", (d: any) => d.type === "blackhole" ? "#ec4899" : d.isStatic ? "#e2e8f0" : "#020617")
      .attr("stroke-dasharray", (d: any) => d.isStatic ? "3,2" : "none");

    // Update Glow Rings
    mergedGroups.select(".atmosphere-glow")
      .attr("r", (d: any) => d.radius * (d.type === "star" ? 2.4 : d.type === "blackhole" ? 3.0 : 1.35))
      .attr("fill", (d: any) => d.color)
      .attr("opacity", (d: any) => d.type === "star" ? 0.35 : d.type === "blackhole" ? 0.45 : 0.08);

    // Update Labels
    mergedGroups.select(".body-label")
      .text((d: any) => d.name)
      .attr("dy", (d: any) => -d.radius - 6);

    requestRef.current = requestAnimationFrame(gameLoop);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [showTrails, showVectors]);

  // Click & Drag Canvas Interactions for Slingshot Launching or Spawning
  const handleSvgMouseDown = (event: React.MouseEvent<SVGSVGElement>) => {
    // If the click is targetting an existing celestial body, don't trigger drag launcher
    const target = event.target as SVGElement;
    if (target.classList.contains("body-core") || target.classList.contains("atmosphere-glow")) {
      return;
    }

    if (!svgRef.current || !viewportRef.current) return;

    // Get transformed coordinate in viewport space
    const [clickX, clickY] = d3.pointer(event.nativeEvent, viewportRef.current);

    dragStartRef.current = { x: clickX, y: clickY };

    if (autoOrbit) {
      // Direct Spawn immediately with stable orbit velocity
      spawnCelestialBody(clickX, clickY, 0, 0, true);
      dragStartRef.current = null;
    } else {
      setDragCurrent({
        start: { x: clickX, y: clickY },
        end: { x: clickX, y: clickY }
      });
    }
  };

  const handleSvgMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    if (!dragStartRef.current || !viewportRef.current) return;

    const [currentX, currentY] = d3.pointer(event.nativeEvent, viewportRef.current);
    setDragCurrent({
      start: dragStartRef.current,
      end: { x: currentX, y: currentY }
    });
  };

  const handleSvgMouseUp = (event: React.MouseEvent<SVGSVGElement>) => {
    if (!dragStartRef.current) return;

    const [releaseX, releaseY] = d3.pointer(event.nativeEvent, viewportRef.current);

    // Slingshot physics: Launch velocity is proportional to pull distance (opposing direction)
    const dx = dragStartRef.current.x - releaseX;
    const dy = dragStartRef.current.y - releaseY;

    // Scale velocity
    const vx = dx * 0.12;
    const vy = dy * 0.12;

    spawnCelestialBody(dragStartRef.current.x, dragStartRef.current.y, vx, vy, false);

    dragStartRef.current = null;
    setDragCurrent(null);
  };

  // Celestial Body Spawner Logic
  const spawnCelestialBody = (
    posX: number,
    posY: number,
    initialVx: number,
    initialVy: number,
    applyAutoOrbit: boolean
  ) => {
    const bodies = bodiesRef.current;
    
    // Choose physical defaults based on specimen type
    let mass = 50;
    let radius = 7;
    let color = "#38bdf8";
    let defaultName = "World";

    if (spawnType === "star") {
      mass = 12000;
      radius = 18;
      color = "#f97316";
      defaultName = isAr ? "نجم ساخن" : "Helios Specimen";
    } else if (spawnType === "planet") {
      mass = 150;
      radius = 9;
      color = "#10b981";
      defaultName = isAr ? "كوكب مداري" : "Planet Specimen";
    } else if (spawnType === "moon") {
      mass = 1.5;
      radius = 4;
      color = "#94a3b8";
      defaultName = isAr ? "قمر صغير" : "Luna Specimen";
    } else if (spawnType === "blackhole") {
      mass = 60000;
      radius = 14;
      color = "#1e1b4b";
      defaultName = isAr ? "تفرد منهار" : "Singularity Specimen";
    }

    let finalVx = initialVx;
    let finalVy = initialVy;

    // Stable Circular Orbit velocity calculation
    if (applyAutoOrbit && bodies.length > 0) {
      // Find heaviest celestial body as central attractor
      let attractor = bodies[0];
      for (const b of bodies) {
        if (b.mass > attractor.mass) attractor = b;
      }

      const dx = posX - attractor.x;
      const dy = posY - attractor.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > attractor.radius + 5) {
        // v_orbit = sqrt( G * M_attractor / distance )
        const speed = Math.sqrt((gravityGRef.current * attractor.mass) / distance);
        
        // Circular direction is tangential perpendicular (dy/d, -dx/d)
        finalVx = attractor.vx - speed * (dy / distance);
        finalVy = attractor.vy + speed * (dx / distance);
      }
    }

    const newBody: CelestialBody = {
      id: "cel_" + Date.now() + "_" + Math.floor(Math.random()*1000),
      name: `${defaultName} #${bodies.length + 1}`,
      type: spawnType,
      mass,
      radius,
      color,
      x: posX,
      y: posY,
      vx: finalVx,
      vy: finalVy,
      trail: []
    };

    bodiesRef.current = [...bodies, newBody];

    // Trigger haptic vibration based on celestial weight
    if (spawnType === "blackhole") {
      triggerHaptic(hapticPresets.heavy);
    } else if (spawnType === "star") {
      triggerHaptic(hapticPresets.medium);
    } else if (spawnType === "planet") {
      triggerHaptic(hapticPresets.medium);
    } else {
      triggerHaptic(hapticPresets.light);
    }

    // Dispatch quest progress event
    window.dispatchEvent(
      new CustomEvent("hagar_quest_progress", {
        detail: { type: "gravity_sim", specimen: spawnType }
      })
    );
  };

  // Inspect Selected Specimen properties
  const selectedBody = bodiesRef.current.find(b => b.id === selectedBodyId);

  const updateSelectedBody = (updatedProps: Partial<CelestialBody>) => {
    bodiesRef.current = bodiesRef.current.map(b => {
      if (b.id === selectedBodyId) {
        const next = { ...b, ...updatedProps };
        // bound radius
        if (next.radius) next.radius = Math.max(2, Math.min(next.radius, 100));
        if (next.mass) next.mass = Math.max(0.1, Math.min(next.mass, 999999));
        return next;
      }
      return b;
    });
  };

  const deleteSelectedBody = () => {
    if (!selectedBodyId) return;
    triggerHaptic(hapticPresets.error);
    bodiesRef.current = bodiesRef.current.filter(b => b.id !== selectedBodyId);
    setSelectedBodyId(null);
  };

  return (
    <div className="space-y-6" id="cosmic-gravity-simulator" style={{ direction: isAr ? "rtl" : "ltr" }}>
      
      {/* Header and short instructions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
        <div>
          <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
            <span>{t.tabTitle}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            {t.tabDesc}
          </p>
        </div>

        {/* Floating Quick Warning Bar */}
        {alertMsg && (
          <div className="bg-indigo-950/90 border border-indigo-500/20 text-indigo-300 text-[10.5px] px-3.5 py-1.5 rounded-xl font-mono flex items-center gap-2 shadow-lg animate-bounce">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            {alertMsg}
          </div>
        )}
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex gap-2 p-1 bg-slate-900/60 border border-slate-800/80 rounded-2xl max-w-md">
        <button
          onClick={() => {
            setActiveSimMode("orbits");
            triggerHaptic(hapticPresets.light);
          }}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSimMode === "orbits"
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
              : "text-slate-400 hover:text-white hover:bg-slate-900/40"
          }`}
        >
          <span>🪐</span>
          <span>{isAr ? "محاكي المدارات الكونية" : "Cosmic Orbits"}</span>
        </button>
        <button
          onClick={() => {
            setActiveSimMode("freefall");
            triggerHaptic(hapticPresets.light);
          }}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSimMode === "freefall"
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
              : "text-slate-400 hover:text-white hover:bg-slate-900/40"
          }`}
        >
          <span>🍏</span>
          <span>{isAr ? "صندوق محاكاة السقوط الحر" : "Free Fall Sandbox"}</span>
        </button>
      </div>

      {activeSimMode === "orbits" ? (
        /* Grid Layout for Simulator Canvas and Side Controls */
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Sandbox SVG Canvas Arena */}
        <div className="xl:col-span-8 space-y-4">
          <div className="bg-slate-950 rounded-3xl border border-slate-900 overflow-hidden shadow-2xl relative">
            
            {/* Top Bar inside sandbox: toggle and labels */}
            <div className="absolute top-4 left-4 right-4 z-20 flex justify-between gap-4 items-center pointer-events-none">
              
              {/* Dynamic launch state label */}
              <div className="px-3 py-1.5 bg-slate-900/90 border border-slate-800 rounded-xl text-[10px] font-mono font-medium text-slate-300 flex items-center gap-2 select-none shadow">
                <span className={`w-2 h-2 rounded-full ${autoOrbit ? "bg-emerald-400 animate-pulse" : "bg-cyan-400"}`} />
                <span>{autoOrbit ? t.autoOrbitActive : t.clickToPlace}</span>
              </div>

              {/* Spawn Specimen type overview */}
              <div className="px-3 py-1.5 bg-slate-900/90 border border-slate-800 rounded-xl text-[10px] font-mono font-medium text-slate-300 flex items-center gap-1.5 select-none shadow">
                <span>{t.activeSpecimens}:</span>
                <span className="text-cyan-400 font-bold">{bodiesRef.current.length}</span>
              </div>
            </div>

            {/* D3 SVG Element Arena */}
            <svg
              ref={svgRef}
              className="w-full h-[480px] bg-slate-950 sm:h-[550px] relative outline-none cursor-crosshair block select-none"
              onMouseDown={handleSvgMouseDown}
              onMouseMove={handleSvgMouseMove}
              onMouseUp={handleSvgMouseUp}
            >
              {/* Marker definitions for velocity vectors */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="8"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 8 3, 0 6" fill="#cbd5e1" />
                </marker>
              </defs>

              {/* Star dust visual noise (Subtle backdrop stars) */}
              <g className="background-stars pointer-events-none opacity-20">
                <circle cx="10%" cy="20%" r="1" fill="#fff" />
                <circle cx="85%" cy="15%" r="1.5" fill="#fff" />
                <circle cx="45%" cy="80%" r="0.8" fill="#fff" />
                <circle cx="75%" cy="65%" r="1.2" fill="#fff" />
                <circle cx="15%" cy="75%" r="1" fill="#fff" />
                <circle cx="50%" cy="30%" r="2" fill="#f59e0b" />
              </g>

              {/* Visual drag launch line */}
              {dragCurrent && (
                <g className="launch-vector-preview pointer-events-none">
                  {/* Pull direction line */}
                  <line
                    x1={dragCurrent.start.x}
                    y1={dragCurrent.start.y}
                    x2={dragCurrent.end.x}
                    y2={dragCurrent.end.y}
                    stroke="#f43f5e"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                  />
                  {/* Slingshot resulting launch direction arrow */}
                  <line
                    x1={dragCurrent.start.x}
                    y1={dragCurrent.start.y}
                    x2={dragCurrent.start.x + (dragCurrent.start.x - dragCurrent.end.x)}
                    y2={dragCurrent.start.y + (dragCurrent.start.y - dragCurrent.end.y)}
                    stroke="#10b981"
                    strokeWidth="2.5"
                    markerEnd="url(#arrowhead)"
                  />
                  {/* Origin crosshair */}
                  <circle cx={dragCurrent.start.x} cy={dragCurrent.start.y} r="5" fill="#10b981" opacity="0.8" />
                </g>
              )}

              {/* Primary viewport group for all D3 dynamic components */}
              <g ref={viewportRef} className="viewport" />
            </svg>

            {/* Bottom Floating Canvas Action Panel */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 p-2 rounded-2xl shadow-lg">
              {/* Play Pause Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`p-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                    isPlaying ? "bg-amber-600 hover:bg-amber-500 text-slate-950" : "bg-cyan-500 hover:bg-cyan-400 text-slate-950"
                  }`}
                  title={isPlaying ? "Pause Simulation" : "Resume Simulation"}
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950" />}
                  <span className="hidden sm:inline font-bold font-display uppercase text-[10px]">
                    {isPlaying ? (isAr ? "إيقاف مؤقت" : "PAUSE") : (isAr ? "تشغيل" : "RESUME")}
                  </span>
                </button>

                <button
                  onClick={() => loadPreset(activePreset)}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-700 cursor-pointer transition-all flex items-center gap-1.5"
                  title="Reset preset to default values"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline text-[10px] font-bold font-mono">{isAr ? "تصفير" : "RELOAD"}</span>
                </button>

                <button
                  onClick={() => {
                    bodiesRef.current = [];
                    setSelectedBodyId(null);
                  }}
                  className="p-2.5 bg-red-950/40 hover:bg-red-950/80 text-red-400 rounded-xl border border-red-500/10 cursor-pointer transition-all flex items-center gap-1.5"
                  title="Clear cosmic sandbox"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline text-[10px] font-bold font-mono">{isAr ? "تطهير" : "CLEAR"}</span>
                </button>
              </div>

              {/* Simulation Timescale Speed Selector */}
              <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-850/80 text-xs text-slate-300 font-mono shadow-inner">
                <span className="text-[10px] text-slate-500 font-bold uppercase">{isAr ? "السرعة:" : "SPEED:"}</span>
                <span className="text-cyan-400 font-bold min-w-[36px] text-center">{timeStepDt.toFixed(2)}x</span>
                <div className="flex gap-1">
                  {[0.1, 0.5, 1.0, 2.5, 5.0].map((spd) => {
                    const isActive = Math.abs(timeStepDt - spd) < 0.05;
                    return (
                      <button
                        key={spd}
                        onClick={() => setTimeStepDt(spd)}
                        className={`text-[9.5px] px-2 py-0.5 rounded cursor-pointer transition-all font-bold ${
                          isActive
                            ? "bg-cyan-500 text-slate-950 shadow"
                            : "bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-850"
                        }`}
                        title={isAr ? `تعيين السرعة لـ ${spd}x` : `Set timescale to ${spd}x`}
                      >
                        {spd}x
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rendering Filters */}
              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => setShowTrails(!showTrails)}
                  className={`p-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer border ${
                    showTrails ? "bg-slate-850 text-cyan-400 border-cyan-500/20" : "bg-slate-950 text-slate-500 border-transparent"
                  }`}
                  title="Toggle Trails display"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono hidden md:inline">{isAr ? "مدارات" : "TRAILS"}</span>
                </button>

                <button
                  onClick={() => setShowVectors(!showVectors)}
                  className={`p-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer border ${
                    showVectors ? "bg-slate-850 text-cyan-400 border-cyan-500/20" : "bg-slate-950 text-slate-500 border-transparent"
                  }`}
                  title="Toggle Velocity Vectors arrows"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono hidden md:inline">{isAr ? "متجهات" : "VECTORS"}</span>
                </button>

                <button
                  onClick={() => setShowHelp(!showHelp)}
                  className={`p-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer border ${
                    showHelp ? "bg-slate-850 text-indigo-400 border-indigo-500/20" : "bg-slate-950 text-slate-500 border-transparent"
                  }`}
                  title="Toggle Help Commands"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono hidden md:inline">{isAr ? "دليل" : "HELP"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Sandbox Help Box */}
          {showHelp && (
            <div className="bg-slate-900/40 border border-slate-900 p-4 rounded-2xl text-left space-y-2 animate-fade-in text-xs">
              <h4 className="font-bold text-slate-200 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-cyan-400" />
                <span>{t.helpTitle}</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-slate-400 font-sans leading-relaxed text-[11px]">
                <span>{t.helpDrag}</span>
                <span>{t.helpOrbit}</span>
                <span>{t.helpZoom}</span>
                <span>{t.helpMerge}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Configuration Sidebar */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* Preset Scenario Selector */}
          <div className="cosmic-panel p-5 rounded-2xl border border-slate-900 space-y-3.5 text-left">
            <h3 className="text-xs uppercase font-mono tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>{t.presetTitle}</span>
            </h3>

            <div className="space-y-1.5">
              {Object.keys(t.presets).map((key) => {
                const presetLabel = (t.presets as any)[key];
                const isActive = activePreset === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      loadPreset(key);
                      setActivePreset(key);
                    }}
                    className={`w-full px-3 py-2 text-xs font-semibold rounded-xl text-left transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? "bg-slate-800 text-white border-l-4 border-cyan-500 font-bold"
                        : "bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                    }`}
                  >
                    <span>{presetLabel}</span>
                    <Sparkles className={`w-3 h-3 ${isActive ? "text-cyan-400 animate-spin" : "text-slate-700"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Specimen Launcher Setup */}
          <div className="cosmic-panel p-5 rounded-2xl border border-slate-900 space-y-4 text-left">
            <h3 className="text-xs uppercase font-mono tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>{t.spawnBodyType}</span>
            </h3>

            <p className="text-[10.5px] text-slate-400 leading-relaxed font-sans">
              {t.launchInst}
            </p>

            {/* Specimen Type selection buttons */}
            <div className="grid grid-cols-2 gap-2">
              {(["star", "planet", "moon", "blackhole"] as const).map((type) => {
                const isActive = spawnType === type;
                let colorClass = "border-cyan-500/20 text-slate-400";
                if (isActive) {
                  if (type === "star") colorClass = "bg-amber-950/40 text-amber-300 border-amber-500";
                  if (type === "planet") colorClass = "bg-emerald-950/40 text-emerald-300 border-emerald-500";
                  if (type === "moon") colorClass = "bg-slate-800 text-slate-200 border-slate-500";
                  if (type === "blackhole") colorClass = "bg-purple-950/40 text-purple-300 border-purple-500";
                }
                return (
                  <button
                    key={type}
                    onClick={() => setSpawnType(type)}
                    className={`p-2.5 rounded-xl border font-mono text-xs cursor-pointer transition-all font-semibold capitalize text-center ${
                      isActive ? "shadow-md scale-[1.02] border-2" : "bg-slate-950 hover:bg-slate-900 hover:text-slate-300"
                    } ${colorClass}`}
                  >
                    {(t.types as any)[type] || type}
                  </button>
                );
              })}
            </div>

            {/* Auto-calculate Orbit toggle */}
            <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-900 mt-2">
              <span className="text-[11px] font-mono text-slate-400 font-medium">
                {t.autoOrbit}
              </span>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoOrbit}
                  onChange={(e) => setAutoOrbit(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500" />
              </label>
            </div>
          </div>

          {/* Active Inspector Panel */}
          <div className="cosmic-panel p-5 rounded-2xl border border-slate-900 space-y-4 text-left">
            <h3 className="text-xs uppercase font-mono tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
              <Info className="w-4 h-4 text-emerald-400" />
              <span>{t.selectedSpecimen}</span>
            </h3>

            {!selectedBody ? (
              <div className="p-4 rounded-xl bg-slate-950/30 border border-slate-900 text-center text-[11px] text-slate-500 leading-relaxed font-sans">
                {t.noSelected}
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in text-xs">
                
                {/* Header Specimen details */}
                <div className="flex items-center gap-2 justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-slate-500 font-bold">
                      {selectedBody.type} Specimen
                    </span>
                    <input
                      type="text"
                      value={selectedBody.name}
                      onChange={(e) => updateSelectedBody({ name: e.target.value })}
                      className="bg-slate-950 border border-slate-900 px-2 py-1 rounded text-white font-mono text-xs font-bold outline-none focus:border-cyan-500/40 w-full"
                    />
                  </div>
                  <button
                    onClick={() => setSelectedBodyId(null)}
                    className="text-[10px] text-slate-500 hover:text-slate-300 font-mono underline cursor-pointer"
                  >
                    {t.closeIns}
                  </button>
                </div>

                <div className="space-y-3 font-mono">
                  {/* Mass Slider */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{t.mass}</span>
                      <strong className="text-cyan-400 font-bold">{selectedBody.mass.toFixed(1)}</strong>
                    </div>
                    <input
                      type="range"
                      min={selectedBody.type === "moon" ? "0.1" : "50"}
                      max={selectedBody.type === "blackhole" ? "500000" : "100000"}
                      step={selectedBody.type === "moon" ? "0.1" : "10"}
                      value={selectedBody.mass}
                      onChange={(e) => updateSelectedBody({ mass: parseFloat(e.target.value) })}
                      className="w-full accent-cyan-500"
                    />
                  </div>

                  {/* Radius Slider */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{t.radius}</span>
                      <strong className="text-cyan-400 font-bold">{selectedBody.radius.toFixed(1)} px</strong>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="100"
                      step="1"
                      value={selectedBody.radius}
                      onChange={(e) => updateSelectedBody({ radius: parseFloat(e.target.value) })}
                      className="w-full accent-cyan-500"
                    />
                  </div>

                  {/* Static attribute toggle */}
                  <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-900 text-[10.5px] text-slate-400 font-mono">
                    <span>{t.staticBody}</span>
                    <input
                      type="checkbox"
                      checked={!!selectedBody.isStatic}
                      onChange={(e) => updateSelectedBody({ isStatic: e.target.checked })}
                      className="rounded border-slate-800 text-cyan-500 focus:ring-0 cursor-pointer accent-cyan-500"
                    />
                  </div>

                  {/* Color specification block */}
                  <div className="flex items-center gap-2 justify-between">
                    <span className="text-[11px] text-slate-400">{isAr ? "تعديل اللون" : "Render Color"}</span>
                    <div className="flex gap-1.5">
                      {["#f97316", "#fbbf24", "#38bdf8", "#10b981", "#ec4899", "#8b5cf6", "#f43f5e", "#ffffff"].map((col) => (
                        <button
                          key={col}
                          onClick={() => updateSelectedBody({ color: col })}
                          className={`w-4.5 h-4.5 rounded-full border border-slate-900 transition-all ${
                            selectedBody.color === col ? "scale-115 ring-2 ring-cyan-500/45" : "hover:scale-105"
                          }`}
                          style={{ backgroundColor: col }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Speed details */}
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-[10.5px] space-y-1 text-slate-500 font-mono">
                    <div className="flex justify-between">
                      <span>X / Y Coords:</span>
                      <span className="text-slate-300 font-bold">
                        {selectedBody.x.toFixed(0)}, {selectedBody.y.toFixed(0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Velocity Vector:</span>
                      <span className="text-slate-300 font-bold">
                        {Math.sqrt(selectedBody.vx*selectedBody.vx + selectedBody.vy*selectedBody.vy).toFixed(2)} px/s
                      </span>
                    </div>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={deleteSelectedBody}
                    className="w-full py-2 bg-red-950/45 hover:bg-red-950/90 text-red-400 rounded-xl border border-red-500/15 transition-all text-xs font-semibold cursor-pointer text-center"
                  >
                    {t.deleteBody}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Physics parameters controls */}
          <div className="cosmic-panel p-5 rounded-2xl border border-slate-900 space-y-4 text-left">
            <h3 className="text-xs uppercase font-mono tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>{t.physicsSettings}</span>
            </h3>

            <div className="space-y-4 font-mono text-xs">
              
              {/* Gravity G Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{t.gravityConstant}</span>
                  <strong className="text-indigo-400 font-bold">{gravityG.toFixed(2)}</strong>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="4.00"
                  step="0.05"
                  value={gravityG}
                  onChange={(e) => setGravityG(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              {/* Time dilation dt Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{t.simSpeed}</span>
                  <strong className="text-indigo-400 font-bold">{timeStepDt.toFixed(2)}x</strong>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="5.00"
                  step="0.01"
                  value={timeStepDt}
                  onChange={(e) => setTimeStepDt(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />

                {/* Speed preset buttons */}
                <div className="flex justify-between gap-1 mt-1">
                  {[0.1, 0.5, 1.0, 2.5, 5.0].map((val) => {
                    const isActive = Math.abs(timeStepDt - val) < 0.02;
                    return (
                      <button
                        key={val}
                        onClick={() => setTimeStepDt(val)}
                        className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded transition-all cursor-pointer font-bold ${
                          isActive
                            ? "bg-indigo-500 text-slate-950 shadow"
                            : "bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-slate-900"
                        }`}
                      >
                        {val.toFixed(1)}x
                      </button>
                    );
                  })}
                </div>
                <div className="text-[10px] text-slate-500 leading-relaxed font-sans pt-1">
                  {isAr
                    ? "أبطئ الزمن لتحليل الحركات الدقيقة، أو سرّعه لمراقبة الاستقرار المداري على المدى البعيد."
                    : "Slow down time to analyze close encounters, or fast forward to observe long-term orbital stability."}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      ) : (
        <ClassicalFreeFallSandbox lang={lang} />
      )}
    </div>
  );
}

// ==========================================
// CLASSICAL FREE FALL SIMULATION SANDBOX
// ==========================================

const freeFallTranslations = {
  ar: {
    title: "صندوق محاكاة قوانين السقوط الحر ومقاومة الهواء 🍏",
    desc: "أجرِ تجارب إسقاط الأجسام الكونية الشهيرة تحت تأثير الجاذبية ومقاومة الهواء. غير الكتل والارتفاعات وكثافة الغلاف الجوي لمشاهدة منحنى السرعة والارتفاع فوراً بالرسم البياني التفاعلي.",
    gravity: "قوة الجاذبية التسارعية (g)",
    height: "الارتفاع البدئي للإسقاط (Height)",
    mass: "كتلة الجسم الساقط (Mass)",
    airDensity: "كثافة الهواء والغلاف الجوي (ρ)",
    dragCoeff: "معامل مقاومة السحب (Cd)",
    objectType: "عينة الجسيم الساقط",
    launchBtn: "إطلاق السقوط الحر 🚀",
    pauseBtn: "إيقاف مؤقت ⏸️",
    resumeBtn: "استئناف ▶️",
    resetBtn: "إعادة ضبط المعايير 🔄",
    presetsTitle: "إعدادات البيئات الكونية الجاهزة",
    earthPreset: "كوكب الأرض (مقاومة هواء طبيعية) 🌍",
    moonPreset: "سطح القمر (جاذبية منخفضة + فراغ تام) 🌙",
    marsPreset: "المريخ (جاذبية خفيفة + غلاف رقيق) 🔴",
    jupiterPreset: "المشتري (جاذبية عظمى) 🪐",
    vacuumPreset: "غرفة مفرغة من الهواء (تجربة غاليليو) 🔬",
    currentStats: "قراءات التليمتري والفيزياء الفورية",
    time: "الزمن المنقضي",
    currentVel: "السرعة الحالية",
    currentHeight: "الارتفاع الحالي",
    dragForce: "قوة مقاومة الهواء",
    impactMsg: "اصطدام كوني! سرعة الارتطام بالسطح:",
    gravityUnit: "م/ث²",
    heightUnit: "متر",
    massUnit: "كجم",
    densityUnit: "كجم/م³",
    secUnit: "ثانية",
    speedUnit: "م/ث",
    forceUnit: "نيوتن",
    heightGraph: "منحنى الارتفاع مع الزمن (h / t)",
    velGraph: "منحنى السرعة مع الزمن (v / t)",
    objects: {
      apple: "تفاحة غاليليو نيوتن 🍎",
      feather: "ريشة طائر خفيفة 🪶",
      ironball: "كرة حديدية صلبة ☄️",
      astronaut: "رائد فضاء فضاء حِجر 🧑‍🚀"
    }
  },
  en: {
    title: "Free Fall Laws Sandbox (g-dropper) 🍏",
    desc: "Simulate dropping cosmic objects under Newtonian gravity and atmospheric drag. Modify mass, height, and drag to observe velocity/height curves in real-time charts.",
    gravity: "Acceleration of Gravity (g)",
    height: "Initial Drop Height",
    mass: "Object Mass",
    airDensity: "Atmospheric Air Density (ρ)",
    dragCoeff: "Drag Coefficient (Cd)",
    objectType: "Selected Specimen",
    launchBtn: "Launch Free Fall 🚀",
    pauseBtn: "Pause ⏸️",
    resumeBtn: "Resume ▶️",
    resetBtn: "Reset Parameters 🔄",
    presetsTitle: "Cosmic Environment Presets",
    earthPreset: "Earth (Normal Air Resistance) 🌍",
    moonPreset: "Moon Surface (Low Gravity + Vacuum) 🌙",
    marsPreset: "Mars (Low Gravity + Thin Atmosphere) 🔴",
    jupiterPreset: "Jupiter (Massive Gravity) 🪐",
    vacuumPreset: "Vacuum Chamber (Galileo's Experiment) 🔬",
    currentStats: "Real-time Telemetry & Physics Logs",
    time: "Time Elapsed",
    currentVel: "Current Velocity",
    currentHeight: "Current Height",
    dragForce: "Drag Force",
    impactMsg: "Cosmic Collision! Impact Velocity:",
    gravityUnit: "m/s²",
    heightUnit: "meters",
    massUnit: "kg",
    densityUnit: "kg/m³",
    secUnit: "seconds",
    speedUnit: "m/s",
    forceUnit: "N",
    heightGraph: "Height vs Time curve (h / t)",
    velGraph: "Velocity vs Time curve (v / t)",
    objects: {
      apple: "Galileo's Apple 🍎",
      feather: "Light Bird Feather 🪶",
      ironball: "Heavy Cannonball ☄️",
      astronaut: "Hijr Space Cadet 🧑‍🚀"
    }
  }
};

function ClassicalFreeFallSandbox({ lang = "ar" }: { lang: any }) {
  const isAr = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  const t = freeFallTranslations[isAr ? "ar" : "en"];

  // Object Specimen properties
  const specimens = {
    apple: { id: "apple", label: t.objects.apple, emoji: "🍎", mass: 0.15, area: 0.005, Cd: 0.47 },
    feather: { id: "feather", label: t.objects.feather, emoji: "🪶", mass: 0.005, area: 0.02, Cd: 1.20 },
    ironball: { id: "ironball", label: t.objects.ironball, emoji: "☄️", mass: 15.0, area: 0.015, Cd: 0.47 },
    astronaut: { id: "astronaut", label: t.objects.astronaut, emoji: "🧑‍🚀", mass: 95.0, area: 0.65, Cd: 1.00 }
  };

  const [selectedObject, setSelectedObject] = useState<"apple" | "feather" | "ironball" | "astronaut">("apple");
  const [preset, setPreset] = useState<string>("earth");
  
  // Physics controls
  const [g, setG] = useState(9.81);
  const [rho, setRho] = useState(1.225);
  const [h0, setH0] = useState(100);

  // Live simulation states
  const [currentHeight, setCurrentHeight] = useState(100);
  const [currentVel, setCurrentVel] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [history, setHistory] = useState<{ t: number; h: number; v: number }[]>([]);
  const [impactVel, setImpactVel] = useState<number | null>(null);
  const [shakeActive, setShakeActive] = useState(false);
  const [dustParticles, setDustParticles] = useState<{ x: number; y: number; vx: number; vy: number; size: number; color: string; alpha: number }[]>([]);

  // Apply environment presets
  const applyPreset = (pName: string) => {
    setPreset(pName);
    setIsRunning(false);
    setImpactVel(null);
    setTimeElapsed(0);
    setHistory([]);
    setDustParticles([]);
    
    switch (pName) {
      case "earth":
        setG(9.81);
        setRho(1.225);
        break;
      case "moon":
        setG(1.62);
        setRho(0);
        break;
      case "mars":
        setG(3.71);
        setRho(0.02);
        break;
      case "jupiter":
        setG(24.79);
        setRho(3.5);
        break;
      case "vacuum":
        setG(9.81);
        setRho(0);
        break;
      default:
        break;
    }
    triggerHaptic(hapticPresets.medium);
  };

  // Sync initial height when h0 is modified
  useEffect(() => {
    if (!isRunning) {
      setCurrentHeight(h0);
      setCurrentVel(0);
      setTimeElapsed(0);
      setHistory([{ t: 0, h: h0, v: 0 }]);
      setImpactVel(null);
    }
  }, [h0, isRunning]);

  // Main tick engine
  useEffect(() => {
    if (!isRunning) return;
    let lastTime = performance.now();
    let animId: number;

    let h = currentHeight;
    let v = currentVel;
    let tVal = timeElapsed;

    const spec = specimens[selectedObject];
    const m = spec.mass;
    const area = spec.area;
    const Cd = spec.Cd;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.03); // Cap dt
      lastTime = now;

      // Force calculations
      // F_drag = 0.5 * rho * Cd * area * v^2
      const dragForce = 0.5 * rho * Cd * area * v * v;
      const netAcc = g - (dragForce / m);
      
      v += netAcc * dt;
      h -= v * dt;
      tVal += dt;

      if (h <= 0) {
        h = 0;
        setIsRunning(false);
        setImpactVel(v);
        setShakeActive(true);
        setTimeout(() => setShakeActive(false), 350);
        triggerHaptic(hapticPresets.heavy);

        // Spawn visual explosion particles
        const particles = Array.from({ length: 30 }).map(() => ({
          x: 0,
          y: 0,
          vx: (Math.random() - 0.5) * 180,
          vy: -Math.random() * 250 - 50,
          size: Math.random() * 4 + 3,
          color: ["#a855f7", "#ec4899", "#38bdf8", "#fbbf24"][Math.floor(Math.random() * 4)],
          alpha: 1
        }));
        setDustParticles(particles);
      }

      setCurrentHeight(h);
      setCurrentVel(v);
      setTimeElapsed(tVal);
      setHistory(prev => {
        if (prev.length > 250) {
          return [...prev.filter((_, i) => i % 2 === 0), { t: tVal, h, v }];
        }
        return [...prev, { t: tVal, h, v }];
      });

      if (h > 0) {
        animId = requestAnimationFrame(frame);
      }
    };

    animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, selectedObject, g, rho]);

  // Particles animation
  useEffect(() => {
    if (dustParticles.length === 0) return;
    let animId: number;
    let lastTime = performance.now();

    const updateParticles = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      setDustParticles((prev) => {
        return prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx * dt,
            y: p.y + p.vy * dt,
            vy: p.vy + 350 * dt, // Gravity pulls down
            alpha: p.alpha - 1.2 * dt
          }))
          .filter((p) => p.alpha > 0);
      });

      if (dustParticles.length > 0) {
        animId = requestAnimationFrame(updateParticles);
      }
    };

    animId = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(animId);
  }, [dustParticles]);

  const handleReset = () => {
    setIsRunning(false);
    setCurrentHeight(h0);
    setCurrentVel(0);
    setTimeElapsed(0);
    setHistory([{ t: 0, h: h0, v: 0 }]);
    setImpactVel(null);
    setDustParticles([]);
    triggerHaptic(hapticPresets.light);
  };

  // Helper to generate dynamic SVG paths
  const getSvgPath = (type: "h" | "v") => {
    if (history.length === 0) return "";
    const w = 260;
    const hBox = 110;
    const pad = 12;

    const maxT = Math.max(...history.map(pt => pt.t), 2.5);
    const maxVal = type === "h" 
      ? h0 
      : Math.max(...history.map(pt => pt.v), 12);

    return history.map((pt) => {
      const xPct = pt.t / maxT;
      const yPct = type === "h"
        ? (pt.h / maxVal)
        : (pt.v / maxVal);

      const x = pad + xPct * (w - 2 * pad);
      const y = type === "h"
        ? hBox - pad - yPct * (hBox - 2 * pad)
        : hBox - pad - yPct * (hBox - 2 * pad);
      
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  };

  // Drag calculation
  const spec = specimens[selectedObject];
  const dragForceCurrent = 0.5 * rho * spec.Cd * spec.area * currentVel * currentVel;

  return (
    <div className="bg-slate-950/40 rounded-3xl border border-slate-900 p-6 space-y-6" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Intro info card */}
      <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3">
        <Info className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-bold text-white font-sans">{t.title}</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">{t.desc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Animated Drop Tower Canvas */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <span className="text-xs font-semibold text-slate-400 mb-2 font-sans self-start">
            🕹️ {isAr ? "برج الإسقاط والارتطام" : "Drop & Collision Tower"}
          </span>

          <div 
            className={`w-full max-w-[220px] h-[400px] bg-slate-950 rounded-2xl border border-slate-800 relative overflow-hidden flex flex-col justify-between p-4 shadow-inner ${
              shakeActive ? "animate-bounce" : ""
            }`}
            style={{
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)",
              transform: shakeActive ? "translate(3px, 3px)" : "none",
              transition: "transform 0.05s ease"
            }}
          >
            {/* Height Tick Marks on side */}
            <div className="absolute right-2 top-4 bottom-12 flex flex-col justify-between text-[9px] text-slate-600 font-mono pointer-events-none select-none z-10">
              <span>{h0.toFixed(0)}m</span>
              <span>{(h0 * 0.75).toFixed(0)}m</span>
              <span>{(h0 * 0.5).toFixed(0)}m</span>
              <span>{(h0 * 0.25).toFixed(0)}m</span>
              <span>0m</span>
            </div>

            {/* Visual Sky & Atmosphere gradient */}
            <div 
              className="absolute inset-x-0 top-0 transition-all duration-300 pointer-events-none"
              style={{
                height: "100%",
                background: `linear-gradient(to bottom, rgba(59, 130, 246, ${Math.min(rho * 0.1, 0.4)}) 0%, rgba(15, 23, 42, 0) 100%)`
              }}
            />

            {/* Dropping Specimen Object */}
            <div 
              className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none"
              style={{
                top: `${((h0 - currentHeight) / h0) * 310 + 20}px`,
                transition: isRunning ? "none" : "top 0.2s ease"
              }}
            >
              <div className="w-12 h-12 bg-purple-600/10 border border-purple-500/40 rounded-full flex items-center justify-center text-2xl shadow-lg relative">
                {spec.emoji}
                {/* Drag stream lines */}
                {isRunning && dragForceCurrent > 0.01 && (
                  <span className="absolute -top-3 block w-1 h-2 bg-cyan-400/50 rounded-full animate-ping" />
                )}
              </div>
              <span className="text-[9px] font-bold text-purple-300 font-mono mt-1 bg-slate-950/80 px-1 py-0.5 rounded border border-slate-800">
                {currentHeight.toFixed(1)}m
              </span>
            </div>

            {/* Ground Collision Line */}
            <div className="absolute inset-x-0 bottom-8 h-2 bg-slate-800 border-t border-slate-700 z-10">
              {/* Ground level reference */}
              <div className="absolute top-2 inset-x-0 text-[8px] font-mono text-center text-slate-600">
                {isAr ? "السطح المرجعي للإسقاط" : "Ground Collision Reference"}
              </div>
            </div>

            {/* Dust Particles & Explosion rendering */}
            <div className="absolute left-1/2 bottom-10 z-30 pointer-events-none">
              {dustParticles.map((p, idx) => (
                <span
                  key={idx}
                  className="absolute rounded-full"
                  style={{
                    left: `${p.x}px`,
                    top: `${p.y}px`,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                    opacity: p.alpha,
                    transform: "translate(-50%, -50%)"
                  }}
                />
              ))}
            </div>

            {/* Space clouds bg */}
            <div className="absolute bottom-12 left-4 w-12 h-4 bg-slate-800/20 rounded-full blur-sm" />
            <div className="absolute top-16 right-4 w-16 h-5 bg-slate-800/10 rounded-full blur-sm" />
          </div>
        </div>

        {/* Middle Side: Control Sliders and Preset Picker */}
        <div className="lg:col-span-4 space-y-5">
          <span className="text-xs font-semibold text-slate-400 font-sans block">
            ⚙️ {isAr ? "معايرة ومقاييس الفيزياء" : "Physics Calibration Parameters"}
          </span>

          {/* Object Specimen Selector Grid */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 space-y-3">
            <label className="text-[11px] font-bold text-slate-300 block">{t.objectType}</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(specimens).map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedObject(item.id as any);
                    handleReset();
                  }}
                  className={`p-2 rounded-xl border text-right font-sans transition-all flex items-center gap-1.5 cursor-pointer ${
                    selectedObject === item.id
                      ? "bg-purple-600/15 border-purple-500 text-white"
                      : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.emoji}</span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold truncate leading-tight">{item.label}</p>
                    <p className="text-[8px] font-mono text-slate-500 leading-none mt-0.5">{item.mass} kg</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Presets Grid */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 space-y-3">
            <label className="text-[11px] font-bold text-slate-300 block">{t.presetsTitle}</label>
            <div className="space-y-1.5 font-sans">
              <button
                onClick={() => applyPreset("earth")}
                className={`w-full p-2 text-right text-xs rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  preset === "earth" ? "bg-purple-600/15 border-purple-500 text-white" : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-750"
                }`}
              >
                <span>{t.earthPreset}</span>
                <span className="text-[9px] font-mono text-slate-500">9.81 m/s²</span>
              </button>
              <button
                onClick={() => applyPreset("moon")}
                className={`w-full p-2 text-right text-xs rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  preset === "moon" ? "bg-purple-600/15 border-purple-500 text-white" : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-750"
                }`}
              >
                <span>{t.moonPreset}</span>
                <span className="text-[9px] font-mono text-slate-500">1.62 m/s²</span>
              </button>
              <button
                onClick={() => applyPreset("mars")}
                className={`w-full p-2 text-right text-xs rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  preset === "mars" ? "bg-purple-600/15 border-purple-500 text-white" : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-750"
                }`}
              >
                <span>{t.marsPreset}</span>
                <span className="text-[9px] font-mono text-slate-500">3.71 m/s²</span>
              </button>
              <button
                onClick={() => applyPreset("vacuum")}
                className={`w-full p-2 text-right text-xs rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  preset === "vacuum" ? "bg-purple-600/15 border-purple-500 text-white" : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-750"
                }`}
              >
                <span>{t.vacuumPreset}</span>
                <span className="text-[9px] font-mono text-slate-500">9.81 m/s²</span>
              </button>
            </div>
          </div>

          {/* Gravity Accel Slider */}
          <div className="space-y-1 bg-slate-900/30 p-3 rounded-xl border border-slate-900/80">
            <div className="flex justify-between text-[11px] text-slate-300 font-sans">
              <span>{t.gravity}</span>
              <span className="font-mono text-purple-400 font-bold">{g.toFixed(2)} {t.gravityUnit}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="28.0"
              step="0.05"
              value={g}
              onChange={(e) => {
                setG(parseFloat(e.target.value));
                setPreset("custom");
              }}
              disabled={isRunning}
              className="w-full accent-purple-600 cursor-pointer disabled:opacity-50"
            />
          </div>

          {/* Air Density Slider */}
          <div className="space-y-1 bg-slate-900/30 p-3 rounded-xl border border-slate-900/80">
            <div className="flex justify-between text-[11px] text-slate-300 font-sans">
              <span>{t.airDensity}</span>
              <span className="font-mono text-purple-400 font-bold">{rho.toFixed(3)} {t.densityUnit}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="4.00"
              step="0.005"
              value={rho}
              onChange={(e) => {
                setRho(parseFloat(e.target.value));
                setPreset("custom");
              }}
              disabled={isRunning}
              className="w-full accent-purple-600 cursor-pointer disabled:opacity-50"
            />
          </div>

          {/* Drop Height Slider */}
          <div className="space-y-1 bg-slate-900/30 p-3 rounded-xl border border-slate-900/80">
            <div className="flex justify-between text-[11px] text-slate-300 font-sans">
              <span>{t.height}</span>
              <span className="font-mono text-purple-400 font-bold">{h0.toFixed(0)} {t.heightUnit}</span>
            </div>
            <input
              type="range"
              min="10"
              max="300"
              step="5"
              value={h0}
              onChange={(e) => {
                setH0(parseInt(e.target.value));
              }}
              disabled={isRunning}
              className="w-full accent-purple-600 cursor-pointer disabled:opacity-50"
            />
          </div>
        </div>

        {/* Right Side: Dual real-time graphical outputs and telemetry */}
        <div className="lg:col-span-4 space-y-5">
          <span className="text-xs font-semibold text-slate-400 font-sans block">
            📈 {t.currentStats}
          </span>

          {/* Interactive telemetry readings */}
          <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 space-y-3 font-sans">
            <div className="grid grid-cols-2 gap-3 text-right">
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-850">
                <p className="text-[9px] text-slate-500">{t.time}</p>
                <p className="text-xs font-bold text-white font-mono mt-0.5">{timeElapsed.toFixed(3)} {t.secUnit}</p>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-850">
                <p className="text-[9px] text-slate-500">{t.currentVel}</p>
                <p className="text-xs font-bold text-cyan-400 font-mono mt-0.5">{currentVel.toFixed(2)} {t.speedUnit}</p>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-850">
                <p className="text-[9px] text-slate-500">{t.currentHeight}</p>
                <p className="text-xs font-bold text-purple-400 font-mono mt-0.5">{currentHeight.toFixed(1)} {t.heightUnit}</p>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-850">
                <p className="text-[9px] text-slate-500">{t.dragForce}</p>
                <p className="text-xs font-bold text-pink-400 font-mono mt-0.5">{dragForceCurrent.toFixed(3)} {t.forceUnit}</p>
              </div>
            </div>

            {/* Impact notice */}
            {impactVel !== null && (
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-[10.5px] text-emerald-400 font-bold text-center animate-pulse">
                💥 {t.impactMsg} {impactVel.toFixed(2)} {t.speedUnit}
              </div>
            )}
          </div>

          {/* HEIGHT VS TIME DYNAMIC CHART */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-3 space-y-1.5 text-right">
            <p className="text-[10px] font-bold text-slate-400 font-sans">{t.heightGraph}</p>
            <div className="w-full h-[110px] bg-slate-950/80 rounded-xl border border-slate-850 relative">
              <svg className="w-full h-full">
                {/* Horizontal mesh grid lines */}
                <line x1="0" y1="27" x2="260" y2="27" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="0" y1="55" x2="260" y2="55" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="0" y1="82" x2="260" y2="82" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />

                <polyline
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={getSvgPath("h")}
                />
              </svg>
              {history.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-[9px] text-slate-600 font-sans">
                  {isAr ? "اضغط إطلاق لبدء تجميع البيانات" : "Click Drop to collect motion logs"}
                </div>
              )}
            </div>
          </div>

          {/* VELOCITY VS TIME DYNAMIC CHART */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-3 space-y-1.5 text-right">
            <p className="text-[10px] font-bold text-slate-400 font-sans">{t.velGraph}</p>
            <div className="w-full h-[110px] bg-slate-950/80 rounded-xl border border-slate-850 relative">
              <svg className="w-full h-full">
                {/* Horizontal mesh grid lines */}
                <line x1="0" y1="27" x2="260" y2="27" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="0" y1="55" x2="260" y2="55" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />
                <line x1="0" y1="82" x2="260" y2="82" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3" />

                <polyline
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={getSvgPath("v")}
                />
              </svg>
              {history.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-[9px] text-slate-600 font-sans">
                  {isAr ? "اضغط إطلاق لبدء تجميع البيانات" : "Click Drop to collect motion logs"}
                </div>
              )}
            </div>
          </div>

          {/* Quick trigger actions */}
          <div className="flex gap-2 font-sans pt-1">
            {!isRunning ? (
              <button
                onClick={() => {
                  setIsRunning(true);
                  setImpactVel(null);
                  triggerHaptic(hapticPresets.medium);
                }}
                disabled={currentHeight <= 0}
                className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 disabled:bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-purple-500/10 disabled:cursor-not-allowed"
              >
                <Play className="w-4 h-4" />
                <span>{t.launchBtn}</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsRunning(false);
                  triggerHaptic(hapticPresets.light);
                }}
                className="flex-1 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-amber-500/10"
              >
                <Pause className="w-4 h-4" />
                <span>{t.pauseBtn}</span>
              </button>
            )}

            <button
              onClick={handleReset}
              className="px-4 py-3 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 rounded-xl flex items-center justify-center cursor-pointer transition-all shrink-0"
              title={t.resetBtn}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

