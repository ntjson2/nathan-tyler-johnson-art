/**
 * Single place for identity, copy, and outbound links.
 * Replace the placeholder URLs (OpenSea, Instagram) before launch.
 */
const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const site = {
  url: rawUrl.replace(/\/+$/, ""),
  name: "Nathan Tyler Johnson",
  shortName: "N. T. Johnson",
  role: "Artist",
  tagline: "Multi-process work in graphite, clay, mahogany, and light.",
  description:
    "Nathan Tyler Johnson is a Montana artist working in graphite drawing, reduction-fired ceramics, hand-built mahogany shelving laminated with colored glass, on-chain editions, and single-channel video.",
  email: "ntjson@gmail.com",
  location: "Missoula, Montana",
  /** Update to the real profile once the new work is minted. */
  opensea: "https://opensea.io/",
  instagram: "",
  linkedin: "https://www.linkedin.com/in/ntjson",
  nav: [
    { href: "/work", label: "Work" },
    { href: "/collections", label: "Collections" },
    { href: "/on-chain", label: "On-Chain" },
    { href: "/commissions", label: "Commissions" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type Site = typeof site;
