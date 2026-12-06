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
  /** One-line summary used on cards. */
  description: string;
  category: string;
  status: VentureStatus;
  ownership: VentureOwnership;
  url?: string;
  imageSrc?: string;
  published: boolean;
  order: number;
  /** Detail page content. Sections without content are not rendered. */
  detail: {
    overview: string;
    problem?: string;
    audience?: string;
    available?: string[];
    planned?: string[];
    statusNote: string;
  };
}
