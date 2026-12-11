import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/shared/LegalPage";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Frameworks x+ (FWXplus) collects, uses and protects information through this website.",
  path: "/privacy",
});

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        This website is operated by Frameworks x+ (“FWXplus”, “we”, “us”), an innovation company based in the United Arab Emirates. For any
        question about this policy or your information, contact us at {mail}.
      </p>
    ),
  },
  {
    heading: "Information you give us",
    body: (
      <>
        <p>We only collect personal information when you choose to send it to us through the contact form or by email. The form asks for:</p>
        <ul>
          <li>Required: your full name, email address, inquiry type and message.</li>
          <li>Optional: your organization, website, estimated budget and expected timeline.</li>
        </ul>
        <p>Please do not include sensitive personal information, such as health or financial account details, in your message.</p>
      </>
    ),
  },
  {
    heading: "Information collected automatically",
    body: (
      <>
        <p>
          We do not use analytics, advertising or tracking tools on this website. Like any website, our hosting provider processes technical
          information needed to deliver pages securely, such as your IP address, browser type and the pages requested. This appears in
          short-lived server logs.
        </p>
        <p>
          When you submit the contact form, your IP address is held briefly in memory to limit repeated submissions and protect the form from
          abuse. It is not stored with your inquiry.
        </p>
      </>
    ),
  },
  {
    heading: "How we use your information",
    body: (
      <ul>
        <li>To read and respond to your inquiry.</li>
        <li>To continue the conversation you started, if you choose to work with us.</li>
        <li>To keep the website and contact form secure and working properly.</li>
      </ul>
    ),
  },
  {
    heading: "Service providers we use",
    body: (
      <>
        <p>We do not sell or rent your information. We use a small number of providers to run this website:</p>
        <ul>
          <li>Vercel, which hosts the website.</li>
          <li>Resend, which delivers contact form submissions to our inbox by email.</li>
          <li>Google (Gmail), which hosts the inbox where we receive and answer your inquiry.</li>
        </ul>
        <p>These providers process information on our behalf to provide their services, under their own privacy and security terms.</p>
      </>
    ),
  },
  {
    heading: "International transfers",
    body: (
      <p>
        Our service providers may store or process information in countries outside the United Arab Emirates, including the United States.
        By using the contact form, you understand that your information may be transferred to these countries so we can respond to you.
      </p>
    ),
  },
  {
    heading: "How long we keep information",
    body: (
      <p>
        We keep inquiry emails for as long as needed to respond and to maintain reasonable records of our conversations. If you ask us to
        delete your inquiry and there is no ongoing reason to keep it, we will delete it.
      </p>
    ),
  },
  {
    heading: "How we protect information",
    body: (
      <p>
        The website is served over encrypted HTTPS connections, and contact form submissions are checked and sent through a secure server
        connection. No method of transmission or storage is completely secure, but we take reasonable steps to protect the information you
        share with us.
      </p>
    ),
  },
  {
    heading: "Your choices and rights",
    body: (
      <p>
        You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it. To make a request, email
        {" "}{mail}. We may need to confirm your identity before acting on a request.
      </p>
    ),
  },
  {
    heading: "Cookies",
    body: (
      <p>
        This website does not use cookies for tracking or advertising. See our <Link href="/cookies">Cookie Policy</Link> for details.
      </p>
    ),
  },
  {
    heading: "Children",
    body: <p>This website is intended for businesses and adults. It is not directed at children, and we do not knowingly collect information from children.</p>,
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        If we change how we handle information, for example by adding analytics, we will update this page and the date at the top. We
        encourage you to review it from time to time.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="PRIVACY POLICY"
      title="How we handle your information."
      intro="This policy explains what information FWXplus collects through this website, why we collect it and the choices you have."
      updated="2026-12-06"
      sections={sections}
    />
  );
}
