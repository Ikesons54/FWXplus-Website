import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/shared/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms that apply when you use the Frameworks x+ (FWXplus) website.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    heading: "Acceptance of these terms",
    body: (
      <p>
        By using this website, you agree to these terms. If you do not agree, please do not use the website. These terms apply to the website
        only. Any work we do for you will be covered by a separate written agreement.
      </p>
    ),
  },
  {
    heading: "Purpose of the website",
    body: (
      <p>
        This website provides information about Frameworks x+ (“FWXplus”), our capabilities, our approach and the products and initiatives
        we are developing. Nothing on the website is an offer to provide services on particular terms.
      </p>
    ),
  },
  {
    heading: "Intellectual property",
    body: (
      <p>
        The FWXplus name, the FWX+ logo, and the text, graphics and design of this website belong to FWXplus unless stated otherwise. You may
        view and share pages for personal or internal business use. You may not copy, modify or republish website content, or use our name or
        logo, without our written permission.
      </p>
    ),
  },
  {
    heading: "Acceptable use",
    body: (
      <>
        <p>When using this website, you agree not to:</p>
        <ul>
          <li>Use it for anything unlawful, fraudulent or harmful.</li>
          <li>Try to gain unauthorized access to the website, its servers or connected systems.</li>
          <li>Send spam, malicious code or automated submissions through the contact form.</li>
          <li>Interfere with the website’s normal operation or security.</li>
        </ul>
      </>
    ),
  },
  {
    heading: "Product and venture information",
    body: (
      <p>
        Our venture pages describe products at different stages, including products in development and in beta. Features, availability and
        status may change as products develop. Products that link to their own websites may have their own terms.
      </p>
    ),
  },
  {
    heading: "Third-party links",
    body: (
      <p>
        The website may link to websites we do not control. We are not responsible for their content, availability or privacy practices.
      </p>
    ),
  },
  {
    heading: "Availability",
    body: (
      <p>
        We aim to keep the website available and accurate, but we do not guarantee that it will always be available, uninterrupted or free
        of errors. We may update, change or remove content at any time.
      </p>
    ),
  },
  {
    heading: "Disclaimer",
    body: (
      <p>
        Website content is provided for general information only and is not professional advice. It is provided “as is”, without warranties
        of any kind, to the extent permitted by law.
      </p>
    ),
  },
  {
    heading: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, FWXplus is not liable for any loss or damage arising from your use of, or inability to use, this
        website or any content on it.
      </p>
    ),
  },
  {
    heading: "Privacy",
    body: (
      <p>
        Our <Link href="/privacy">Privacy Policy</Link> explains how we handle information you share with us through this website.
      </p>
    ),
  },
  {
    heading: "Governing law",
    body: <p>These terms are governed by the laws of the United Arab Emirates.</p>,
  },
  {
    heading: "Changes and contact",
    body: (
      <p>
        We may update these terms from time to time. The date at the top of this page shows when they last changed. If you have a question
        about these terms, contact us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="TERMS OF SERVICE"
      title="Terms for using this website."
      intro="These terms explain the rules for using the FWXplus website."
      updated="2026-12-06"
      sections={sections}
    />
  );
}
