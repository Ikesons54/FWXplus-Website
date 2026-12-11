import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/shared/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "How the Frameworks x+ (FWXplus) website uses cookies and similar technologies.",
  path: "/cookies",
});

const sections: LegalSection[] = [
  {
    heading: "What cookies are",
    body: (
      <p>
        Cookies are small text files that websites can save in your browser. They are often used to remember preferences or to track
        visitors across websites.
      </p>
    ),
  },
  {
    heading: "Cookies on this website",
    body: (
      <>
        <p>This website does not set cookies. We do not use:</p>
        <ul>
          <li>Analytics or visitor-tracking cookies.</li>
          <li>Advertising or retargeting cookies.</li>
          <li>Social media tracking pixels.</li>
        </ul>
        <p>Because we do not use these technologies, you will not see a cookie consent banner on this website.</p>
      </>
    ),
  },
  {
    heading: "Fonts and embedded content",
    body: (
      <p>
        Our fonts are served from our own website, so loading a page does not send your information to a font provider. The website does not
        embed third-party videos, maps or social media feeds.
      </p>
    ),
  },
  {
    heading: "Websites we link to",
    body: (
      <p>
        Some pages link to our products and other websites. Those websites may use their own cookies, which are covered by their own
        policies.
      </p>
    ),
  },
  {
    heading: "Managing cookies",
    body: (
      <p>
        You can view, block or delete cookies at any time in your browser settings. Blocking cookies will not affect how this website works.
      </p>
    ),
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        If we add analytics or other tools that use cookies, we will update this policy first and ask for your consent where required. For
        questions, contact <a href={`mailto:${site.email}`}>{site.email}</a> or read our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="COOKIE POLICY"
      title="No tracking. No cookie banner."
      intro="This policy explains how this website uses cookies and similar technologies."
      updated="2026-12-06"
      sections={sections}
    />
  );
}
