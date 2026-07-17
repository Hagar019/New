import React, { useState, useEffect } from "react";

interface LinkStatusIndicatorProps {
  url?: string;
  lang?: string;
}

export const LinkStatusIndicator: React.FC<LinkStatusIndicatorProps> = ({ url, lang = "ar" }) => {
  const [status, setStatus] = useState<"offline" | "checking" | "online">(() => {
    return url ? "checking" : "offline";
  });

  useEffect(() => {
    if (!url) {
      setStatus("offline");
      return;
    }

    let isMounted = true;
    setStatus("checking");

    const checkUrl = `/api/check-link?url=${encodeURIComponent(url)}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    fetch(checkUrl, {
      signal: controller.signal
    })
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setStatus(data.online ? "online" : "offline");
        }
      })
      .catch((err) => {
        if (isMounted) {
          setStatus("offline");
        }
      })
      .finally(() => {
        clearTimeout(timeoutId);
      });

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [url]);

  if (!url) {
    return (
      <span
        className="inline-flex items-center justify-center w-1.5 h-1.5 rounded-full bg-slate-700/80 border border-slate-800 shrink-0 select-none"
        title={lang === "ar" ? "الموقع غير متوفر ✕" : "Website unavailable ✕"}
      />
    );
  }

  if (status === "checking") {
    return (
      <span
        className="inline-flex items-center justify-center w-1.5 h-1.5 rounded-full bg-amber-500 border border-amber-600 animate-pulse shrink-0 select-none"
        title={lang === "ar" ? "جاري التحقق من الموقع..." : "Verifying website status..."}
      />
    );
  }

  if (status === "online") {
    return (
      <span
        className="inline-flex items-center justify-center w-1.5 h-1.5 rounded-full bg-emerald-500 border border-emerald-600 shadow-[0_0_6px_rgba(16,185,129,0.7)] shrink-0 select-none relative"
        title={lang === "ar" ? "الموقع نشط ومتصل ✓" : "Website is active & online ✓"}
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center justify-center w-1.5 h-1.5 rounded-full bg-rose-500 border border-rose-600 shrink-0 select-none"
      title={lang === "ar" ? "الموقع غير نشط أو لا يمكن الوصول إليه" : "Website inactive or unreachable"}
    />
  );
};
