import type { Education, Role } from "./types";

export const experience: Role[] = [
  {
    company: "CopperMobile India Pvt. Ltd.",
    title: "UI/UX Designer",
    location: "Gurugram, IN",
    start: "2021-06",
    end: "2023-02",
    highlights: [
      "Created wireframes, storyboards and site maps to define the structure of websites and apps.",
      "Turned customer feedback into design recommendations for the product manager.",
      "Ran usability tests to find design issues in existing products.",
      "Converted abstract ideas and requirements into user personas and storyboards.",
    ],
  },
  {
    company: "Techjockey Pvt. Ltd.",
    title: "UI Developer and Designer",
    location: "New Delhi, IN",
    start: "2021-02",
    end: "2021-06",
    highlights: [
      "Translated product requirements and business objectives into polished interfaces with PMs and UX designers.",
      "Integrated UI features to code standards and technical design guidelines.",
      "Shipped features with the team that met business and user needs.",
    ],
  },
  {
    company: "Xcrino Business Solutions",
    title: "UI Developer and Designer",
    location: "New Delhi, IN",
    start: "2018-10",
    end: "2020-11",
    highlights: [
      "Built highly functional web applications with JavaScript, HTML and CSS.",
      "Expanded project platforms with rich JavaScript user interfaces.",
      "Defined visual and functional requirements with UX and product teams.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "MDU",
    qualification: "B.Tech, Computer Science",
    location: "Haryana, IN",
    start: "2016-06",
    end: "2020-08",
  },
  {
    school: "C U Shah Higher Secondary School",
    qualification: "Higher Secondary, Science",
    location: "Ahmedabad, Gujarat, IN",
    start: "2014-06",
    end: "2016-08",
  },
];

export const skills = {
  design: [
    "Product research",
    "Interaction design",
    "Usability testing",
    "Design thinking",
    "Visual design",
    "Wireframing and prototyping",
    "Style guides",
  ],
  tools: ["Figma", "Adobe Illustrator", "Adobe Lightroom"],
  build: ["React", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
};
