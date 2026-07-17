import React, { useState, useEffect } from "react";
import { Clock, Trash2, HelpCircle, BookOpen, AlertCircle, FileDown, RefreshCw } from "lucide-react";
import { CalculatorLog, logWalletTransaction } from "../types";
import { Language, translations } from "../translations";
import { jsPDF } from "jspdf";

interface CalculatorHistoryProps {
  lang?: Language;
}

const fallbackHistory: CalculatorLog[] = [
  {
    id: "calc_fb1",
    calcType: "gravity",
    typeName: "Newtonian Gravity Solver",
    solvedVariable: "Gravitational Force",
    solvedSymbol: "F",
    inputs: [
      { symbol: "m1", name: "Mass Object 1", value: "5.97e24", unit: "kg" },
      { symbol: "m2", name: "Mass Object 2", value: "7.34e22", unit: "kg" },
      { symbol: "r", name: "Distance apart", value: "3.84e8", unit: "m" }
    ],
    result: "1.98e+20",
    unit: "N",
    formula: "F = G * (m1 * m2) / r²",
    steps: ["G = 6.6743e-11", "Multiply masses", "Divide by r squared"],
    timestamp: new Date(Date.now() - 3600 * 1000 * 2).toISOString()
  },
  {
    id: "calc_fb2",
    calcType: "motion-accel",
    typeName: "Velocity-Time Acceleration",
    solvedVariable: "Final Velocity",
    solvedSymbol: "v",
    inputs: [
      { symbol: "u", name: "Initial Velocity", value: "10", unit: "m/s" },
      { symbol: "a", name: "Acceleration", value: "9.8", unit: "m/s²" },
      { symbol: "t", name: "Time duration", value: "5", unit: "s" }
    ],
    result: "59.00",
    unit: "m/s",
    formula: "v = u + a * t",
    steps: ["v = 10 + 9.8 * 5", "v = 10 + 49 = 59"],
    timestamp: new Date(Date.now() - 3600 * 1000 * 12).toISOString()
  }
];

