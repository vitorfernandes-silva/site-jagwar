"use client";

import type { CSSProperties } from "react";
import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { ArrowLeftIcon } from "@solar-icons/react/linear/arrow-left";
import { ArrowRightIcon } from "@solar-icons/react/linear/arrow-right";
import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { Bag4Icon } from "@solar-icons/react/linear/bag-4";
import { BagCheckIcon } from "@solar-icons/react/linear/bag-check";
import { BagHeartIcon } from "@solar-icons/react/linear/bag-heart";
import { BoltIcon } from "@solar-icons/react/linear/bolt";
import { CartCheckIcon } from "@solar-icons/react/linear/cart-check";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { Code2Icon } from "@solar-icons/react/linear/code-2";
import { CpuBoltIcon } from "@solar-icons/react/linear/cpu-bolt";
import { CrownMinimalisticIcon } from "@solar-icons/react/linear/crown-minimalistic";
import { CursorClickIcon } from "@solar-icons/react/linear/cursor-click";
import { DiagramUpIcon } from "@solar-icons/react/linear/diagram-up";
import { DocumentTextIcon } from "@solar-icons/react/linear/document-text";
import { EyeIcon } from "@solar-icons/react/linear/eye";
import { GlobalIcon } from "@solar-icons/react/linear/global";
import { GraphUpIcon } from "@solar-icons/react/linear/graph-up";
import { HeartPulseIcon } from "@solar-icons/react/linear/heart-pulse";
import { Home2Icon } from "@solar-icons/react/linear/home-2";
import { LayersIcon } from "@solar-icons/react/linear/layers";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MagicWand3Icon } from "@solar-icons/react/linear/magic-wand-3";
import { MaximizeSquareMinimalisticIcon } from "@solar-icons/react/linear/maximize-square-minimalistic";
import { MinimalisticMagnifierIcon } from "@solar-icons/react/linear/minimalistic-magnifier";
import { MinimizeSquareMinimalisticIcon } from "@solar-icons/react/linear/minimize-square-minimalistic";
import { MonitorSmartphoneIcon } from "@solar-icons/react/linear/monitor-smartphone";
import { PieChart2Icon } from "@solar-icons/react/linear/pie-chart-2";
import { PrinterMinimalisticIcon } from "@solar-icons/react/linear/printer-minimalistic";
import { RefreshCircleIcon } from "@solar-icons/react/linear/refresh-circle";
import { Rocket2Icon } from "@solar-icons/react/linear/rocket-2";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { ShieldCheckIcon } from "@solar-icons/react/linear/shield-check";
import { Shop2Icon } from "@solar-icons/react/linear/shop-2";
import { SmartphoneIcon } from "@solar-icons/react/linear/smartphone";
import { StarShineIcon } from "@solar-icons/react/linear/star-shine";
import { TargetIcon } from "@solar-icons/react/linear/target";
import { Tuning2Icon } from "@solar-icons/react/linear/tuning-2";
import { UnlinkIcon } from "@solar-icons/react/linear/unlink";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { Widget5Icon } from "@solar-icons/react/linear/widget-5";
import type { ProposalIconName } from "@/lib/proposal-data";

export type SolarUiIconName =
  | ProposalIconName
  | "altArrowLeft"
  | "altArrowRight"
  | "arrowLeft"
  | "arrowRight"
  | "arrowRightUp"
  | "home"
  | "grid"
  | "scroll"
  | "maximize"
  | "minimize"
  | "printer";

const ICON_MAP = {
  target: TargetIcon,
  monitorSmartphone: MonitorSmartphoneIcon,
  users: UsersGroupRoundedIcon,
  graphUp: GraphUpIcon,
  bagHeart: BagHeartIcon,
  unlink: UnlinkIcon,
  cursorClick: CursorClickIcon,
  cpuBolt: CpuBoltIcon,
  rocket: Rocket2Icon,
  magnifier: MinimalisticMagnifierIcon,
  route: RouteIcon,
  layers: LayersIcon,
  tuning: Tuning2Icon,
  crown: CrownMinimalisticIcon,
  shieldCheck: ShieldCheckIcon,
  starShine: StarShineIcon,
  chatDots: ChatRoundDotsIcon,
  letter: LetterIcon,
  global: GlobalIcon,
  checkCircle: CheckCircleIcon,
  bagCheck: BagCheckIcon,
  cartCheck: CartCheckIcon,
  refreshCircle: RefreshCircleIcon,
  heartPulse: HeartPulseIcon,
  diagramUp: DiagramUpIcon,
  pieChart: PieChart2Icon,
  bolt: BoltIcon,
  eye: EyeIcon,
  magicWand: MagicWand3Icon,
  code: Code2Icon,
  smartphone: SmartphoneIcon,
  shop: Shop2Icon,
  altArrowLeft: AltArrowLeftIcon,
  altArrowRight: AltArrowRightIcon,
  arrowLeft: ArrowLeftIcon,
  arrowRight: ArrowRightIcon,
  arrowRightUp: ArrowRightUpIcon,
  home: Home2Icon,
  grid: Widget5Icon,
  scroll: DocumentTextIcon,
  maximize: MaximizeSquareMinimalisticIcon,
  minimize: MinimizeSquareMinimalisticIcon,
  printer: PrinterMinimalisticIcon,
  bag4: Bag4Icon,
} as const;

export function SolarIcon({
  name,
  size = 22,
  color = "currentColor",
  strokeWidth = 1.5,
  className,
  style,
}: {
  name: SolarUiIconName | "bag4";
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const Component = ICON_MAP[name];
  return (
    <Component
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={className}
      style={style}
      aria-hidden="true"
    />
  );
}
