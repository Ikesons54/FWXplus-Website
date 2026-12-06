// Insights articles. The list is empty until the first real article is ready:
// never add placeholder or invented entries (Content Specification 10.5).
export const insightCategories = [
  "Innovation",
  "Technology",
  "Artificial Intelligence",
  "Product Development",
  "Business Strategy",
  "Research",
  "Digital Transformation",
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export interface Insight {
  slug: string;
  title: string;
  summary: string;
  category: InsightCategory;
  author: string;
  /** ISO date, e.g. "2027-01-15" */
  publishedAt: string;
  updatedAt?: string;
  readingMinutes?: number;
  /** Paragraphs of the article body. */
  body: string[];
}

export const insights: Insight[] = [];
