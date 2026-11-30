"use client";

import { memo, useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { useSlideRenderMode } from "@/components/proposal/slide-render-context";

export interface GlowingEffectProps {
  blur?: number;
  inactiveZone?: number;
  proximity?: number;
  spread?: number;
  glow?: boolean;
  ambient?: boolean;
  className?: string;
  disabled?: boolean;
  movementDuration?: number;
  borderWidth?: number;
}

/**
 * Adapted from 21st.dev Glowing Effect (id=1567) for JAGWAR's scaled 16:9 canvas.
 * Uses GSAP for angle interpolation and JAGWAR champagne/gold metallic stops.
 */
export const GlowingEffect = memo(
  ({
    blur = 0,
    inactiveZone = 0.55,
    proximity = 96,
    spread = 28,
    glow = true,
    ambient = true,
    className,
    movementDuration = 1.4,
    borderWidth = 1.25,
    disabled = false,
  }: GlowingEffectProps) => {
    const renderMode = useSlideRenderMode();
    const isStatic = renderMode === "static" || disabled;
    const containerRef = useRef<HTMLDivElement>(null);
    const lastPosition = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef<number>(0);

    const handleMove = useCallback(
      (e?: MouseEvent | { x: number; y: number }) => {
        if (!containerRef.current || isStatic) return;

        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }

        animationFrameRef.current = requestAnimationFrame(() => {
          const element = containerRef.current;
          if (!element) return;

          const { left, top, width, height } = element.getBoundingClientRect();
          const mouseX = e?.x ?? lastPosition.current.x;
          const mouseY = e?.y ?? lastPosition.current.y;

          if (e) {
            lastPosition.current = { x: mouseX, y: mouseY };
          }

          const center = [left + width * 0.5, top + height * 0.5];
          const distanceFromCenter = Math.hypot(mouseX - center[0], mouseY - center[1]);
          const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone;

          if (distanceFromCenter < inactiveRadius) {
            element.style.setProperty("--active", ambient ? "0.38" : "0");
            return;
          }

          const isActive =
            mouseX > left - proximity &&
            mouseX < left + width + proximity &&
            mouseY > top - proximity &&
            mouseY < top + height + proximity;

          element.style.setProperty("--active", isActive ? "1" : ambient ? "0.35" : "0");

          if (!isActive) return;

          const currentAngle = parseFloat(element.style.getPropertyValue("--start")) || 0;
          const targetAngle =
            (180 * Math.atan2(mouseY - center[1], mouseX - center[0])) / Math.PI + 90;

          const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180;
          const newAngle = currentAngle + angleDiff;
          const proxy = { val: currentAngle };

          gsap.to(proxy, {
            val: newAngle,
            duration: movementDuration,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => {
              element.style.setProperty("--start", String(proxy.val));
            },
          });
        });
      },
      [inactiveZone, proximity, movementDuration, ambient, isStatic],
    );

    useEffect(() => {
      if (isStatic) return;

      const handlePointerMove = (e: PointerEvent) => handleMove(e);
      document.body.addEventListener("pointermove", handlePointerMove, { passive: true });

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        document.body.removeEventListener("pointermove", handlePointerMove);
      };
    }, [handleMove, isStatic]);

    if (isStatic) {
      return null;
    }

    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        style={
          {
            "--blur": `${blur}px`,
            "--spread": spread,
            "--start": "32",
            "--active": ambient ? "0.38" : "0",
            "--glowingeffect-border-width": `${borderWidth}px`,
            "--gradient": `radial-gradient(circle, rgba(233,208,184,0.9) 12%, rgba(233,208,184,0) 24%),
              radial-gradient(circle at 40% 40%, rgba(201,154,98,0.95) 8%, rgba(201,154,98,0) 20%),
              repeating-conic-gradient(
                from 225deg at 50% 50%,
                #E9D0B8 0%,
                #C99A62 20%,
                #FFFFFF 32%,
                #8C6438 48%,
                #E9D0B8 68%,
                #C99A62 85%,
                #E9D0B8 100%
              )`,
          } as React.CSSProperties
        }
        className={cn(
          "jgw-glow-host",
          glow && "opacity-100",
          blur > 0 && "blur-[var(--blur)]",
          className,
        )}
      >
        <div className="jgw-glow-ring" />
      </div>
    );
  },
);

GlowingEffect.displayName = "GlowingEffect";

export default GlowingEffect;
