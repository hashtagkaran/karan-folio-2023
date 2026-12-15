import type { Venture } from "./types";

// Things Karan founded, runs or made himself: the "founder and creator" spine of the site.
export const ventures: Venture[] = [
  {
    slug: "2mp-club",
    name: "2MP Club",
    role: "Founder",
    status: "building",
    summary: "The company I'm building now. In progress, more soon.",
    href: "https://linkedin.com/company/2mp-club",
  },
  {
    slug: "javascriptcode",
    name: "JavaScriptCode",
    role: "Creator",
    status: "live",
    summary: "A programming content page on Instagram, sharing practical JavaScript for developers.",
    href: "https://instagram.com/javascriptcode",
  },
  {
    slug: "figma-plugin",
    name: "Figma artboard organiser",
    role: "Maker",
    status: "live",
    summary: "A small Figma plugin that helps designers categorise artboards and work. A second plugin is in development.",
    metric: "5K+ users",
  },
  {
    slug: "figma-community",
    name: "Figma Community assets",
    role: "Creator",
    status: "live",
    summary: "Free design assets published under hashtagkaran to make designers' lives easier.",
    metric: "10K+ users",
    href: "https://figma.com/@hashtagkaran",
  },
  {
    slug: "dodie",
    name: "Dodie.in",
    role: "Co-ran, team of 15",
    status: "archived",
    summary:
      "A tech blog and social channels helping students land their dream jobs. Grew its India rank from 500,000 to 30,000. The blog is no longer active, but posts are still live.",
    metric: "10K+ students / month",
  },
  {
    slug: "icon-pack",
    name: "Icon pack",
    role: "Creator",
    status: "in-progress",
    summary: "An icon set coming to Flaticon and the Figma Community.",
  },
];
