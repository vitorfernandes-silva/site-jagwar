"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { PROPOSAL_ASSETS } from "@/lib/proposal-data";

export function SlideFrame({
  slideNumber,
  kicker,
  hideChrome = false,
  className = "",
  children,
}: {
  slideNumber: string;
  kicker: string;
  hideChrome?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`jgw-slide ${className}`}
      aria-label={`Slide ${slideNumber} | ${kicker}`}
      data-slide={slideNumber}
    >
      {!hideChrome ? (
        <header className="jgw-folio-top" data-anim="sub">
          <div className="jgw-folio-kicker">
            <span className="jgw-folio-dot" aria-hidden="true" />
            <span className="jgw-folio-num">{slideNumber}</span>
            <span className="jgw-folio-text">{kicker}</span>
          </div>
          <Image
            src={PROPOSAL_ASSETS.jaguarMark}
            alt="JAGWAR"
            width={24}
            height={24}
            unoptimized
            loading="eager"
            className="jgw-folio-mark"
          />
        </header>
      ) : null}

      {children}
    </section>
  );
}
