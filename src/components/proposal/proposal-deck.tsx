"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { SlideRenderModeProvider } from "@/components/proposal/slide-render-context";
import { SolarIcon } from "@/components/proposal/solar-icon";
import {
  Slide01Cover,
  Slide02About,
  Slide03Specialization,
  Slide04MarketProblem,
  Slide05ValueProp,
  Slide06Methodology,
  Slide07Traffic,
  Slide08Websites,
} from "@/components/proposal/slides-part-1";
import {
  Slide09Crm,
  Slide10Growth,
  Slide11AiTech,
  Slide12Integrated,
  Slide13Culture,
  Slide14Experience,
  Slide15Process,
  Slide16Closing,
} from "@/components/proposal/slides-part-2";
import { PROPOSAL_ASSETS, PROPOSAL_SLIDES } from "@/lib/proposal-data";
import "@/components/proposal/proposal.css";

const CANONICAL_W = 1600;
const CANONICAL_H = 900;

type DeckMode = "stage" | "scroll" | "grid";

const SLIDE_COMPONENTS = [
  Slide01Cover,
  Slide02About,
  Slide03Specialization,
  Slide04MarketProblem,
  Slide05ValueProp,
  Slide06Methodology,
  Slide07Traffic,
  Slide08Websites,
  Slide09Crm,
  Slide10Growth,
  Slide11AiTech,
  Slide12Integrated,
  Slide13Culture,
  Slide14Experience,
  Slide15Process,
  Slide16Closing,
];

