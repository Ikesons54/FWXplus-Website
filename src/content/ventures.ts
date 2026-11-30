import type { Venture } from "@/types/venture";

export const ventures: Venture[] = [
  {
    slug: "kampora",
    name: "Kampora",
    description: "University community and student ecosystem.",
    category: "Community",
    status: "In Development",
    ownership: "Owned by FWXplus",
    published: true,
    order: 1,
  },
  {
    slug: "nursedose-gh",
    name: "NurseDose GH",
    description: "Nursing education and student learning technology.",
    category: "Education",
    status: "Beta",
    ownership: "Owned by FWXplus",
    url: "https://ikesons54.github.io/nursedose-gh/",
    published: true,
    order: 2,
  },
  {
    slug: "cop-gcc-connect",
    name: "COP GCC Connect",
    description:
      "Church management software, built around The Church of Pentecost GCC to show what FWXplus can build for churches.",
    category: "Church management",
    status: "Beta",
    ownership: "Owned by FWXplus",
    url: "https://cop-gcc-connect.cc.cd",
    published: true,
    order: 3,
  },
  {
    slug: "fwxshortcuts",
    name: "FWXshortcuts",
    description: "iOS Shortcuts and shortcut packs.",
    category: "Productivity",
    status: "Live",
    ownership: "Owned by FWXplus",
    url: "https://fwxshortcuts.xyz.ci",
    published: true,
    order: 4,
  },
  {
    slug: "halakha",
    name: "Halakha",
    description:
      "A modern, responsive Scripture exploration and biblical study application connecting Tanakh (Torah, Prophets, Writings) and Apostolic writings with their Hebrew linguistic roots and historical context.",
    category: "Scripture study",
    status: "Live",
    ownership: "Owned by FWXplus",
    url: "https://ikesons54.github.io/Halakha/",
    published: true,
    order: 5,
  },
];

export const publishedVentures = ventures
  .filter((v) => v.published)
  .sort((a, b) => a.order - b.order);
