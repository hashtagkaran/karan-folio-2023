// Single source of truth for who Karan is. Facts come from the 2023 site and the
// May 2024 resume; only the framing is new (founder and creator first).

export const profile = {
  name: "Karan Singh",
  fullName: "Karan Pratap Singh",
  handle: "hashtagkaran",
  domain: "hashtagkaran.com",
  location: "New Delhi, India",
  email: "hi@hashtagkaran.com",
  resume: "/karan-singh-resume.pdf",

  // Short, punchy positioning lines
  roles: ["Founder", "Creator", "Product Designer"],
  // Words for the running strips
  marquee: ["Founder", "Creator", "Product designer", "Builder"],
  // The second, crossing strip: things he makes
  tape: ["2MP Club", "JavaScriptCode", "Figma plugins", "Design systems", "Photography"],
  headline: "I build products, communities and tools for people who make things.",
  subheadline:
    "Founder of 2MP Club and creator of JavaScriptCode. 5+ years designing and shipping web and mobile products, from first sketch to launch.",

  // Longer bio, used on the About page and home intro
  bio: [
    "I'm a designer who builds. I started out writing JavaScript, HTML and CSS for production web apps, moved into UI/UX, and spent the last 5+ years turning rough ideas into products people actually use.",
    "Along the way I kept making things on the side: a tech blog that reached 10K+ students a month, a programming page on Instagram, a Figma plugin with 5K+ users, and Figma Community assets used by more than 10K designers.",
    "Today I'm building 2MP Club, and I bring the same approach to every project: research the problem, design with intent, and ship.",
  ],

  // Short version of the bio for the home page
  intro:
    "I'm a designer who builds. I started out writing JavaScript for production web apps, moved into UI/UX, and have spent 5+ years turning rough ideas into products people use. Outside client work I make things for other makers, and when I'm away from the screen I'm usually behind a camera.",
  facts: [
    { label: "Based in", value: "New Delhi, India" },
    { label: "Studied", value: "B.Tech, Computer Science, MDU" },
    { label: "Doing", value: "Product design, 5+ years" },
    { label: "Building", value: "2MP Club" },
  ],

  approach: [
    { title: "Research", body: "Product research, user interviews and usability testing before pixels." },
    { title: "Design", body: "Interaction design, visual design, style guides and prototypes in Figma." },
    { title: "Build", body: "Hands-on front end with React, Tailwind, HTML, CSS and JavaScript." },
    { title: "Ship", body: "Lead cross-functional teams from initial research through to launch." },
  ],


  seo: {
    title: "Karan Singh: Founder, creator and product designer",
    description:
      "Founder of 2MP Club and creator of JavaScriptCode. 5+ years designing intuitive web and mobile products, from concept to launch.",
  },
} as const;
