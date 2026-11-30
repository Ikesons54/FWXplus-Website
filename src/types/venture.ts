export type VentureStatus =
  | "Concept"
  | "Research"
  | "In Development"
  | "Beta"
  | "Live"
  | "Paused"
  | "Archived";

export type VentureOwnership =
  | "Owned by FWXplus"
  | "Operated by FWXplus"
  | "Developed for a client"
  | "Partner project"
  | "Portfolio feature";

export interface Venture {
  slug: string;
  name: string;
  description: string;
  category: string;
  status: VentureStatus;
  ownership: VentureOwnership;
  audience?: string;
  url?: string;
  imageSrc?: string;
  published: boolean;
  order: number;
}
