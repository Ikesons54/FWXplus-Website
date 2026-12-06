import type { Venture } from "@/types/venture";

// Every claim here must be verified by the founder before publishing.
// Leave a field out rather than guess: empty sections are not rendered.
export const ventures: Venture[] = [
  {
    slug: "kampora",
    name: "Kampora",
    description: "A social platform for university students in Ghana, built to make campus life more connected.",
    category: "Education / Community",
    status: "In Development",
    ownership: "Owned by FWXplus",
    published: true,
    order: 1,
    detail: {
      overview:
        "Kampora is a social platform for university students in Ghana, designed around how students actually connect, share and organize on campus.",
      audience: "University students in Ghana, starting with a proposed pilot at KNUST.",
      statusNote:
        "Kampora is in planning and early development. The product foundation, pilot requirements and safety and privacy approach have been documented ahead of the build.",
    },
  },
  {
    slug: "nursedose-gh",
    name: "NurseDose GH",
    description: "A mobile-first, offline-first learning platform helping Ghanaian nursing and midwifery students master drug calculations.",
    category: "Education / Healthcare learning",
    status: "Beta",
    ownership: "Owned by FWXplus",
    url: "https://ikesons54.github.io/nursedose-gh/",
    published: true,
    order: 2,
    detail: {
      overview:
        "NurseDose GH is a mobile-first nursing education platform built around one philosophy: Calculate. Understand. Practice. Improve. It works offline, so students can keep learning without a reliable connection.",
      problem:
        "Drug calculations are a common difficulty for nursing students: working out infusion times, converting milligrams to millilitres and calculating weight-based doses. Mistakes in these areas matter in practice.",
      audience: "Nursing and midwifery students in Ghana.",
      available: [
        "Dose calculator for tablets, liquids and injections",
        "Step-by-step explanations of each calculation",
        "Practice questions",
        "Offline use and install to home screen",
      ],
      planned: [
        "Larger question bank and personalised practice",
        "Exam preparation with timed mock exams",
        "Wider nursing education content and tools for tutors and schools",
      ],
      statusNote:
        "NurseDose GH is in public beta. It is being reviewed with a nursing tutor and a pharmacist, and their feedback is shaping the next releases.",
    },
  },
  {
    slug: "cop-gcc-connect",
    name: "COP GCC Connect",
    description: "Church management software, built around The Church of Pentecost GCC to show what FWXplus can build for churches.",
    category: "Church management",
    status: "Beta",
    ownership: "Owned by FWXplus",
    url: "https://cop-gcc-connect.cc.cd",
    published: true,
    order: 3,
    detail: {
      overview:
        "COP GCC Connect is a church management system modelled on the structure of The Church of Pentecost in the GCC. It demonstrates how FWXplus approaches church administration: members, attendance, care and finance in one structured, privacy-aware system.",
      problem:
        "Churches often manage members, attendance, follow-up and collections across paper records, spreadsheets and messaging groups. That makes information hard to find, easy to lose and difficult to protect.",
      audience: "Churches and church leadership teams looking for structured, secure administration.",
      available: [
        "Member, household and children's records",
        "Attendance with QR and manual check-in, including offline",
        "Visitor follow-up and pastoral care",
        "Collection recording with recorder and verifier controls",
        "Role-based access for each leadership role",
        "Reports for church leadership",
      ],
      statusNote:
        "COP GCC Connect is in beta. FWXplus builds church management software for other churches using the same approach.",
    },
  },
  {
    slug: "fwxshortcuts",
    name: "FWXshortcuts",
    description: "Practical iOS Shortcuts that turn everyday iPhone tasks into a single tap.",
    category: "Productivity",
    status: "Live",
    ownership: "Owned by FWXplus",
    url: "https://fwxshortcuts.xyz.ci",
    published: true,
    order: 4,
    detail: {
      overview:
        "FWXshortcuts is a growing collection of iOS Shortcuts designed by FWXplus. Each shortcut automates a small, repetitive task so it takes one tap instead of several steps.",
      audience: "iPhone users who want to save time on everyday tasks.",
      available: [
        "Quick Expense Logger",
        "QR Generator",
        "Photos to PDF",
        "Currency Converter",
        "Save Live Photos as Video",
        "Text from Image",
      ],
      statusNote: "FWXshortcuts is live. New shortcuts are added to the collection over time.",
    },
  },
  {
    slug: "halakha",
    name: "Halakha",
    description: "A Scripture exploration and biblical study app connecting the text with its Hebrew roots and historical context.",
    category: "Scripture study",
    status: "Live",
    ownership: "Owned by FWXplus",
    url: "https://ikesons54.github.io/Halakha/",
    published: true,
    order: 5,
    detail: {
      overview:
        "Halakha is a modern, responsive Scripture exploration and biblical study application. It connects the Tanakh (Torah, Prophets, Writings) and the Apostolic writings with their Hebrew linguistic roots and historical context.",
      audience: "Anyone studying Scripture who wants to understand the text in its original language and setting.",
      statusNote: "Halakha is live and available on the web.",
    },
  },
];

export const publishedVentures = ventures
  .filter((v) => v.published)
  .sort((a, b) => a.order - b.order);

export function getVenture(slug: string) {
  return publishedVentures.find((v) => v.slug === slug);
}
