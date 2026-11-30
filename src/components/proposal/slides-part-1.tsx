"use client";

import Image from "next/image";
import { SlideFrame } from "@/components/proposal/slide-frame";
import { BorderBeam, LuxuryCard3D } from "@/components/proposal/luxury-primitives";
import { GlowingEffect } from "@/components/proposal/glowing-effect";
import { SolarIcon } from "@/components/proposal/solar-icon";
import {
  BRAND,
  PROPOSAL_ASSETS,
  SLIDE_02_DATA,
  SLIDE_03_DATA,
  SLIDE_04_DATA,
  SLIDE_05_DATA,
  SLIDE_06_DATA,
  SLIDE_07_DATA,
  SLIDE_08_DATA,
} from "@/lib/proposal-data";

export function Slide01Cover() {
  return (
    <SlideFrame slideNumber="01" kicker="Capa" hideChrome className="jgw-s01">
      <div className="jgw-s01-media" aria-hidden="true" data-anim="photo">
        <Image
          src={PROPOSAL_ASSETS.coverModel}
          alt=""
          fill
          unoptimized
          loading="eager"
          className="jgw-s01-img"
        />
        <div className="jgw-s01-scrim" />
        <div className="jgw-ambient-bloom jgw-ambient-bloom-right" />
      </div>

      <div className="jgw-s01-frame" aria-hidden="true">
        <BorderBeam duration={8} />
      </div>

      <div className="jgw-s01-content">
        <div className="jgw-s01-eyebrow" data-anim="sub">
          <span className="jgw-rule-gold" data-anim="rule" />
          <span>PROPOSTA COMERCIAL</span>
        </div>

        <div className="jgw-s01-logo-wrap" data-anim="title">
          <Image
            src={PROPOSAL_ASSETS.logoVerticalLight}
            alt="JAGWAR Performance & Growth"
            width={1024}
            height={512}
            unoptimized
            loading="eager"
            className="jgw-s01-logo"
          />
          <h1 className="jgw-sr">
            {BRAND.name} {BRAND.subtitle}
          </h1>
        </div>

        <p className="jgw-s01-slogan" data-anim="title">
          Mais performance para sua marca{" "}
          <span className="jgw-gold-text">crescer mais.</span>
        </p>

        <p className="jgw-s01-complement" data-anim="sub">
          {BRAND.segment}
        </p>

        <div className="jgw-s01-meta" data-anim="sub">
          <span>Tráfego Pago</span>
          <span>Criação de Sites</span>
          <span>CRM</span>
          <span>Growth</span>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide02About() {
  return (
    <SlideFrame slideNumber="02" kicker="Quem Somos" className="jgw-s02">
      <div className="jgw-split-55">
        <div className="jgw-s02-left">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            Não somos apenas uma agência.{" "}
            <span className="jgw-champagne-text">Somos parceiros de crescimento.</span>
          </h2>

          <p className="jgw-lead" data-anim="sub">
            {SLIDE_02_DATA.lead}
          </p>

          <div className="jgw-s02-pillars">
            {SLIDE_02_DATA.pillars.map((item, idx) => (
              <LuxuryCard3D
                key={item.label}
                bloom={idx === 2 ? "top" : "none"}
                beam={idx === 2}
                tilt={5}
                data-anim="item"
              >
                <div className="jgw-s02-pill-body">
                  <div className="jgw-icon-badge">
                    <SolarIcon name={item.icon} size={22} color="#E9D0B8" />
                  </div>
                  <div>
                    <div className="jgw-s02-pill-title">{item.label}</div>
                    <div className="jgw-s02-pill-desc">{item.desc}</div>
                  </div>
                </div>
              </LuxuryCard3D>
            ))}
          </div>
        </div>

        <div className="jgw-s02-right jgw-stage-3d">
          <div className="jgw-editorial-photo-frame jgw-tilt-frame-left" data-anim="photo">
            <GlowingEffect spread={36} proximity={120} borderWidth={1.4} ambient />
            <Image
              src={PROPOSAL_ASSETS.editorialPortrait}
              alt="Editorial de moda feminina JAGWAR"
              fill
              unoptimized
              loading="eager"
              className="jgw-cover-img jgw-pos-top"
            />
            <div className="jgw-photo-vignette" aria-hidden="true" />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide03Specialization() {
  return (
    <SlideFrame slideNumber="03" kicker="Especialização" className="jgw-s03">
      <div className="jgw-split-52">
        <div className="jgw-s03-left">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            Moda é desejo.{" "}
            <span className="jgw-champagne-text">Crescimento é estratégia.</span>
          </h2>

          <ul className="jgw-s03-list">
            {SLIDE_03_DATA.items.map((item, idx) => (
              <li key={item.text} data-anim="item">
                <LuxuryCard3D
                  tilt={3}
                  bloom={idx === 0 ? "corner" : "none"}
                  className="jgw-s03-lux-item"
                >
                  <div className="jgw-s03-row-inner">
                    <span className="jgw-s03-ico">
                      <SolarIcon name={item.icon} size={20} color="#C99A62" />
                    </span>
                    <span>{item.text}</span>
                  </div>
                </LuxuryCard3D>
              </li>
            ))}
          </ul>

          <LuxuryCard3D bloom="top" tilt={2} data-anim="sub">
            <blockquote className="jgw-quote-card">
              {SLIDE_03_DATA.quote}
            </blockquote>
          </LuxuryCard3D>
        </div>

        <div className="jgw-s03-mosaic jgw-stage-3d">
          <div className="jgw-mosaic-main jgw-depth-card-1" data-anim="photo">
            <GlowingEffect spread={30} borderWidth={1.2} ambient />
            <Image
              src={PROPOSAL_ASSETS.fabricDetail}
              alt="Acessório de couro preto e seda champagne"
              fill
              unoptimized
              loading="eager"
              className="jgw-cover-img"
            />
          </div>
          <div className="jgw-mosaic-sub-row">
            <div className="jgw-mosaic-sub jgw-depth-card-2" data-anim="photo">
              <Image
                src={PROPOSAL_ASSETS.serviceCreatives}
                alt="Produção de campanha de moda em estúdio"
                fill
                unoptimized
                loading="eager"
                className="jgw-cover-img"
              />
            </div>
            <div className="jgw-mosaic-sub jgw-depth-card-3" data-anim="photo">
              <Image
                src={PROPOSAL_ASSETS.boutiqueShowroom}
                alt="Curadoria de coleção em boutique de moda"
                fill
                unoptimized
                loading="eager"
                className="jgw-cover-img"
              />
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide04MarketProblem() {
  return (
    <SlideFrame slideNumber="04" kicker="Diagnóstico" className="jgw-s04">
      <div className="jgw-slide-stack">
        <div className="jgw-head-block">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            Por que tantos e-commerces{" "}
            <span className="jgw-champagne-text">não escalam?</span>
          </h2>
        </div>

        <div className="jgw-s04-grid">
          {SLIDE_04_DATA.problems.map((prob, idx) => (
            <LuxuryCard3D
              key={prob.num}
              className={idx >= 3 ? "jgw-problem-card-wide" : "jgw-problem-card-col2"}
              bloom={idx === 0 || idx === 4 ? "corner" : "none"}
              beam={idx === 4}
              tilt={5}
              data-anim="item"
            >
              <div className="jgw-problem-inner">
                <div className="jgw-problem-top">
                  <span className="jgw-problem-num">{prob.num}</span>
                  <div className="jgw-icon-badge">
                    <SolarIcon name={prob.icon} size={22} color="#E9D0B8" />
                  </div>
                </div>
                <h3 className="jgw-card-title">{prob.title}</h3>
              </div>
            </LuxuryCard3D>
          ))}
        </div>

        <LuxuryCard3D bloom="center" beam tilt={2} data-anim="sub">
          <div className="jgw-conclusion-inner">
            <span className="jgw-rule-gold" data-anim="rule" />
            <p>{SLIDE_04_DATA.conclusion}</p>
          </div>
        </LuxuryCard3D>
      </div>
    </SlideFrame>
  );
}

export function Slide05ValueProp() {
  const [p1, p2, p3, p4] = SLIDE_05_DATA.pillars;

  return (
    <SlideFrame slideNumber="05" kicker="Proposta de Valor" className="jgw-s05">
      <div className="jgw-s05-bg-accent" aria-hidden="true">
        <Image
          src={PROPOSAL_ASSETS.jaguarAccent}
          alt=""
          fill
          unoptimized
          loading="eager"
          className="jgw-s05-bg-img"
        />
      </div>

      <div className="jgw-slide-stack jgw-s05-inner">
        <div className="jgw-head-center">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            Quatro pilares.{" "}
            <span className="jgw-gold-text">Uma direção.</span>
          </h2>
        </div>

        <div className="jgw-orbital">
          <svg
            className="jgw-orbital-lines"
            viewBox="0 0 1440 540"
            fill="none"
            aria-hidden="true"
          >
            <path d="M475 130 L595 215" stroke="rgba(201,154,98,0.55)" strokeWidth="1.4" data-anim="svg-draw" />
            <path d="M475 410 L595 325" stroke="rgba(201,154,98,0.55)" strokeWidth="1.4" data-anim="svg-draw" />
            <path d="M965 130 L845 215" stroke="rgba(201,154,98,0.55)" strokeWidth="1.4" data-anim="svg-draw" />
            <path d="M965 410 L845 325" stroke="rgba(201,154,98,0.55)" strokeWidth="1.4" data-anim="svg-draw" />
          </svg>

          <div className="jgw-orbital-col">
            {[p1, p3].map((p) => (
              <LuxuryCard3D key={p.num} bloom="corner" tilt={5} data-anim="item">
                <div className="jgw-pillar-node-inner">
                  <div className="jgw-pillar-head">
                    <span className="jgw-pillar-num">{p.num}</span>
                    <span className="jgw-pillar-role">{p.role}</span>
                    <div className="jgw-icon-badge jgw-icon-badge-sm">
                      <SolarIcon name={p.icon} size={18} color="#E9D0B8" />
                    </div>
                  </div>
                  <h3 className="jgw-pillar-name">{p.name}</h3>
                  <p className="jgw-pillar-summary">{p.summary}</p>
                </div>
              </LuxuryCard3D>
            ))}
          </div>

          <div className="jgw-orbital-hub jgw-stage-3d" data-anim="photo">
            <div className="jgw-orbit-3d-ring" aria-hidden="true" />
            <div className="jgw-orbit-3d-ring-2" aria-hidden="true" />
            <div className="jgw-orbital-core">
              <BorderBeam duration={6} />
              <Image
                src={PROPOSAL_ASSETS.jaguarMark}
                alt="Símbolo JAGWAR"
                width={96}
                height={96}
                unoptimized
                loading="eager"
                className="jgw-orbital-mark"
              />
              <span className="jgw-orbital-label">{BRAND.name}</span>
            </div>
          </div>

          <div className="jgw-orbital-col">
            {[p2, p4].map((p) => (
              <LuxuryCard3D key={p.num} bloom="corner" tilt={5} data-anim="item">
                <div className="jgw-pillar-node-inner">
                  <div className="jgw-pillar-head">
                    <span className="jgw-pillar-num">{p.num}</span>
                    <span className="jgw-pillar-role">{p.role}</span>
                    <div className="jgw-icon-badge jgw-icon-badge-sm">
                      <SolarIcon name={p.icon} size={18} color="#E9D0B8" />
                    </div>
                  </div>
                  <h3 className="jgw-pillar-name">{p.name}</h3>
                  <p className="jgw-pillar-summary">{p.summary}</p>
                </div>
              </LuxuryCard3D>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide06Methodology() {
  return (
    <SlideFrame slideNumber="06" kicker="Metodologia" className="jgw-s06">
      <div className="jgw-slide-stack">
        <div className="jgw-head-center">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            Um sistema contínuo{" "}
            <span className="jgw-champagne-text">de crescimento.</span>
          </h2>
        </div>

        <div className="jgw-s06-stage">
          <div className="jgw-s06-flow">
            {SLIDE_06_DATA.stages.map((st, idx) => (
              <div key={st.num} className="jgw-s06-step-wrap" data-anim="item">
                <LuxuryCard3D
                  bloom={idx === 3 ? "top" : "none"}
                  beam={idx === 3}
                  tilt={5}
                  className="jgw-s06-lux"
                >
                  <div className="jgw-s06-card-inner">
                    <div className="jgw-s06-card-top">
                      <span className="jgw-pillar-num">{st.num}</span>
                      <div className="jgw-icon-badge">
                        <SolarIcon name={st.icon} size={24} color="#E9D0B8" />
                      </div>
                    </div>
                    <div>
                      <h3 className="jgw-s06-title">{st.name}</h3>
                      <p className="jgw-s06-sub">{st.sub}</p>
                    </div>
                  </div>
                </LuxuryCard3D>
                {idx < SLIDE_06_DATA.stages.length - 1 ? (
                  <div className="jgw-s06-arrow" aria-hidden="true">
                    <SolarIcon name="arrowRight" size={20} color="#C99A62" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="jgw-s06-return">
            <svg viewBox="0 0 1200 110" fill="none" className="jgw-s06-arc" aria-hidden="true">
              <path
                d="M1060 8 C1060 76, 140 76, 140 12"
                stroke="rgba(201,154,98,0.45)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                data-anim="svg-draw"
              />
              <path
                d="M132 22 L140 10 L149 22"
                stroke="#E9D0B8"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <LuxuryCard3D bloom="center" tilt={2} data-anim="sub" className="jgw-s06-return-lux">
              <div className="jgw-s06-return-inner">
                <span className="jgw-signal-dot" aria-hidden="true" />
                <span>{SLIDE_06_DATA.returnLabel}</span>
              </div>
            </LuxuryCard3D>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide07Traffic() {
  return (
    <SlideFrame slideNumber="07" kicker="Pilar 01" className="jgw-s07">
      <div className="jgw-split-52">
        <div className="jgw-pillar-detail-col">
          <div className="jgw-pillar-eyebrow" data-anim="sub">
            <span>PILAR 01 · AQUISIÇÃO</span>
          </div>
          <h2 className="jgw-h2-pillar" data-anim="title">
            {SLIDE_07_DATA.title}
          </h2>
          <p className="jgw-pillar-sub" data-anim="sub">
            {SLIDE_07_DATA.thesis}
          </p>

          <ul className="jgw-chip-list">
            {SLIDE_07_DATA.deliverables.map((item, idx) => (
              <li key={item} data-anim="item">
                <LuxuryCard3D
                  tilt={3}
                  bloom={idx === 0 ? "corner" : "none"}
                  className="jgw-chip-lux"
                >
                  <div className="jgw-chip-inner">
                    <SolarIcon name="checkCircle" size={18} color="#C99A62" />
                    <span>{item}</span>
                  </div>
                </LuxuryCard3D>
              </li>
            ))}
          </ul>
        </div>

        <div className="jgw-s07-visual jgw-stage-3d">
          <div className="jgw-ambient-bloom jgw-ambient-bloom-center" aria-hidden="true" />
          <div className="jgw-s07-3d-frame" data-anim="photo">
            <GlowingEffect spread={36} borderWidth={1.4} ambient />
            <Image
              src={PROPOSAL_ASSETS.serviceTraffic3d}
              alt="Tablet 3D obsidian e ouro de performance em mídia paga"
              fill
              unoptimized
              loading="eager"
              className="jgw-cover-img"
            />
            <div className="jgw-s07-scrim" aria-hidden="true" />

            <div className="jgw-s07-hud-top">
              <div className="jgw-hud-pill" data-anim="item">
                <SolarIcon name="target" size={15} color="#E9D0B8" />
                <span>META &amp; GOOGLE ADS</span>
              </div>
              <div className="jgw-hud-pill" data-anim="item">
                <SolarIcon name="bolt" size={15} color="#C99A62" />
                <span>ESCALA ORIENTADA A ROI</span>
              </div>
            </div>

            <div className="jgw-s07-floating-hud" data-anim="item">
              <LuxuryCard3D bloom="top" beam tilt={4}>
                <div className="jgw-hud-kpis">
                  <span>CAC</span>
                  <span>CPC</span>
                  <span>CPA</span>
                  <span>ROAS</span>
                </div>
              </LuxuryCard3D>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide08Websites() {
  return (
    <SlideFrame slideNumber="08" kicker="Pilar 02" className="jgw-s08">
      <div className="jgw-split-48-52">
        <div className="jgw-s08-3d-stage jgw-stage-3d">
          <div className="jgw-ambient-bloom jgw-ambient-bloom-center" aria-hidden="true" />
          <div className="jgw-s08-render-card" data-anim="photo">
            <GlowingEffect spread={38} borderWidth={1.4} ambient />
            <BorderBeam duration={7} />
            <Image
              src={PROPOSAL_ASSETS.serviceCro3d}
              alt="Arquitetura 3D de loja virtual, funil e checkout"
              fill
              unoptimized
              loading="eager"
              className="jgw-cover-img"
            />
            <div className="jgw-s08-scrim" aria-hidden="true" />

            <div className="jgw-s08-float-pills">
              <div className="jgw-hud-pill" data-anim="item">
                <SolarIcon name="smartphone" size={15} color="#E9D0B8" />
                <span>MOBILE-FIRST</span>
              </div>
              <div className="jgw-hud-pill" data-anim="item">
                <SolarIcon name="bagCheck" size={15} color="#C99A62" />
                <span>CHECKOUT OTIMIZADO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="jgw-pillar-detail-col">
          <div className="jgw-pillar-eyebrow" data-anim="sub">
            <span>PILAR 02 · CONVERSÃO</span>
          </div>
          <h2 className="jgw-h2-pillar" data-anim="title">
            {SLIDE_08_DATA.title}
          </h2>
          <p className="jgw-pillar-sub" data-anim="sub">
            {SLIDE_08_DATA.thesis}
          </p>

          <ul className="jgw-chip-list">
            {SLIDE_08_DATA.deliverables.map((item, idx) => (
              <li key={item} data-anim="item">
                <LuxuryCard3D
                  tilt={3}
                  bloom={idx === 0 ? "corner" : "none"}
                  className="jgw-chip-lux"
                >
                  <div className="jgw-chip-inner">
                    <SolarIcon name="checkCircle" size={18} color="#C99A62" />
                    <span>{item}</span>
                  </div>
                </LuxuryCard3D>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SlideFrame>
  );
}
