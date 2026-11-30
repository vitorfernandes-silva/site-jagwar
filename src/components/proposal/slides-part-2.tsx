"use client";

import Image from "next/image";
import Link from "next/link";
import { SlideFrame } from "@/components/proposal/slide-frame";
import { BorderBeam, LuxuryCard3D } from "@/components/proposal/luxury-primitives";
import { InteractiveGlobe } from "@/components/proposal/interactive-globe";
import { SolarIcon } from "@/components/proposal/solar-icon";
import { buildWhatsAppUrl } from "@/components/ui/whatsapp-float";
import {
  BRAND,
  PROPOSAL_ASSETS,
  SLIDE_09_DATA,
  SLIDE_10_DATA,
  SLIDE_11_DATA,
  SLIDE_12_DATA,
  SLIDE_13_DATA,
  SLIDE_14_DATA,
  SLIDE_15_DATA,
  SLIDE_16_DATA,
} from "@/lib/proposal-data";

export function Slide09Crm() {
  return (
    <SlideFrame slideNumber="09" kicker="Pilar 03" className="jgw-s09">
      <div className="jgw-split-52">
        <div className="jgw-pillar-detail-col">
          <div className="jgw-pillar-eyebrow" data-anim="sub">
            <span>PILAR 03 · RELACIONAMENTO</span>
          </div>
          <h2 className="jgw-h2-pillar" data-anim="title">
            {SLIDE_09_DATA.title}
          </h2>
          <p className="jgw-pillar-sub" data-anim="sub">
            {SLIDE_09_DATA.thesis}
          </p>

          <ul className="jgw-chip-list">
            {SLIDE_09_DATA.deliverables.map((item, idx) => (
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

        <div className="jgw-s09-canvas jgw-stage-3d">
          <div className="jgw-ambient-bloom jgw-ambient-bloom-center" aria-hidden="true" />
          <LuxuryCard3D bloom="center" beam tilt={4} data-anim="photo" className="jgw-crm-lux">
            <div className="jgw-crm-bg-art" aria-hidden="true">
              <Image
                src={PROPOSAL_ASSETS.serviceCrm3d}
                alt=""
                fill
                unoptimized
                loading="eager"
                className="jgw-crm-bg-img"
              />
            </div>

            <div className="jgw-crm-panel-inner">
              <div className="jgw-crm-header">
                <span>JORNADA AUTOMATIZADA</span>
                <span className="jgw-crm-badge">
                  <i className="jgw-signal-dot" aria-hidden="true" />
                  ATIVO
                </span>
              </div>

              <div className="jgw-crm-flow">
                <div className="jgw-crm-node jgw-crm-node-trigger" data-anim="item">
                  <div className="jgw-icon-badge jgw-icon-badge-sm">
                    <SolarIcon name="bagCheck" size={18} color="#E9D0B8" />
                  </div>
                  <b>Compra ou Abandono</b>
                </div>

                <div className="jgw-crm-connector" aria-hidden="true">
                  <span />
                </div>

                <div className="jgw-crm-node" data-anim="item">
                  <div className="jgw-icon-badge jgw-icon-badge-sm">
                    <SolarIcon name="users" size={18} color="#E9D0B8" />
                  </div>
                  <b>Segmentação da Base</b>
                </div>

                <div className="jgw-crm-connector" aria-hidden="true">
                  <span />
                </div>

                <div className="jgw-crm-channels">
                  <div className="jgw-crm-channel" data-anim="item">
                    <SolarIcon name="chatDots" size={22} color="#C99A62" />
                    <b>WhatsApp</b>
                  </div>
                  <div className="jgw-crm-channel" data-anim="item">
                    <SolarIcon name="letter" size={22} color="#C99A62" />
                    <b>E-mail</b>
                  </div>
                  <div className="jgw-crm-channel" data-anim="item">
                    <SolarIcon name="refreshCircle" size={22} color="#C99A62" />
                    <b>Recompra</b>
                  </div>
                </div>
              </div>
            </div>
          </LuxuryCard3D>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide10Growth() {
  return (
    <SlideFrame slideNumber="10" kicker="Pilar 04" className="jgw-s10">
      <div className="jgw-split-48-52">
        <div className="jgw-s10-visual jgw-stage-3d">
          <div className="jgw-ambient-bloom jgw-ambient-bloom-center" aria-hidden="true" />
          <LuxuryCard3D bloom="top" beam tilt={4} data-anim="photo" className="jgw-s10-lux">
            <div className="jgw-s10-bg-3d" aria-hidden="true">
              <Image
                src={PROPOSAL_ASSETS.serviceGrowth3d}
                alt="Escultura 3D de crescimento e anéis orbitais"
                fill
                unoptimized
                loading="eager"
                className="jgw-s10-bg-img"
              />
              <div className="jgw-s10-bg-scrim" />
            </div>

            <div className="jgw-s10-dash-inner">
              <div className="jgw-dash-head">
                <span className="jgw-dash-kicker">KPIs &amp; EXPERIMENTAÇÃO</span>
                <SolarIcon name="graphUp" size={20} color="#C99A62" />
              </div>

              <div className="jgw-dash-kpi-row">
                {["CAC", "LTV", "ROAS", "CONV."].map((code) => (
                  <div key={code} className="jgw-dash-kpi" data-anim="item">
                    <span>{code}</span>
                  </div>
                ))}
              </div>

              <div className="jgw-dash-chart-box">
                <svg viewBox="0 0 560 170" fill="none" className="jgw-dash-svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="jgwChartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C99A62" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#C99A62" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 142 C95 138, 138 106, 210 100 C275 94, 315 62, 380 54 C445 46, 488 22, 548 12 L548 164 L12 164 Z"
                    fill="url(#jgwChartFill)"
                  />
                  <path
                    d="M12 142 C95 138, 138 106, 210 100 C275 94, 315 62, 380 54 C445 46, 488 22, 548 12"
                    stroke="#E9D0B8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    data-anim="svg-draw"
                  />
                  <circle cx="210" cy="100" r="5" fill="#080808" stroke="#C99A62" strokeWidth="2" />
                  <circle cx="380" cy="54" r="5" fill="#080808" stroke="#C99A62" strokeWidth="2" />
                  <circle cx="548" cy="12" r="5.5" fill="#E9D0B8" />
                </svg>
              </div>

              <div className="jgw-dash-funnel">
                <div className="jgw-dash-funnel-row">
                  <span>Diagnóstico</span>
                  <i style={{ width: "88%" }} />
                </div>
                <div className="jgw-dash-funnel-row">
                  <span>Experimentos</span>
                  <i style={{ width: "70%" }} />
                </div>
                <div className="jgw-dash-funnel-row">
                  <span>Escala</span>
                  <i style={{ width: "56%" }} />
                </div>
              </div>
            </div>
          </LuxuryCard3D>
        </div>

        <div className="jgw-pillar-detail-col">
          <div className="jgw-pillar-eyebrow" data-anim="sub">
            <span>PILAR 04 · INTELIGÊNCIA</span>
          </div>
          <h2 className="jgw-h2-pillar" data-anim="title">
            {SLIDE_10_DATA.title}
          </h2>
          <p className="jgw-pillar-sub" data-anim="sub">
            {SLIDE_10_DATA.thesis}
          </p>

          <ul className="jgw-chip-list">
            {SLIDE_10_DATA.deliverables.map((item, idx) => (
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

export function Slide11AiTech() {
  return (
    <SlideFrame slideNumber="11" kicker="IA & Tecnologia" className="jgw-s11">
      <div className="jgw-s11-grid-bg" aria-hidden="true" />

      <div className="jgw-slide-stack jgw-s11-inner">
        <div className="jgw-head-center">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            IA como aceleradora{" "}
            <span className="jgw-champagne-text">de performance.</span>
          </h2>
        </div>

        <div className="jgw-s11-stage">
          <LuxuryCard3D bloom="center" beam tilt={3} data-anim="photo" className="jgw-s11-globe-card">
            <div className="jgw-s11-globe-wrap">
              <InteractiveGlobe size={400} />
              <div className="jgw-s11-globe-badge">
                <span className="jgw-signal-dot" aria-hidden="true" />
                <span>IA &amp; AUTOMAÇÃO</span>
              </div>
            </div>
          </LuxuryCard3D>

          <div className="jgw-s11-apps">
            {SLIDE_11_DATA.applications.map((app, idx) => (
              <LuxuryCard3D
                key={app.label}
                bloom={idx === 3 ? "top" : "none"}
                tilt={5}
                data-anim="item"
              >
                <div className="jgw-s11-app-inner">
                  <div className="jgw-s11-app-head">
                    <span className="jgw-s11-app-num">0{idx + 1}</span>
                    <div className="jgw-icon-badge jgw-icon-badge-sm">
                      <SolarIcon name={app.icon} size={18} color="#C99A62" />
                    </div>
                  </div>
                  <p>{app.label}</p>
                </div>
              </LuxuryCard3D>
            ))}
          </div>
        </div>

        <LuxuryCard3D bloom="center" tilt={2} data-anim="sub">
          <div className="jgw-conclusion-inner">
            <span className="jgw-rule-gold" data-anim="rule" />
            <p>{SLIDE_11_DATA.principle}</p>
          </div>
        </LuxuryCard3D>
      </div>
    </SlideFrame>
  );
}

export function Slide12Integrated() {
  return (
    <SlideFrame slideNumber="12" kicker="Marketing Integrado" className="jgw-s12">
      <div className="jgw-slide-stack">
        <div className="jgw-head-center">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            Todos os pontos de contato{" "}
            <span className="jgw-champagne-text">conectados.</span>
          </h2>
        </div>

        <div className="jgw-s12-timeline">
          <svg className="jgw-s12-svg-rail" viewBox="0 0 1200 4" fill="none" aria-hidden="true">
            <line
              x1="0"
              y1="2"
              x2="1200"
              y2="2"
              stroke="#C99A62"
              strokeWidth="1.6"
              data-anim="svg-draw"
            />
          </svg>
          {SLIDE_12_DATA.steps.map((st, idx) => (
            <LuxuryCard3D
              key={st.num}
              bloom={idx === 2 || idx === 5 ? "top" : "none"}
              tilt={5}
              data-anim="item"
            >
              <div className="jgw-s12-step-inner">
                <div className="jgw-s12-node">
                  <SolarIcon name={st.icon} size={22} color="#E9D0B8" />
                </div>
                <span className="jgw-s12-num">{st.num}</span>
                <h3 className="jgw-s12-title">{st.label}</h3>
              </div>
            </LuxuryCard3D>
          ))}
        </div>

        <div className="jgw-s12-roles">
          {SLIDE_12_DATA.roles.map((r, idx) => (
            <LuxuryCard3D
              key={r.pillar}
              bloom={idx === 3 ? "corner" : "none"}
              beam={idx === 3}
              tilt={4}
              data-anim="item"
            >
              <div className="jgw-s12-role-inner">
                <div className="jgw-icon-badge jgw-icon-badge-sm">
                  <SolarIcon name={r.icon} size={18} color="#C99A62" />
                </div>
                <div>
                  <b>{r.pillar}</b> <span>{r.verb}</span>
                </div>
              </div>
            </LuxuryCard3D>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide13Culture() {
  return (
    <SlideFrame slideNumber="13" kicker="Diferenciais" className="jgw-s13">
      <div className="jgw-s13-accent" aria-hidden="true">
        <Image
          src={PROPOSAL_ASSETS.jaguarAccent}
          alt=""
          fill
          unoptimized
          loading="eager"
          className="jgw-s13-accent-img"
        />
      </div>

      <div className="jgw-slide-stack jgw-s13-inner">
        <div className="jgw-head-row">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            O que faz a <span className="jgw-gold-text">JAGWAR</span> diferente?
          </h2>
          <Image
            src={PROPOSAL_ASSETS.jaguarMark}
            alt="Símbolo JAGWAR"
            width={44}
            height={44}
            unoptimized
            loading="eager"
            className="jgw-seal-mark-lg"
            data-anim="photo"
          />
        </div>

        <div className="jgw-s13-columns">
          {SLIDE_13_DATA.differentials.map((dif, idx) => (
            <LuxuryCard3D
              key={dif.num}
              bloom="top"
              beam={idx === 1}
              tilt={4}
              data-anim="item"
            >
              <div className="jgw-s13-col-inner">
                <div className="jgw-s13-col-top">
                  <span className="jgw-s13-num">{dif.num}</span>
                  <div className="jgw-icon-badge">
                    <SolarIcon name={dif.icon} size={22} color="#C99A62" />
                  </div>
                </div>
                <div>
                  <h3 className="jgw-s13-col-title">{dif.title}</h3>
                  <p className="jgw-s13-col-sub">{dif.sub}</p>
                </div>
              </div>
            </LuxuryCard3D>
          ))}
        </div>

        <LuxuryCard3D bloom="center" tilt={2} data-anim="sub">
          <div className="jgw-conclusion-inner">
            <span className="jgw-rule-gold" data-anim="rule" />
            <p>{SLIDE_13_DATA.signature}</p>
          </div>
        </LuxuryCard3D>
      </div>
    </SlideFrame>
  );
}

export function Slide14Experience() {
  return (
    <SlideFrame slideNumber="14" kicker="Experiência" className="jgw-s14">
      <div className="jgw-split-40-60">
        <div className="jgw-s14-left">
          <div>
            <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
              Experiência em{" "}
              <span className="jgw-champagne-text">projetos reais.</span>
            </h2>
          </div>

          <div className="jgw-s14-eco">
            <div className="jgw-deliverables-head" data-anim="sub">
              ECOSSISTEMA DE PARCEIROS
            </div>
            <div className="jgw-s14-eco-grid">
              {SLIDE_14_DATA.ecosystemPartners.map((partner) => (
                <div key={partner.name} className="jgw-s14-eco-cell" data-anim="item">
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={140}
                    height={40}
                    unoptimized
                    loading="eager"
                    className={`jgw-s14-eco-img ${partner.invertOnDark ? "jgw-invert-dark" : ""}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <p className="jgw-s14-note" data-anim="sub">
            {SLIDE_14_DATA.transparencyNote}
          </p>
        </div>

        <div className="jgw-s14-right">
          <div className="jgw-s14-brands-grid">
            {SLIDE_14_DATA.portfolioBrands.map((brand, idx) => (
              <LuxuryCard3D
                key={brand}
                bloom={idx % 4 === 0 ? "corner" : "none"}
                tilt={5}
                data-anim="item"
              >
                <div className="jgw-s14-brand-inner">
                  <strong className="jgw-s14-brand-name">{brand}</strong>
                </div>
              </LuxuryCard3D>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide15Process() {
  return (
    <SlideFrame slideNumber="15" kicker="Próximos Passos" className="jgw-s15">
      <div className="jgw-slide-stack">
        <div className="jgw-head-center">
          <h2 className="jgw-h2 jgw-h2-xl" data-anim="title">
            Todo crescimento começa{" "}
            <span className="jgw-champagne-text">com um diagnóstico.</span>
          </h2>
        </div>

        <div className="jgw-s15-timeline">
          <svg className="jgw-s15-svg-rail" viewBox="0 0 1120 4" fill="none" aria-hidden="true">
            <line
              x1="0"
              y1="2"
              x2="1120"
              y2="2"
              stroke="#C99A62"
              strokeWidth="1.6"
              data-anim="svg-draw"
            />
          </svg>
          <div className="jgw-s15-steps">
            {SLIDE_15_DATA.steps.map((st, idx) => (
              <div key={st.num} className="jgw-s15-card" data-anim="item">
                <div className="jgw-s15-circle">
                  <span>{st.num}</span>
                </div>
                <LuxuryCard3D
                  bloom={idx === 0 ? "top" : "none"}
                  beam={idx === 0}
                  tilt={5}
                  className="jgw-s15-lux"
                >
                  <div className="jgw-s15-card-inner">
                    <div className="jgw-icon-badge">
                      <SolarIcon name={st.icon} size={22} color="#E9D0B8" />
                    </div>
                    <div>
                      <h3>{st.title}</h3>
                      <p className="jgw-s15-sub">{st.sub}</p>
                    </div>
                  </div>
                </LuxuryCard3D>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide16Closing() {
  const waHref = buildWhatsAppUrl(
    "Olá! Vi a apresentação institucional da JAGWAR e quero solicitar meu diagnóstico gratuito.",
  );

  return (
    <SlideFrame slideNumber="16" kicker="Encerramento" hideChrome className="jgw-s16">
      <div className="jgw-s16-media" aria-hidden="true" data-anim="photo">
        <Image
          src={PROPOSAL_ASSETS.closingModel}
          alt=""
          fill
          unoptimized
          loading="eager"
          className="jgw-s16-img"
        />
        <div className="jgw-s16-scrim" />
        <div className="jgw-ambient-bloom jgw-ambient-bloom-right" />
      </div>

      <div className="jgw-s16-frame" aria-hidden="true">
        <BorderBeam duration={8} />
      </div>

      <div className="jgw-s16-content">
        <div className="jgw-s16-top" data-anim="sub">
          <Image
            src={PROPOSAL_ASSETS.logoHorizontalLight}
            alt="JAGWAR Performance & Growth"
            width={1670}
            height={378}
            unoptimized
            loading="eager"
            className="jgw-s16-logo"
          />
        </div>

        <div className="jgw-s16-center">
          <h2 className="jgw-s16-h2" data-anim="title">
            Pronto para levar sua marca{" "}
            <span className="jgw-champagne-text">ao próximo nível?</span>
          </h2>

          <div className="jgw-s16-actions" data-anim="sub">
            <Link href="/configurar-projeto" className="jgw-cta-gold">
              <span>{SLIDE_16_DATA.ctaLabel}</span>
              <span className="jgw-cta-ico">
                <SolarIcon name="arrowRightUp" size={18} color="#080808" />
              </span>
            </Link>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="jgw-cta-ghost"
            >
              <SolarIcon name="chatDots" size={18} color="#E9D0B8" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="jgw-s16-bottom" data-anim="sub">
          <span className="jgw-s16-slogan-foot">{BRAND.slogan}</span>

          <div className="jgw-s16-contacts">
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              <SolarIcon name="chatDots" size={16} color="#C99A62" />
              <span>{BRAND.whatsappDisplay}</span>
            </a>
            <a href={`mailto:${BRAND.email}`}>
              <SolarIcon name="letter" size={16} color="#C99A62" />
              <span>{BRAND.email}</span>
            </a>
            <Link href="/">
              <SolarIcon name="global" size={16} color="#C99A62" />
              <span>{BRAND.website}</span>
            </Link>
            {BRAND.instagramHandle ? <span>{BRAND.instagramHandle}</span> : null}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
