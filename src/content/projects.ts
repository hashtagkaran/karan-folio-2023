import type { Project } from "./types";

// Ported from the old PortfolioDetail.js. Several entries only had lorem ipsum
// there; their `description` is null until Karan writes the real story.
export const projects: Project[] = [
  {
    slug: "marriage-app",
    name: "Marriage App",
    category: "Mobile app",
    summary: "Tools for couples to stay connected and grow together.",
    description:
      "A marriage app designed to strengthen your bond. From personalised relationship advice to intuitive event planning, it helps couples stay connected, share memorable moments, set shared goals and work through challenges together.",
    thumb: "/img/app1-thumb.png",
    hero: "/img/app1-hero.png",
    gallery: ["/img/app1-image1.png", "/img/app1-image2.png"],
  },
  {
    slug: "dating-app",
    name: "Dating App",
    category: "Mobile app",
    summary: "Meaningful matches through smart matching and easy conversation.",
    description:
      "A dating app where connections come easily. Discover nearby singles, have meaningful conversations and build genuine relationships, with advanced matching and user-friendly features that make finding a match simpler.",
    thumb: "/img/app2-thumb.png",
    hero: "/img/app2-hero.png",
    gallery: ["/img/app2-image1.png", "/img/app2-image2.png"],
  },
  {
    slug: "ai-website",
    name: "AI Website",
    category: "Web",
    summary: "Marketing website for an AI product.",
    description: null,
    thumb: "/img/web1-thumb.png",
    hero: "/img/web1-hero.png",
    gallery: ["/img/ai-site.png"],
  },
  {
    slug: "hiring-portal",
    name: "Hiring Portal",
    category: "Web",
    summary: "A hiring platform for recruiters and candidates.",
    description: null,
    thumb: "/img/web2-thumb.png",
    hero: "/img/web2-hero.png",
    gallery: ["/img/hiring-portal.png"],
  },
  {
    slug: "mindfull-app",
    name: "Mindfull App",
    category: "Mobile app",
    summary: "A mindfulness app.",
    description: null,
    thumb: "/img/web3-thumb.png",
    hero: "/img/web3-hero.png",
    gallery: ["/img/mindfull-app.png"],
  },
  {
    slug: "food-recommendation-app",
    name: "Food Recommendation App",
    category: "Mobile app",
    summary: "Meal plans tailored to your biometrics and India's diverse diets.",
    description:
      "A food recommendation app that uses biometric data to tailor breakfast, lunch and dinner plans to your health goals. Whether you want to lose weight, build muscle or keep a balanced diet, it serves personalised, delicious recommendations that respect India's diverse dietary preferences.",
    gallery: [],
  },
  {
    slug: "messaging-app",
    name: "Messaging App",
    category: "Mobile app",
    status: "coming-soon",
    summary: "Coming soon.",
    description: null,
    gallery: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
