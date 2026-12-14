"use client";

import { useEffect, useId, useState, type ReactNode } from "react";

type LiquidGlassProps = {
  children?: ReactNode;
  className?: string;
  /** Refraction strength in px. 30-80 looks good; higher bends the edges more. */
  scale?: number;
  /** How soft the transition from distorted edge to clear centre is. */
  edgeBlur?: number;
};

// Displacement map: R drives x, B drives y. Mid-grey (128) = no shift,
// so the blurred grey centre stays clear and only the rim bends the backdrop.
function buildMap(edgeBlur: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" preserveAspectRatio="none">
<defs>
<linearGradient id="x" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient>
<filter id="b"><feGaussianBlur stdDeviation="${edgeBlur}"/></filter>
</defs>
<rect width="400" height="400" fill="#000"/>
<rect width="400" height="400" fill="url(#x)"/>
<rect width="400" height="400" fill="url(#y)" style="mix-blend-mode:difference"/>
<rect x="48" y="48" width="304" height="304" rx="64" fill="rgb(128,128,128)" filter="url(#b)"/>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function LiquidGlass({
  children,
  className = "",
  scale = 50,
  edgeBlur = 20,
}: LiquidGlassProps) {
  const id = "lg" + useId().replace(/:/g, "");
  const [refracts, setRefracts] = useState(false);

  // SVG filters inside backdrop-filter only render in Chromium browsers.
  // Detect after mount so server and client HTML match.
  useEffect(() => {
    const brands = (navigator as any).userAgentData?.brands as
      | { brand: string }[]
      | undefined;
    setRefracts(!!brands?.some((b) => /Chromium/i.test(b.brand)));
  }, []);

  const backdrop = refracts
    ? `url(#${id}) blur(1px) saturate(1.5) brightness(1.08)`
    : "blur(16px) saturate(1.5)";

  return (
    <>
      <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden>
        <filter
          id={id}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={buildMap(edgeBlur)}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="map"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="B"
          />
        </filter>
      </svg>

      <div
        className={`relative overflow-hidden rounded-3xl border border-white/30 bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(255,255,255,0.15)] ${className}`}
        style={{ backdropFilter: backdrop, WebkitBackdropFilter: backdrop }}
      >
        {/* soft specular highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/30 via-transparent to-white/10" />
        <div className="relative">{children}</div>
      </div>
    </>
  );
}
