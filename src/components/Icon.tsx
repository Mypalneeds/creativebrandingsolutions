import { Factory, PencilRuler, Network, FileText, Package, Layers, Gift, Building2, Crown, Box, Boxes, Zap, Handshake, Lightbulb, Globe, Truck, Store, Route, Phone, Mail, MapPin, ArrowRight, ArrowUpRight, Plus, X, Menu, ChevronDown, ChevronLeft, ChevronRight, Check, Landmark, Fuel, Scale, UtensilsCrossed, UserRound, FileCheck2, Palette } from "lucide-react";
import type { LucideProps } from "lucide-react";

const MAP = {
  factory: Factory, ruler: PencilRuler, network: Network, file: FileText, box: Package, layers: Layers, gift: Gift, building: Building2,
  chess: Crown, cube: Box, boxes: Boxes, bolt: Zap, handshake: Handshake, bulb: Lightbulb, globe: Globe, truck: Truck, store: Store, road: Route,
  phone: Phone, mail: Mail, pin: MapPin, arrow: ArrowRight, arrowUp: ArrowUpRight, plus: Plus, close: X, menu: Menu, down: ChevronDown, left: ChevronLeft, right: ChevronRight, check: Check,
  bank: Landmark, oil: Fuel, scale: Scale, food: UtensilsCrossed, user: UserRound, contract: FileCheck2, swatch: Palette,
} as const;

export type IconName = keyof typeof MAP;
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = MAP[name];
  return <C aria-hidden {...props} />;
}

export function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.07L2 22l5.05-1.5A9.94 9.94 0 1 0 12.04 2Zm0 18.2c-1.5 0-2.9-.42-4.1-1.15l-.3-.18-3 .89.9-2.92-.2-.3a8.2 8.2 0 1 1 6.7 3.66Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.65.31-.22.25-.85.83-.85 2.04 0 1.2.87 2.37 1 2.53.12.17 1.72 2.62 4.16 3.68.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
