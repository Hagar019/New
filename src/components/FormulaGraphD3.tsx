import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { Language } from "../translations";
import { Activity, RefreshCw, Sparkles, HelpCircle } from "lucide-react";

interface FormulaGraphD3Props {
  lang?: Language;
}

interface CalcLog {
  id: string;
  calcType: string;
  typeName: string;
  solvedVariable: string;
  solvedSymbol: string;
  inputs: Array<{ symbol: string; name: string; value: string; unit: string }>;
  result: string;
  unit: string;
  formula: string;
  steps: string[];
  timestamp: string;
}

export default function FormulaGraphD3({ lang = "en" }: FormulaGraphD3Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [latestLog, setLatestLog] = useState<CalcLog | null>(null);
  const [hoverData, setHoverData] = useState<{ x: number; y: number; xLabel: string; yLabel: string } | null>(null);
  const [isDefault, setIsDefault] = useState<boolean>(true);

  // Localization Dictionary
  const graphTexts = {
    en: {
      title: "Dynamic Formula Space Grapher",
      subtitle: "Visualizing mathematical structures from your latest calculator runs.",
      noCalcs: "No custom calculations logged yet. Showing default Basic Motion curve.",
      activeFormula: "Active Structure",
      independentVar: "Independent (X-axis)",
      dependentVar: "Dependent (Y-axis)",
      interactiveLabel: "Hover over the curves to see coordinate states in real-time.",
      computedMark: "Your Calculated State",
    },
    ar: {
      title: "راسم المنحنيات الفيزيائية التفاعلي",
      subtitle: "تمثيل البنى الرياضية والنسبية من آخر عملية حسابية قمت بتبسيطها.",
      noCalcs: "لا توجد عمليات حسابية مسجلة بعد. يتم عرض منحنى الحركة الأساسية الافتراضي.",
      activeFormula: "البنية النشطة",
      independentVar: "المستقل (محور X)",
      dependentVar: "التابع (محور Y)",
      interactiveLabel: "مرر المؤشر فوق المنحنيات لرؤية تغير الإحداثيات في الوقت الفعلي.",
      computedMark: "حالتك المحسوبة",
    },
    ku_ba: {
      title: "کێشەرێ دینامیکی یێ هاوکێشەیێن فیزیاوی",
      subtitle: "نیشادانا پێکهاتەیێن بیرکاری ژ حساباتێن تە یێن دوماهیێ.",
      noCalcs: "چ حساباتێن تایبەت نەهاتینە تۆمارکرن. نیشادانا چەماوەرێ لڤینا بنەڕەتی یێ بەرهەڤكری.",
      activeFormula: "پێکهاتەیا چالاک",
      independentVar: "سەربەخۆ (تەوەرێ X)",
      dependentVar: "پاشکۆ (تەوەرێ Y)",
      interactiveLabel: "ماوسێ ل سەر چەماوەران ببە دا کو بهایێن خالان د دەمێ ڕاستەقینە دا ببینی.",
      computedMark: "بارودۆخێ تە یێ حسابكری",
    },
    ku_so: {
      title: "کێشەری دینامیکی هاوکێشە فیزیاییەکان",
      subtitle: "نیشاندانی پێکهاتە بیرکارییەکان لەسەر بنەمای دواین کاری ژمێریاریت.",
      noCalcs: "هیچ ژمێریارییەکی تایبەت تۆمار نەکراوە. نیشاندانی چەماوەی جوڵەی بنەڕەتی ئامادەکراو.",
      activeFormula: "پێکهاتەی چالاک",
      independentVar: "سەربەخۆ (تەوەرەی X)",
      dependentVar: "پاشکۆ (تەوەرەی Y)",
      interactiveLabel: "ماوسەکە بخەرە سەر چەماوەرەکان بۆ بینینی گۆڕانکاری خاڵەکان لە کاتی ڕاستەقینەدا.",
      computedMark: "حاڵەتی هەژمارکراوی تۆ",
    }
  };

  const currentTexts = graphTexts[lang] || graphTexts["en"];

  // Loading function
  const loadLatestLog = () => {
    try {
      const logsRaw = localStorage.getItem("hagar_calc_logs");
      if (logsRaw) {
        const logs = JSON.parse(logsRaw);
        if (Array.isArray(logs) && logs.length > 0) {
          setLatestLog(logs[0]);
          setIsDefault(false);
          return;
        }
      }

      // Fallback default mock log
      const defaultLog: CalcLog = {
        id: "default_log",
        calcType: "motion-basic",
        typeName: lang === "ar" ? "الحركة الأساسية (v = d/t)" : "Basic Motion (v = d/t)",
        solvedVariable: lang === "ar" ? "السرعة (v)" : "Velocity (v)",
        solvedSymbol: "v",
        inputs: [
          { symbol: "d", name: lang === "ar" ? "المسافة" : "Distance", value: "150", unit: "m" },
          { symbol: "t", name: lang === "ar" ? "الزمن" : "Time", value: "10", unit: "s" }
        ],
        result: "15.00000",
        unit: "m/s",
        formula: "v = d / t",
        steps: [],
        timestamp: new Date().toISOString()
      };
      setLatestLog(defaultLog);
      setIsDefault(true);
    } catch (e) {
      console.error("Error loading calculator logs in D3 Graph:", e);
    }
  };

  useEffect(() => {
    loadLatestLog();

    // Setup listener for calculator updates
    window.addEventListener("hagar_calc_logs_updated", loadLatestLog);
    return () => {
      window.removeEventListener("hagar_calc_logs_updated", loadLatestLog);
    };
  }, [lang]);

  // Render D3 Graphic
  useEffect(() => {
    if (!latestLog || !svgRef.current || !containerRef.current) return;

    // Clear previous elements
    d3.select(svgRef.current).selectAll("*").remove();

    const containerWidth = containerRef.current.clientWidth || 600;
    const height = 280;
    const margin = { top: 30, right: 30, bottom: 50, left: 65 };
    const width = containerWidth;

    // Extract inputs dictionary for rapid evaluation
    const inputsMap: Record<string, number> = {};
    latestLog.inputs.forEach(i => {
      inputsMap[i.symbol] = parseFloat(i.value) || 1;
    });
    // Add the calculated result in dictionary as well
    inputsMap[latestLog.solvedSymbol] = parseFloat(latestLog.result) || 1;

    // Setup variables, domain, and function generator
    let xVar = "";
    let yVar = "";
    let xUnit = "";
    let yUnit = "";
    let xDomain: [number, number] = [0, 10];
    let points: Array<{ x: number; y: number }> = [];
    let computedXValue = 1;
    let computedYValue = 1;

    const G = 6.6743e-11;

    switch (latestLog.calcType) {
      case "motion-basic": {
        // We plot speed v vs. Time t for a fixed distance d
        const d = inputsMap["d"] || 150;
        xVar = lang === "ar" ? "الزمن (t)" : "Time (t)";
        yVar = lang === "ar" ? "السرعة (v)" : "Velocity (v)";
        xUnit = "s";
        yUnit = "m/s";
        xDomain = [1, 30]; // Vary from 1s to 30s
        computedXValue = inputsMap["t"] || 10;
        computedYValue = d / computedXValue;

        // Generate points
        for (let t = 1; t <= 30; t += 0.5) {
          points.push({ x: t, y: d / t });
        }
        break;
      }
      case "motion-accel": {
        // Plot speed v vs. Time t: v = u + a * t
        const u = inputsMap["u"] || 0;
        const a = inputsMap["a"] || 9.81;
        xVar = lang === "ar" ? "الزمن (t)" : "Time (t)";
        yVar = lang === "ar" ? "السرعة المتجهة (v)" : "Velocity (v)";
        xUnit = "s";
        yUnit = "m/s";
        xDomain = [0, 15]; // 0s to 15s
        computedXValue = inputsMap["t"] || 5;
        computedYValue = u + a * computedXValue;

        for (let t = 0; t <= 15; t += 0.2) {
          points.push({ x: t, y: u + a * t });
        }
        break;
      }
      case "gravity": {
        // Plot Gravitational Force F vs. distance r: F = G*m1*m2/r^2
        const m1 = inputsMap["m1"] || 5.97e24;
        const m2 = inputsMap["m2"] || 70;
        xVar = lang === "ar" ? "المسافة الفاصلة (r)" : "Distance (r)";
        yVar = lang === "ar" ? "قوة الجاذبية (F)" : "Gravitational Force (F)";
        xUnit = "m";
        yUnit = "N";

        const currentR = inputsMap["r"] || 6.37e6;
        computedXValue = currentR;
        computedYValue = (G * m1 * m2) / Math.pow(computedXValue, 2);

        // We scale the xDomain around currentR
        const rMin = currentR * 0.3;
        const rMax = currentR * 3;
        xDomain = [rMin, rMax];

        const step = (rMax - rMin) / 50;
        for (let r = rMin; r <= rMax; r += step) {
          points.push({ x: r, y: (G * m1 * m2) / Math.pow(r, 2) });
        }
        break;
      }
      case "energy-ke": {
        // Plot Kinetic Energy KE vs. velocity v: KE = 0.5 * m * v^2
        const m = inputsMap["m"] || 10;
        xVar = lang === "ar" ? "السرعة (v)" : "Velocity (v)";
        yVar = lang === "ar" ? "الطاقة الحركية (KE)" : "Kinetic Energy (KE)";
        xUnit = "m/s";
        yUnit = "J";

        const currentV = inputsMap["v"] || 15;
        computedXValue = currentV;
        computedYValue = 0.5 * m * Math.pow(computedXValue, 2);

        xDomain = [0, Math.max(50, currentV * 2)];
        const step = xDomain[1] / 50;
        for (let v = 0; v <= xDomain[1]; v += step) {
          points.push({ x: v, y: 0.5 * m * Math.pow(v, 2) });
        }
        break;
      }
      case "energy-pe": {
        // Plot Potential Energy PE vs Height h: PE = m * g * h
        const m = inputsMap["m"] || 10;
        const g = inputsMap["g"] || 9.81;
        xVar = lang === "ar" ? "الارتفاع (h)" : "Height (h)";
        yVar = lang === "ar" ? "طاقة الوضع (PE)" : "Potential Energy (PE)";
        xUnit = "m";
        yUnit = "J";

        const currentH = inputsMap["h"] || 10;
        computedXValue = currentH;
        computedYValue = m * g * computedXValue;

        xDomain = [0, Math.max(50, currentH * 2)];
        const step = xDomain[1] / 50;
        for (let h = 0; h <= xDomain[1]; h += step) {
          points.push({ x: h, y: m * g * h });
        }
        break;
      }
      case "einstein-relativity": {
        // Plot E vs Mass m: E = m * c^2
        const c = inputsMap["c"] || 299792458;
        xVar = lang === "ar" ? "الكتلة (m)" : "Mass (m)";
        yVar = lang === "ar" ? "الطاقة المكافئة (E)" : "Energy (E)";
        xUnit = "kg";
        yUnit = "J";

        const currentM = inputsMap["m"] || 1;
        computedXValue = currentM;
        computedYValue = computedXValue * Math.pow(c, 2);

        xDomain = [0, Math.max(5, currentM * 2)];
        const step = xDomain[1] / 50;
        for (let m = 0; m <= xDomain[1]; m += step) {
          points.push({ x: m, y: m * Math.pow(c, 2) });
        }
        break;
      }
      case "wave-speed": {
        // Plot wavelength vs Frequency f: λ = v / f
        const v = inputsMap["v"] || 343;
        xVar = lang === "ar" ? "التردد (f)" : "Frequency (f)";
        yVar = lang === "ar" ? "الطول الموجي (λ)" : "Wavelength (λ)";
        xUnit = "Hz";
        yUnit = "m";

        const currentF = inputsMap["f"] || 440;
        computedXValue = currentF;
        computedYValue = v / computedXValue;

        const fMin = Math.max(10, currentF * 0.1);
        const fMax = currentF * 3;
        xDomain = [fMin, fMax];

        const step = (fMax - fMin) / 50;
        for (let f = fMin; f <= fMax; f += step) {
          points.push({ x: f, y: v / f });
        }
        break;
      }
      default: {
        // Basic linear fallback
        xVar = "Variable X";
        yVar = "Variable Y";
        xDomain = [0, 10];
        points = Array.from({ length: 50 }, (_, i) => ({ x: i / 5, y: i / 5 }));
      }
    }

    // Set up Scales
    const xScale = d3.scaleLinear()
      .domain(xDomain)
      .range([margin.left, width - margin.right]);

    const yMin = d3.min(points, d => d.y) || 0;
    const yMax = d3.max(points, d => d.y) || 100;
    // Add buffer for beauty
    const yScale = d3.scaleLinear()
      .domain([yMin * 0.9, yMax * 1.1])
      .range([height - margin.bottom, margin.top]);

    // Build SVG selection
    const svg = d3.select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    // Create glowing gradients
    const defs = svg.append("defs");

    const linearGradient = defs.append("linearGradient")
      .attr("id", "area-gradient")
      .attr("x1", "0%")
      .attr("y1", "0%")
      .attr("x2", "0%")
      .attr("y2", "100%");

    linearGradient.append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#06b6d4")
      .attr("stop-opacity", 0.3);

    linearGradient.append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#4f46e5")
      .attr("stop-opacity", 0.0);

    // Grid lines
    svg.append("g")
      .attr("class", "grid-lines opacity-10")
      .attr("stroke", "#334155")
      .selectAll("line")
      .data(yScale.ticks(5))
      .enter()
      .append("line")
      .attr("x1", margin.left)
      .attr("x2", width - margin.right)
      .attr("y1", d => yScale(d))
      .attr("y2", d => yScale(d));

    svg.append("g")
      .attr("class", "grid-lines opacity-10")
      .attr("stroke", "#334155")
      .selectAll("line")
      .data(xScale.ticks(8))
      .enter()
      .append("line")
      .attr("y1", margin.top)
      .attr("y2", height - margin.bottom)
      .attr("x1", d => xScale(d))
      .attr("x2", d => xScale(d));

    // Custom Axes formatting helper
    const formatValue = (v: number) => {
      if (Math.abs(v) >= 1e9) return v.toExponential(2);
      if (Math.abs(v) >= 1e6) return (v / 1e6).toFixed(1) + "M";
      if (Math.abs(v) >= 1e3) return (v / 1e3).toFixed(1) + "k";
      if (Math.abs(v) < 1e-2 && v !== 0) return v.toExponential(2);
      return v.toFixed(1);
    };

    // Draw Axes
    const xAxis = d3.axisBottom(xScale)
      .ticks(6)
      .tickFormat(d => formatValue(d as number));
    
    const yAxis = d3.axisLeft(yScale)
      .ticks(5)
      .tickFormat(d => formatValue(d as number));

    const gx = svg.append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(xAxis)
      .attr("color", "#64748b")
      .attr("font-family", "JetBrains Mono, monospace")
      .attr("font-size", "9px");

    const gy = svg.append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(yAxis)
      .attr("color", "#64748b")
      .attr("font-family", "JetBrains Mono, monospace")
      .attr("font-size", "9px");

    // Line generator
    const line = d3.line<{ x: number; y: number }>()
      .x(d => xScale(d.x))
      .y(d => yScale(d.y))
      .curve(d3.curveMonotoneX);

    // Area generator
    const area = d3.area<{ x: number; y: number }>()
      .x(d => xScale(d.x))
      .y0(height - margin.bottom)
      .y1(d => yScale(d.y))
      .curve(d3.curveMonotoneX);

    // Draw filled area
    svg.append("path")
      .datum(points)
      .attr("fill", "url(#area-gradient)")
      .attr("d", area);

    // Draw main glowing line
    svg.append("path")
      .datum(points)
      .attr("fill", "none")
      .attr("stroke", "url(#line-grad)")
      .attr("stroke-width", 3.0)
      .attr("d", line);

    // Line gradient
    const lineGrad = defs.append("linearGradient")
      .attr("id", "line-grad")
      .attr("x1", "0%")
      .attr("y1", "0%")
      .attr("x2", "100%")
      .attr("y2", "0%");

    lineGrad.append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#06b6d4");

    lineGrad.append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#6366f1");

    // Add Computed Mark Point (pulsating circle)
    const exactX = xScale(computedXValue);
    const exactY = yScale(computedYValue);

    if (exactX >= margin.left && exactX <= width - margin.right && exactY >= margin.top && exactY <= height - margin.bottom) {
      // Glow ring
      svg.append("circle")
        .attr("cx", exactX)
        .attr("cy", exactY)
        .attr("r", 9)
        .attr("fill", "none")
        .attr("stroke", "#06b6d4")
        .attr("stroke-width", 1.5)
        .attr("class", "animate-ping")
        .style("transform-origin", `${exactX}px ${exactY}px`)
        .style("animation-duration", "2.5s");

      // Solid center
      svg.append("circle")
        .attr("cx", exactX)
        .attr("cy", exactY)
        .attr("r", 5)
        .attr("fill", "#6366f1")
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 1.5);
      
      // Text label above computed state
      svg.append("text")
        .attr("x", exactX)
        .attr("y", exactY - 14)
        .attr("text-anchor", "middle")
        .attr("fill", "#06b6d4")
        .attr("font-size", "9px")
        .attr("font-weight", "bold")
        .attr("font-family", "sans-serif")
        .text(currentTexts.computedMark);
    }

    // Interactive Hover Overlay layer
    const hoverLine = svg.append("line")
      .attr("stroke", "#475569")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "3,3")
      .style("display", "none")
      .attr("y1", margin.top)
      .attr("y2", height - margin.bottom);

    const hoverMarker = svg.append("circle")
      .attr("r", 4.5)
      .attr("fill", "#06b6d4")
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 1)
      .style("display", "none");

    const bisect = d3.bisector<{ x: number; y: number }, number>(d => d.x).left;

    svg.append("rect")
      .attr("width", width)
      .attr("height", height)
      .attr("fill", "transparent")
      .style("cursor", "crosshair")
      .on("mouseenter", () => {
        hoverLine.style("display", "block");
        hoverMarker.style("display", "block");
      })
      .on("mousemove", (event) => {
        const mouseCoords = d3.pointer(event);
        const xPos = xScale.invert(mouseCoords[0]);
        const idx = bisect(points, xPos);
        const d0 = points[idx - 1];
        const d1 = points[idx];
        if (!d0 || !d1) return;
        const dPoint = xPos - d0.x > d1.x - xPos ? d1 : d0;

        const xPx = xScale(dPoint.x);
        const yPx = yScale(dPoint.y);

        hoverLine.attr("x1", xPx).attr("x2", xPx);
        hoverMarker.attr("cx", xPx).attr("cy", yPx);

        setHoverData({
          x: dPoint.x,
          y: dPoint.y,
          xLabel: `${xVar}: ${formatValue(dPoint.x)} [${xUnit}]`,
          yLabel: `${yVar}: ${formatValue(dPoint.y)} [${yUnit}]`
        });
      })
      .on("mouseleave", () => {
        hoverLine.style("display", "none");
        hoverMarker.style("display", "none");
        setHoverData(null);
      });

  }, [latestLog, lang]);

  return (
    <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4 text-left" id="d3-formula-visualizer">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-sm font-display font-semibold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>{currentTexts.title}</span>
            {isDefault && (
              <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-yellow-950/40 text-yellow-500 border border-yellow-500/10">
                DEFAULT CURVE
              </span>
            )}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {currentTexts.subtitle}
          </p>
        </div>

        <button
          onClick={loadLatestLog}
          className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
          title="Reload Visualizer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Sync Calculator</span>
        </button>
      </div>

      {isDefault && (
        <div className="p-3 bg-yellow-950/15 border border-yellow-500/10 rounded-lg text-[10.5px] text-yellow-400 leading-relaxed flex items-start gap-1.5">
          <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{currentTexts.noCalcs}</span>
        </div>
      )}

      {/* Main D3 Graphic Stage */}
      <div ref={containerRef} className="w-full bg-slate-950/80 rounded-xl p-2 border border-slate-900 relative overflow-hidden">
        <svg ref={svgRef} className="w-full overflow-visible" />

        {/* Floating coordinate tooltip */}
        {hoverData && (
          <div className="absolute top-4 right-4 bg-slate-900/95 border border-cyan-500/30 p-2.5 rounded-lg shadow-xl text-[10px] font-mono space-y-1 text-slate-200 backdrop-blur-md max-w-xs animate-fade-in">
            <div className="text-cyan-400 font-bold border-b border-slate-800 pb-1 mb-1">🔍 Coordinate Stream</div>
            <div>{hoverData.xLabel}</div>
            <div>{hoverData.yLabel}</div>
          </div>
        )}
      </div>

      {/* Explanation Footer card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-3 bg-slate-900/30 border border-slate-800/60 rounded-xl space-y-1">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">{currentTexts.activeFormula}</span>
          <span className="text-sm font-mono font-semibold text-indigo-400">{latestLog?.typeName || "Physics Equation"}</span>
          <span className="text-xs font-mono text-slate-300 block">{latestLog?.formula || "v = d / t"}</span>
        </div>

        <div className="p-3 bg-slate-900/30 border border-slate-800/60 rounded-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-500 shrink-0 animate-pulse" />
          <p className="text-[10.5px] text-slate-300 leading-normal font-sans">
            {currentTexts.interactiveLabel}
          </p>
        </div>
      </div>
    </div>
  );
}