export default function CalculatorHistory({ lang = "en" }: CalculatorHistoryProps) {
  const [logs, setLogs] = useState<CalculatorLog[]>([]);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const t = translations[lang];
  const isAr = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  const loadLogs = () => {
    try {
      const stored = localStorage.getItem("hagar_calc_logs");
      if (stored) {
        setLogs(JSON.parse(stored));
      } else {
        localStorage.setItem("hagar_calc_logs", JSON.stringify(fallbackHistory));
        setLogs(fallbackHistory);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const exportHistoryToPdf = async () => {
    if (logs.length === 0) return;
    
    setIsGeneratingPdf(true);
    
    try {
      // Create jsPDF instance
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      
      const pxScale = 5; // 5 pixels per mm (1050x1485)
      const pageW = 210 * pxScale;
      const pageH = 297 * pxScale;
      const margin = 16 * pxScale; // 80px
      const footerH = 10 * pxScale; // 50px
      const headerH = 30 * pxScale; // 150px
      const printableH = pageH - margin - footerH;
      
      // Get explorer name from profile
      let explorerName = "Dr. Hagar Astro";
      try {
        const profileStored = localStorage.getItem("hagar_user_profile");
        if (profileStored) {
          const parsed = JSON.parse(profileStored);
          if (parsed && parsed.name) {
            explorerName = parsed.name;
          }
        }
      } catch (e) {
        console.error(e);
      }

      // Group logs into pages
      const pagesData: CalculatorLog[][] = [];
      let currentPageLogs: CalculatorLog[] = [];
      let currentHeightUsed = margin + headerH;
      
      for (const log of logs) {
        // Calculate dynamic height for this card
        let cardH = 135;
        cardH += Math.ceil(log.inputs.length / 2) * 24;
        if (log.steps && log.steps.length > 0) {
          cardH += 20 + log.steps.length * 20;
        }
        cardH += 25; // padding and spacing
        
        if (currentHeightUsed + cardH > printableH) {
          pagesData.push(currentPageLogs);
          currentPageLogs = [log];
          currentHeightUsed = margin + headerH + cardH;
        } else {
          currentPageLogs.push(log);
          currentHeightUsed += cardH;
        }
      }
      if (currentPageLogs.length > 0) {
        pagesData.push(currentPageLogs);
      }
      
      const totalPages = pagesData.length;
      
      for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
        if (pageIdx > 0) {
          pdf.addPage();
        }
        
        const canvas = document.createElement("canvas");
        canvas.width = pageW;
        canvas.height = pageH;
        const ctx = canvas.getContext("2d");
        
        if (!ctx) continue;
        
        // Background
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, pageW, pageH);
        
        // Top colorful border line
        const grad = ctx.createLinearGradient(0, 0, pageW, 0);
        grad.addColorStop(0, "#06b6d4"); // cyan-500
        grad.addColorStop(1, "#4f46e5"); // indigo-600
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, pageW, 8);
        
        // 1. HEADER
        ctx.save();
        ctx.font = 'bold 20px "Space Grotesk", "Inter", sans-serif';
        ctx.fillStyle = "#1e1b4b"; // deep indigo
        const logoText = isAr ? "فضاء هجر للفيزياء" : "HIJR PHYSICS SPACE";
        ctx.fillText(logoText, margin, margin + 25);
        
        ctx.font = '500 11px "Inter", sans-serif';
        ctx.fillStyle = "#64748b"; // slate-500
        const tagText = isAr 
          ? `تقرير قياسات تيليميتري • المستكشف: ${explorerName}`
          : `Telemetry & Mathematical Analysis • Explorer: ${explorerName}`;
        ctx.fillText(tagText, margin, margin + 45);
        
        ctx.font = 'extrabold 15px "Space Grotesk", "Inter", sans-serif';
        ctx.fillStyle = "#4f46e5"; // indigo-600
        const docTitleText = isAr ? "ملخص سجل الحسابات الفيزيائية" : "PHYSICS CALCULATOR HISTORY";
        ctx.textAlign = isAr ? "left" : "right";
        ctx.fillText(docTitleText, isAr ? margin : pageW - margin, margin + 25);
        
        ctx.font = 'medium 10px "JetBrains Mono", monospace';
        ctx.fillStyle = "#475569"; // slate-600
        const dateText = new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
          year: "numeric",
          month: "long",
          day: "numeric"
        });
        ctx.fillText(dateText, isAr ? margin : pageW - margin, margin + 45);
        
        ctx.strokeStyle = "#e2e8f0"; // slate-200
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(margin, margin + 58);
        ctx.lineTo(pageW - margin, margin + 58);
        ctx.stroke();
        ctx.restore();
        
        // 2. FOOTER
        ctx.save();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(margin, pageH - footerH);
        ctx.lineTo(pageW - margin, pageH - footerH);
        ctx.stroke();
        
        ctx.font = 'italic 10px "Inter", sans-serif';
        ctx.fillStyle = "#94a3b8"; // slate-400
        const footerLeft = isAr ? "تم الإنشاء بواسطة نظام حسابات هجر" : "Generated via Hijr Physics Integration Suite";
        ctx.fillText(footerLeft, margin, pageH - footerH + 20);
        
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = "#475569";
        ctx.textAlign = "right";
        const pageNumText = isAr 
          ? `صفحة ${pageIdx + 1} من ${totalPages}`
          : `Page ${pageIdx + 1} of ${totalPages}`;
        ctx.fillText(pageNumText, pageW - margin, pageH - footerH + 20);
        ctx.restore();
        
        // 3. LOG CARDS
        let y = margin + headerH;
        const pageLogs = pagesData[pageIdx];
        
        for (const log of pageLogs) {
          ctx.save();
          
          let cardH = 135;
          cardH += Math.ceil(log.inputs.length / 2) * 24;
          if (log.steps && log.steps.length > 0) {
            cardH += 20 + log.steps.length * 20;
          }
          
          // Background card box
          ctx.fillStyle = "#f8fafc";
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(margin, y, pageW - margin * 2, cardH, 12);
          ctx.fill();
          ctx.stroke();
          
          // Type Badge on right / left
          ctx.font = 'bold 9px "JetBrains Mono", monospace';
          const badgeText = log.calcType.toUpperCase();
          const badgeW = ctx.measureText(badgeText).width + 12;
          
          ctx.fillStyle = "#e0e7ff";
          ctx.beginPath();
          ctx.roundRect(pageW - margin - badgeW - 20, y + 13, badgeW, 18, 4);
          ctx.fill();
          
          ctx.fillStyle = "#4338ca";
          ctx.fillText(badgeText, pageW - margin - badgeW - 14, y + 25);
          
          // Solver Name
          ctx.font = 'bold 13px "Space Grotesk", "Inter", sans-serif';
          ctx.fillStyle = "#0f172a";
          ctx.fillText(log.typeName, margin + 20, y + 25);
          
          // Formula
          ctx.font = 'italic 10.5px "JetBrains Mono", monospace';
          ctx.fillStyle = "#4f46e5";
          ctx.fillText(`${isAr ? "الصيغة" : "Formula"}: ${log.formula}`, margin + 20, y + 45);
          
          // Timestamp
          ctx.font = '400 9.5px "Inter", sans-serif';
          ctx.fillStyle = "#64748b";
          const formattedTime = new Date(log.timestamp).toLocaleString(lang === "ar" ? "ar-EG" : "en-US");
          ctx.textAlign = "right";
          ctx.fillText(formattedTime, pageW - margin - 20, y + 45);
          ctx.textAlign = "left";
          
          // Divider
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(margin + 20, y + 55);
          ctx.lineTo(pageW - margin - 20, y + 55);
          ctx.stroke();
          
          // Inputs
          ctx.font = '600 9.5px "Inter", sans-serif';
          ctx.fillStyle = "#475569";
          ctx.fillText(isAr ? "المدخلات المعطاة:" : "Given Inputs:", margin + 20, y + 72);
          
          let inputY = y + 88;
          log.inputs.forEach((inp, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const xOffset = col === 0 ? margin + 30 : margin + (pageW - margin * 2) / 2;
            const yOffset = row * 24;
            
            ctx.fillStyle = "#64748b";
            ctx.font = '600 10px "Inter", sans-serif';
            ctx.fillText(`${inp.name} (${inp.symbol}):`, xOffset, inputY + yOffset);
            
            const nameW = ctx.measureText(`${inp.name} (${inp.symbol}):`).width + 6;
            ctx.fillStyle = "#0f172a";
            ctx.font = 'bold 10px "JetBrains Mono", monospace';
            ctx.fillText(`${inp.value} ${inp.unit}`, xOffset + nameW, inputY + yOffset);
          });
          
          // Calculated Result Banner
          const resultBannerY = y + 88 + Math.ceil(log.inputs.length / 2) * 24 + 5;
          ctx.fillStyle = "#ecfdf5"; // emerald-50
          ctx.strokeStyle = "#a7f3d0"; // emerald-200
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(margin + 20, resultBannerY, pageW - margin * 2 - 40, 36, 8);
          ctx.fill();
          ctx.stroke();
          
          ctx.fillStyle = "#065f46";
          ctx.font = 'bold 10px "Inter", sans-serif';
          ctx.fillText(isAr ? "النتيجة النهائية المحسوبة:" : "CALCULATED FINAL RESULT:", margin + 35, resultBannerY + 22);
          
          const labelW = ctx.measureText(isAr ? "النتيجة النهائية المحسوبة:" : "CALCULATED FINAL RESULT:").width + 12;
          ctx.fillStyle = "#047857";
          ctx.font = 'extrabold 12.5px "JetBrains Mono", monospace';
          ctx.fillText(`${log.solvedSymbol} = ${log.result} ${log.unit}`, margin + 35 + labelW, resultBannerY + 22);
          
          // Steps
          if (log.steps && log.steps.length > 0) {
            const stepsStartY = resultBannerY + 48;
            ctx.fillStyle = "#475569";
            ctx.font = '600 9px "Inter", sans-serif';
            ctx.fillText(isAr ? "خطوات الحل التفصيلية:" : "Solution Steps:", margin + 20, stepsStartY);
            
            log.steps.forEach((step, stepIdx) => {
              ctx.font = '500 9px "JetBrains Mono", monospace';
              ctx.fillStyle = "#4f46e5";
              ctx.fillText(`${stepIdx + 1}.`, margin + 30, stepsStartY + 16 + stepIdx * 20);
              ctx.fillStyle = "#334155";
              ctx.font = '400 9px "Inter", sans-serif';
              ctx.fillText(step, margin + 48, stepsStartY + 16 + stepIdx * 20);
            });
          }
          
          ctx.restore();
          y += cardH + 20;
        }
        
        // Add page rendering to jsPDF
        const pageDataUrl = canvas.toDataURL("image/jpeg", 0.95);
        pdf.addImage(pageDataUrl, "JPEG", 0, 0, 210, 297, undefined, "FAST");
      }
      
      // Earn a small simulated creator revenue for compiling telemetry reports
      const earningsValue = 5.00;
      logWalletTransaction(
        "earn",
        earningsValue,
        `Telemetry Compilation: Generated Calculator History PDF Summary (${logs.length} entries)`,
        `تصدير القياسات: تم إنشاء تقرير سجل الحسابات بصيغة PDF لـ ${logs.length} عملية`
      );
      
      // Update stats count
      window.dispatchEvent(new Event("hagar_stats_updated"));
      
      // Save
      const titleCleaned = isAr ? "تقرير_حسابات_هجر" : "hijr_calculation_telemetry";
      pdf.save(`${titleCleaned}_${new Date().toISOString().slice(0,10)}.pdf`);
      
    } catch (e) {
      console.error("Failed to generate PDF summary:", e);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  useEffect(() => {
    loadLogs();
    
    // Listen to calculator history updates
    window.addEventListener("hagar_calc_logs_updated", loadLogs);
    return () => {
      window.removeEventListener("hagar_calc_logs_updated", loadLogs);
    };
  }, []);

  const handleDelete = (id: string) => {
    try {
      const filtered = logs.filter((log) => log.id !== id);
      localStorage.setItem("hagar_calc_logs", JSON.stringify(filtered));
      setLogs(filtered);
      
      // Update stats count
      const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      stats.totalCalculations = Math.max(0, filtered.length);
      localStorage.setItem("hagar_user_stats", JSON.stringify(stats));
      window.dispatchEvent(new Event("hagar_stats_updated"));
    } catch (e) {
      console.error(e);
    }
  };

  const handleClearAll = () => {
    try {
      localStorage.setItem("hagar_calc_logs", "[]");
      setLogs([]);
      
      const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      stats.totalCalculations = 0;
      localStorage.setItem("hagar_user_stats", JSON.stringify(stats));
      window.dispatchEvent(new Event("hagar_stats_updated"));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6" id="calculator-history" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
            <Clock className="w-6 h-6 text-indigo-400" />
            <span>{t.tabCalculatorHistory}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            {isAr ? "استعرض سجل العمليات الرياضية والحركية التي أجريتها بالكامل مع تفاصيل المدخلات." : "Audit all numerical kinetic or gravity integrations logged on this browser session."}
          </p>
        </div>

        {logs.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 animate-fade-in">
            <button
              onClick={exportHistoryToPdf}
              disabled={isGeneratingPdf}
              className="py-1.5 px-3.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 disabled:opacity-50 text-white rounded-xl text-xs font-semibold cursor-pointer transition-all active:scale-98 flex items-center gap-1.5 shadow-md shadow-cyan-500/5 border border-indigo-500/20"
            >
              {isGeneratingPdf ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>{isAr ? "جاري التصدير..." : "Exporting..."}</span>
                </>
              ) : (
                <>
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{isAr ? "تصدير ملخص PDF" : "Export PDF Summary"}</span>
                </>
              )}
            </button>

            <button
              onClick={handleClearAll}
              className="py-1.5 px-3 bg-red-950/40 hover:bg-red-950/60 text-red-400 border border-red-500/20 rounded-xl text-xs font-semibold cursor-pointer transition-all active:scale-98"
            >
              {isAr ? "مسح السجل بالكامل" : "Clear All Telemetry"}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* Left main area: Logs list */}
        <div className="lg:col-span-8 space-y-4">
          {logs.length === 0 ? (
            <div className="cosmic-panel p-12 text-center rounded-2xl border border-slate-850 flex flex-col items-center justify-center space-y-3">
              <AlertCircle className="w-10 h-10 text-slate-600 animate-pulse" />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-400">{isAr ? "سجل الحاسبة فارغ تماماً" : "No Mathematical Run Logs"}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed max-w-sm mx-auto">
                  {isAr ? "انتقل لقسم الحاسبة الكونية وقم بحل بعض مسائل الجاذبية لتظهر المعطيات هنا." : "Run gravity and velocity equations on the site solver to populate history stats."}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="p-5 bg-slate-950 rounded-2xl border border-slate-900 flex justify-between gap-4 items-start hover:border-slate-850 transition-all relative overflow-hidden"
                >
                  <div className="space-y-3 text-left flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[10.5px] font-mono text-cyan-400">
                      <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-850 font-bold uppercase text-[9px]">
                        {log.calcType}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-700" />
                        {new Date(log.timestamp).toLocaleString(lang === "ar" ? "ar-EG" : "en-US")}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-white">
                        {log.typeName} ({isAr ? "المتغير المحسوب:" : "Solved:"} {log.solvedSymbol})
                      </h4>

                      {/* Display input fields */}
                      <div className="flex flex-wrap gap-2">
                        {log.inputs.map((inp, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono bg-slate-900 border border-slate-850 px-2.5 py-1 rounded text-slate-400"
                          >
                            <strong>{inp.symbol}:</strong> {inp.value} {inp.unit}
                          </span>
                        ))}
                      </div>

                      {/* Result panel */}
                      <div className="p-3 bg-indigo-950/20 border border-indigo-500/10 rounded-xl max-w-sm">
                        <span className="text-[9px] uppercase font-mono text-indigo-400 font-bold block">{isAr ? "النتيجة النهائية" : "Calculated Result"}</span>
                        <span className="text-xs font-mono font-bold text-cyan-400 mt-0.5 block">{log.result} {log.unit}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(log.id)}
                    className="p-1.5 bg-slate-900 hover:bg-red-950/40 text-slate-500 hover:text-red-400 border border-slate-900 hover:border-red-500/20 rounded-lg transition-all cursor-pointer shrink-0 animate-fade-in"
                    title="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right side info panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isAr ? "التحقق والتحليل" : "Formulas Reference"}</span>
            </h3>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isAr
                ? "يتم تتبع مدخلاتك الحسابية محلياً لتسريع الوصول وتدقيق الثوابت الفيزيائية مثل ثابت الجاذبية العام (G)."
                : "Kinetic inputs are saved on your client cache to allow instant reloading of gravity and speed constraints."}
            </p>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 space-y-2 text-xs">
              <strong className="text-slate-300 block font-sans">{isAr ? "الجاذبية الكونية:" : "Gravity Formulation"}</strong>
              <code className="text-cyan-400 font-mono block text-[10.5px]">F = G × (m1 × m2) / r²</code>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 space-y-2 text-xs">
              <strong className="text-slate-300 block font-sans">{isAr ? "السرعة النهائية الكلاسيكية:" : "Final Linear Velocity"}</strong>
              <code className="text-cyan-400 font-mono block text-[10.5px]">v = u + a × t</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
