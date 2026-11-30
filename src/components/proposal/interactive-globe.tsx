"use client";

import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useSlideRenderMode } from "@/components/proposal/slide-render-context";

export interface GlobeProps {
  className?: string;
  size?: number;
  dotColor?: string;
  arcColor?: string;
  markerColor?: string;
  autoRotateSpeed?: number;
  connections?: { from: [number, number]; to: [number, number] }[];
  markers?: { lat: number; lng: number; label?: string }[];
}

const JAGWAR_MARKERS = [
  { lat: -23.55, lng: -46.63, label: "Dados & BI" },
  { lat: 40.71, lng: -74.0, label: "Meta Ads" },
  { lat: 51.51, lng: -0.13, label: "Agentes IA" },
  { lat: 35.68, lng: 139.69, label: "Automação" },
  { lat: 1.35, lng: 103.82, label: "CRO" },
  { lat: -33.87, lng: 151.21, label: "CRM" },
  { lat: 25.2, lng: 55.27, label: "Escala" },
  { lat: 48.85, lng: 2.35, label: "Criativos" },
];

const JAGWAR_CONNECTIONS: { from: [number, number]; to: [number, number] }[] = [
  { from: [-23.55, -46.63], to: [40.71, -74.0] },
  { from: [40.71, -74.0], to: [51.51, -0.13] },
  { from: [51.51, -0.13], to: [48.85, 2.35] },
  { from: [48.85, 2.35], to: [25.2, 55.27] },
  { from: [25.2, 55.27], to: [1.35, 103.82] },
  { from: [1.35, 103.82], to: [35.68, 139.69] },
  { from: [35.68, 139.69], to: [-33.87, 151.21] },
  { from: [-23.55, -46.63], to: [51.51, -0.13] },
  { from: [-23.55, -46.63], to: [25.2, 55.27] },
];

function latLngToXYZ(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

function rotateY(x: number, y: number, z: number, angle: number): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x * cos + z * sin, y, -x * sin + z * cos];
}

function rotateX(x: number, y: number, z: number, angle: number): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x, y * cos - z * sin, y * sin + z * cos];
}

function project(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  fov: number,
): [number, number, number] {
  const scale = fov / (fov + z);
  return [x * scale + cx, y * scale + cy, z];
}

/**
 * Adapted from 21st.dev Interactive Globe (id=10073) for JAGWAR champagne/gold obsidian aesthetic.
 */
