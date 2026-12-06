// Shared by the contact form (browser) and the contact API route (server).

export const inquiryTypes = [
  "General Inquiry",
  "Software Development",
  "Website Development",
  "Mobile Application Development",
  "AI & Automation",
  "Business Strategy",
  "Partnership",
  "Product Collaboration",
  "Other",
] as const;

export const budgets = [
  "Not yet determined",
  "Under USD 1,000",
  "USD 1,000–5,000",
  "USD 5,000–10,000",
  "USD 10,000–25,000",
  "Above USD 25,000",
  "Prefer not to say",
] as const;

export const timelines = [
  "Exploring an idea",
  "Within one month",
  "Within three months",
  "Within six months",
  "More than six months",
  "Flexible",
] as const;

export const MESSAGE_MAX = 5000;

export interface ContactInput {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
  organization?: string;
  website?: string;
  budget?: string;
  timeline?: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max = 300): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function parseContact(raw: Record<string, unknown>): { data: ContactInput; errors: ContactErrors } {
  const data: ContactInput = {
    name: clean(raw.name, 120),
    email: clean(raw.email, 200),
    inquiryType: clean(raw.inquiryType, 60),
    message: typeof raw.message === "string" ? raw.message.trim() : "",
    organization: clean(raw.organization, 150),
    website: clean(raw.website, 200),
    budget: clean(raw.budget, 60),
    timeline: clean(raw.timeline, 60),
  };

  const errors: ContactErrors = {};
  if (!data.name) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!(inquiryTypes as readonly string[]).includes(data.inquiryType)) errors.inquiryType = "Please select an inquiry type.";
  if (!data.message) errors.message = "Please enter a message.";
  else if (data.message.length > MESSAGE_MAX) errors.message = "Your message is too long.";
  if (data.budget && !(budgets as readonly string[]).includes(data.budget)) data.budget = "";
  if (data.timeline && !(timelines as readonly string[]).includes(data.timeline)) data.timeline = "";

  return { data, errors };
}
