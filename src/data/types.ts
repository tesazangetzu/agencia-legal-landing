export type IconName =
  | "file-signature"
  | "users-round"
  | "shield-check"
  | "receipt"
  | "coins"
  | "calendar-clock"
  | "handshake"
  | "compass"
  | "message-circle"
  | "mail"
  | "phone"
  | "facebook"
  | "whatsapp"
  | "arrow-right"
  | "check"
  | "menu"
  | "close"
  | "spark";

export type WhatsappContext =
  | "general"
  | "deudas"
  | "civil"
  | "familia"
  | "penal";

export interface NavItem {
  label: string;
  href: string;
}

export interface Area {
  id: "civil" | "familia" | "penal";
  title: string;
  description: string;
  services: string[];
  icon: IconName;
  whatsappContext: WhatsappContext;
}

export interface DebtService {
  title: string;
  description: string;
  services: string[];
  note: string;
  ctaLabel: string;
  whatsappContext: WhatsappContext;
}

export interface Differentiator {
  number: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}