export function InteractiveGlobe({
  className,
  size = 460,
  dotColor = "rgba(233, 208, 184, ALPHA)",
  arcColor = "rgba(201, 154, 98, 0.45)",
  markerColor = "rgba(233, 208, 184, 1)",
  autoRotateSpeed = 0.0028,
  connections = JAGWAR_CONNECTIONS,
  markers = JAGWAR_MARKERS,
}: GlobeProps) {
  const renderMode = useSlideRenderMode();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotYRef = useRef(0.65);
  const rotXRef = useRef(0.26);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startRotY: number;
    startRotX: number;
  }>({ active: false, startX: 0, startY: 0, startRotY: 0, startRotX: 0 });
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const dotsRef = useRef<[number, number, number][]>([]);

  useEffect(() => {
    const dots: [number, number, number][] = [];
    const numDots = 1100;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numDots; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numDots);
      dots.push([
        Math.cos(theta) * Math.sin(phi),
        Math.cos(phi),
        Math.sin(theta) * Math.sin(phi),
      ]);
    }
    dotsRef.current = dots;
  }, []);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || size;
    const h = canvas.clientHeight || size;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.39;
    const fov = 620;

    if (!dragRef.current.active) {
      rotYRef.current += autoRotateSpeed;
    }

    timeRef.current += 0.016;
    const time = timeRef.current;

    ctx.clearRect(0, 0, w, h);

    // Warm champagne/gold outer atmospheric bloom
    const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.45, cx, cy, radius * 1.45);
    glowGrad.addColorStop(0, "rgba(201, 154, 98, 0.14)");
    glowGrad.addColorStop(0.55, "rgba(233, 208, 184, 0.05)");
    glowGrad.addColorStop(1, "rgba(8, 8, 8, 0)");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle glass sphere rim
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(233, 208, 184, 0.18)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const ry = rotYRef.current;
    const rx = rotXRef.current;

    const dots = dotsRef.current;
    for (let i = 0; i < dots.length; i++) {
      let [x, y, z] = dots[i];
      x *= radius;
      y *= radius;
      z *= radius;

      [x, y, z] = rotateX(x, y, z, rx);
      [x, y, z] = rotateY(x, y, z, ry);

      if (z > 0) continue;

      const [sx, sy] = project(x, y, z, cx, cy, fov);
      const depthAlpha = Math.max(0.12, 1 - (z + radius) / (2 * radius));
      const dotSize = 0.9 + depthAlpha * 0.85;

      ctx.beginPath();
      ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
      ctx.fillStyle = dotColor.replace("ALPHA", (depthAlpha * 0.82).toFixed(2));
      ctx.fill();
    }

    for (const conn of connections) {
      const [lat1, lng1] = conn.from;
      const [lat2, lng2] = conn.to;

      let [x1, y1, z1] = latLngToXYZ(lat1, lng1, radius);
      let [x2, y2, z2] = latLngToXYZ(lat2, lng2, radius);

      [x1, y1, z1] = rotateX(x1, y1, z1, rx);
      [x1, y1, z1] = rotateY(x1, y1, z1, ry);
      [x2, y2, z2] = rotateX(x2, y2, z2, rx);
      [x2, y2, z2] = rotateY(x2, y2, z2, ry);

      if (z1 > radius * 0.3 && z2 > radius * 0.3) continue;

      const [sx1, sy1] = project(x1, y1, z1, cx, cy, fov);
      const [sx2, sy2] = project(x2, y2, z2, cx, cy, fov);

      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;
      const midZ = (z1 + z2) / 2;
      const midLen = Math.sqrt(midX * midX + midY * midY + midZ * midZ) || 1;
      const arcHeight = radius * 1.24;
      const [scx, scy] = project(
        (midX / midLen) * arcHeight,
        (midY / midLen) * arcHeight,
        (midZ / midLen) * arcHeight,
        cx,
        cy,
        fov,
      );

      ctx.beginPath();
      ctx.moveTo(sx1, sy1);
      ctx.quadraticCurveTo(scx, scy, sx2, sy2);
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      const t = (Math.sin(time * 1.2 + lat1 * 0.1) + 1) / 2;
      const tx = (1 - t) * (1 - t) * sx1 + 2 * (1 - t) * t * scx + t * t * sx2;
      const ty = (1 - t) * (1 - t) * sy1 + 2 * (1 - t) * t * scy + t * t * sy2;

      ctx.beginPath();
      ctx.arc(tx, ty, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = markerColor;
      ctx.fill();
    }

    for (const marker of markers) {
      let [x, y, z] = latLngToXYZ(marker.lat, marker.lng, radius);
      [x, y, z] = rotateX(x, y, z, rx);
      [x, y, z] = rotateY(x, y, z, ry);

      if (z > radius * 0.12) continue;

      const [sx, sy] = project(x, y, z, cx, cy, fov);
      const pulse = Math.sin(time * 2 + marker.lat) * 0.5 + 0.5;

      ctx.beginPath();
      ctx.arc(sx, sy, 4 + pulse * 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(201, 154, 98, ${(0.28 + pulse * 0.2).toFixed(2)})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = markerColor;
      ctx.fill();

      if (marker.label) {
        ctx.font = '500 10.5px "Inter", sans-serif';
        ctx.fillStyle = "rgba(233, 208, 184, 0.85)";
        ctx.fillText(marker.label, sx + 9, sy + 3.5);
      }
    }
  }, [dotColor, arcColor, markerColor, autoRotateSpeed, connections, markers, size]);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldAnimate = renderMode === "stage" && !reduced;

    if (shouldAnimate) {
      let active = true;
      const tick = () => {
        if (!active) return;
        drawFrame();
        animRef.current = requestAnimationFrame(tick);
      };
      animRef.current = requestAnimationFrame(tick);
      return () => {
        active = false;
        cancelAnimationFrame(animRef.current);
      };
    }

    drawFrame();
    return undefined;
  }, [drawFrame, renderMode]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (renderMode !== "stage") return;
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        startRotY: rotYRef.current,
        startRotX: rotXRef.current,
      };
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [renderMode],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      rotYRef.current = dragRef.current.startRotY + dx * 0.005;
      rotXRef.current = Math.max(-1, Math.min(1, dragRef.current.startRotX + dy * 0.005));
    },
    [],
  );

  const onPointerUp = useCallback(() => {
    dragRef.current.active = false;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={cn(
        renderMode === "stage" ? "cursor-grab active:cursor-grabbing" : "",
        className,
      )}
      style={{ width: size, height: size, display: "block" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      aria-label="Globo 3D interativo de inteligência e automação"
    />
  );
}