function ScaledSlideFrame({
  SlideComponent,
  mode,
  slideKey,
  animate = false,
}: {
  SlideComponent: React.ComponentType;
  mode: "fit" | "width";
  slideKey?: number;
  animate?: boolean;
}) {
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = React.useState(0.65);

  React.useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      if (mode === "width") {
        setScale(rect.width / CANONICAL_W);
      } else {
        const nextScale = Math.min(rect.width / CANONICAL_W, rect.height / CANONICAL_H);
        setScale(Math.max(0.15, nextScale));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [mode]);

  React.useLayoutEffect(() => {
    if (!animate || !canvasRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = canvasRef.current;
    const ctx = gsap.context(() => {
      const photos = container.querySelectorAll('[data-anim="photo"]');
      const rules = container.querySelectorAll('[data-anim="rule"]');
      const titles = container.querySelectorAll('[data-anim="title"]');
      const subs = container.querySelectorAll('[data-anim="sub"]');
      const items = container.querySelectorAll('[data-anim="item"]');
      const svgDraws = container.querySelectorAll('[data-anim="svg-draw"]');

      if (photos.length) {
        gsap.from(photos, {
          opacity: 0,
          scale: 1.05,
          duration: 0.78,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (rules.length) {
        gsap.from(rules, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.55,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (titles.length) {
        gsap.from(titles, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (subs.length) {
        gsap.from(subs, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          delay: 0.1,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (items.length) {
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          delay: 0.14,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      svgDraws.forEach((node) => {
        if (typeof (node as SVGGeometryElement).getTotalLength === "function") {
          const geom = node as SVGGeometryElement;
          const length = geom.getTotalLength();
          if (length > 0) {
            gsap.fromTo(
              geom,
              { strokeDasharray: length, strokeDashoffset: length },
              {
                strokeDashoffset: 0,
                duration: 0.95,
                delay: 0.2,
                ease: "power2.out",
                clearProps: "strokeDasharray,strokeDashoffset",
              },
            );
          }
        }
      });
    }, container);

    return () => ctx.revert();
  }, [animate, slideKey]);

  const scaledW = CANONICAL_W * scale;
  const scaledH = CANONICAL_H * scale;

  if (mode === "width") {
    return (
      <SlideRenderModeProvider mode="static">
        <div
          ref={hostRef}
          style={{
            width: "100%",
            height: `${scaledH}px`,
            position: "relative",
            overflow: "hidden",
            borderRadius: "10px",
            border: "1px solid rgba(233, 208, 184, 0.14)",
            background: "#080808",
          }}
        >
          <div
            ref={canvasRef}
            className="jgw-scale-canvas"
            style={{ transform: `scale(${scale})` }}
          >
            <SlideComponent />
          </div>
        </div>
      </SlideRenderModeProvider>
    );
  }

  return (
    <SlideRenderModeProvider mode="stage">
      <div
        ref={hostRef}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="jgw-viewport-box"
          style={{
            width: `${scaledW}px`,
            height: `${scaledH}px`,
          }}
        >
          <div
            ref={canvasRef}
            className="jgw-scale-canvas"
            style={{ transform: `scale(${scale})` }}
          >
            <SlideComponent />
          </div>
        </div>
      </div>
    </SlideRenderModeProvider>
  );
}

export default function ProposalDeck() {
  const deckRef = React.useRef<HTMLDivElement | null>(null);
  const touchStartX = React.useRef<number | null>(null);
  const hasSyncedHash = React.useRef(false);
  const [current, setCurrent] = React.useState(0);
  const [mode, setMode] = React.useState<DeckMode>("stage");
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const total = PROPOSAL_SLIDES.length;

  React.useEffect(() => {
    const syncFromWindow = () => {
      const hash = window.location.hash;
      const match = hash.match(/slide-(\d{2})/i);
      if (match) {
        const idx = Number.parseInt(match[1], 10) - 1;
        if (idx >= 0 && idx < total) {
          setCurrent(idx);
        }
      }
      if (!hasSyncedHash.current && window.innerWidth < 768 && window.innerHeight > window.innerWidth) {
        setMode("scroll");
      }
      hasSyncedHash.current = true;
    };

    const rafId = window.requestAnimationFrame(syncFromWindow);
    window.addEventListener("hashchange", syncFromWindow);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromWindow);
    };
  }, [total]);

  React.useEffect(() => {
    if (!hasSyncedHash.current) return;
    const targetHash = `#${PROPOSAL_SLIDES[current].slug}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, "", targetHash);
    }
  }, [current]);

  const goTo = React.useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      setCurrent(clamped);
    },
    [total],
  );

  const toggleFullscreen = React.useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await (deckRef.current || document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in embedded previews
    }
  }, []);

  React.useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        if (mode === "stage") {
          e.preventDefault();
          goTo(current + 1);
        }
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (mode === "stage") {
          e.preventDefault();
          goTo(current - 1);
        }
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(total - 1);
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setMode((m) => (m === "grid" ? "stage" : "grid"));
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === "Escape" && mode === "grid") {
        setMode("stage");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, goTo, mode, toggleFullscreen, total]);

  const ActiveSlide = SLIDE_COMPONENTS[current];
  const slideMeta = PROPOSAL_SLIDES[current];
  const progressPct = ((current + 1) / total) * 100;

  return (
    <div ref={deckRef} className="jgw-deck">
      <header className="jgw-topbar">
        <div className="jgw-topbar-left">
          <Link href="/" className="jgw-home-link" aria-label="Voltar para o site da JAGWAR">
            <Image
              src={PROPOSAL_ASSETS.logoHorizontalLight}
              alt="JAGWAR"
              width={1670}
              height={378}
              unoptimized
              loading="eager"
              className="jgw-topbar-logo"
            />
          </Link>

          <div className="jgw-topbar-meta">
            <span className="jgw-topbar-counter">{slideMeta.number} / 16</span>
            <span className="jgw-topbar-sep" aria-hidden="true">
              ·
            </span>
            <span className="jgw-topbar-title">{slideMeta.navTitle}</span>
          </div>
        </div>

        <div className="jgw-topbar-actions">
          <div className="jgw-mode-group" role="group" aria-label="Modo de visualização">
            <button
              type="button"
              className="jgw-mode-btn"
              data-active={mode === "stage"}
              onClick={() => setMode("stage")}
            >
              <span>16:9</span>
            </button>
            <button
              type="button"
              className="jgw-mode-btn"
              data-active={mode === "scroll"}
              onClick={() => setMode("scroll")}
            >
              <SolarIcon name="scroll" size={14} />
              <span className="jgw-btn-label-hide-sm">Rolagem</span>
            </button>
            <button
              type="button"
              className="jgw-mode-btn"
              data-active={mode === "grid"}
              onClick={() => setMode("grid")}
            >
              <SolarIcon name="grid" size={14} />
              <span className="jgw-btn-label-hide-sm">Grade</span>
            </button>
          </div>

          <button
            type="button"
            className="jgw-tool-btn"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
            title="Tela cheia (F)"
          >
            <SolarIcon name={isFullscreen ? "minimize" : "maximize"} size={14} />
            <span className="jgw-btn-label-hide-sm">
              {isFullscreen ? "Sair" : "Tela cheia"}
            </span>
          </button>

          <button
            type="button"
            className="jgw-tool-btn"
            onClick={() => window.print()}
            aria-label="Exportar apresentação em PDF"
            title="Imprimir ou Salvar em PDF 16:9"
          >
            <SolarIcon name="printer" size={14} />
            <span className="jgw-btn-label-hide-sm">PDF</span>
          </button>
        </div>
      </header>

      {mode === "stage" ? (
        <>
          <main
            className="jgw-stage-wrap"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 48) {
                if (delta < 0) goTo(current + 1);
                else goTo(current - 1);
              }
            }}
          >
            <ScaledSlideFrame
              SlideComponent={ActiveSlide}
              mode="fit"
              slideKey={current}
              animate
            />
          </main>

          <nav className="jgw-bottombar" aria-label="Navegação de slides">
            <div className="jgw-progress-line" style={{ width: `${progressPct}%` }} />

            <button
              type="button"
              className="jgw-nav-btn"
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              aria-label="Slide anterior"
            >
              <SolarIcon name="altArrowLeft" size={15} />
              <span className="jgw-btn-label-hide-sm">Anterior</span>
            </button>

            <div className="jgw-dots-rail">
              {PROPOSAL_SLIDES.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  className="jgw-dot-pill"
                  data-current={s.index === current}
                  onClick={() => goTo(s.index)}
                  title={`${s.number} · ${s.navTitle}`}
                  aria-label={`Ir para slide ${s.number}: ${s.navTitle}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="jgw-nav-btn"
              onClick={() => goTo(current + 1)}
              disabled={current === total - 1}
              aria-label="Próximo slide"
            >
              <span className="jgw-btn-label-hide-sm">Próximo</span>
              <SolarIcon name="altArrowRight" size={15} />
            </button>
          </nav>
        </>
      ) : null}

      {mode === "scroll" ? (
        <main className="jgw-scroll-list">
          {SLIDE_COMPONENTS.map((SlideComp, idx) => {
            const meta = PROPOSAL_SLIDES[idx];
            return (
              <div key={meta.slug} id={meta.slug} className="jgw-scroll-item">
                <div className="jgw-scroll-label">
                  <span>
                    {meta.number} · {meta.kicker}
                  </span>
                  <span>{meta.navTitle}</span>
                </div>
                <ScaledSlideFrame SlideComponent={SlideComp} mode="width" />
              </div>
            );
          })}
        </main>
      ) : null}

      {mode === "grid" ? (
        <main className="jgw-grid-view" aria-label="Visão em grade dos 16 slides">
          {SLIDE_COMPONENTS.map((SlideComp, idx) => {
            const meta = PROPOSAL_SLIDES[idx];
            return (
              <button
                key={meta.slug}
                type="button"
                className="jgw-grid-card"
                data-current={idx === current}
                onClick={() => {
                  setCurrent(idx);
                  setMode("stage");
                }}
              >
                <div className="jgw-grid-thumb">
                  <ScaledSlideFrame SlideComponent={SlideComp} mode="width" />
                </div>
                <div className="jgw-grid-caption">
                  <span>{meta.number}</span>
                  <span>{meta.navTitle}</span>
                </div>
              </button>
            );
          })}
        </main>
      ) : null}

      <SlideRenderModeProvider mode="static">
        <div className="jgw-print-sheet" aria-hidden="true">
          {SLIDE_COMPONENTS.map((SlideComp, idx) => (
            <div key={PROPOSAL_SLIDES[idx].slug} className="jgw-print-page">
              <SlideComp />
            </div>
          ))}
        </div>
      </SlideRenderModeProvider>
    </div>
  );
}
