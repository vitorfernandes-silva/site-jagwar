"use client";

import * as React from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "@/components/proposal/glowing-effect";
import { useSlideRenderMode } from "@/components/proposal/slide-render-context";

export function BorderBeam({
  duration = 5.5,
  className,
}: {
  duration?: number;
  className?: string;
}) {
  const renderMode = useSlideRenderMode();
  if (renderMode === "static") return null;

  return (
    <div
      aria-hidden="true"
      className={cn("jgw-border-beam", className)}
      style={{ "--beam-duration": `${duration}s` } as React.CSSProperties}
    />
  );
}

export interface LuxuryCard3DProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  ambientGlow?: boolean;
  beam?: boolean;
  bloom?: "none" | "top" | "center" | "corner";
  tilt?: number;
  "data-anim"?: string;
}

export function LuxuryCard3D({
  children,
  className,
  glow = true,
  ambientGlow = true,
  beam = false,
  bloom = "none",
  tilt = 5,
  "data-anim": dataAnim,
}: LuxuryCard3DProps) {
  const renderMode = useSlideRenderMode();
  const cardRef = useRefSafe();

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (renderMode !== "stage" || !cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);

    if (tilt > 0) {
      const rx = (0.5 - py) * tilt * 2;
      const ry = (px - 0.5) * tilt * 2;
      gsap.to(el, {
        rotateX: rx,
        rotateY: ry,
        duration: 0.35,
        ease: "power2.out",
        transformPerspective: 1100,
        overwrite: "auto",
      });
    }
  };

  const onPointerLeave = () => {
    if (renderMode !== "stage" || !cardRef.current) return;
    if (tilt > 0) {
      gsap.to(cardRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.65,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  return (
    <div
      ref={cardRef}
      data-anim={dataAnim}
      data-bloom={bloom}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn("jgw-lux-card", className)}
    >
      {glow ? (
        <GlowingEffect
          spread={34}
          proximity={110}
          inactiveZone={0.45}
          borderWidth={1.3}
          ambient={ambientGlow}
        />
      ) : null}

      {beam ? <BorderBeam /> : null}

      {bloom !== "none" ? (
        <span className={cn("jgw-lux-bloom", `jgw-lux-bloom-${bloom}`)} aria-hidden="true" />
      ) : null}

      <span className="jgw-lux-spotlight" aria-hidden="true" />
      <span className="jgw-lux-specular" aria-hidden="true" />

      <div className="jgw-lux-inner">{children}</div>
    </div>
  );
}

function useRefSafe() {
  return React.useRef<HTMLDivElement | null>(null);
}
