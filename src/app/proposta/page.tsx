import type { Metadata } from "next";
import ProposalDeck from "@/components/proposal/proposal-deck";

export const metadata: Metadata = {
  title: "Proposta Comercial | JAGWAR Performance & Growth",
  description:
    "Apresentação institucional e comercial 16:9 da JAGWAR Performance & Growth para e-commerces de moda.",
};

export default function PropostaPage() {
  return <ProposalDeck />;
}
