import type { ReactNode } from "react";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export default function PropostaLayout({ children }: { children: ReactNode }) {
  return <div className={`${inter.variable} ${inter.className}`}>{children}</div>;
}
