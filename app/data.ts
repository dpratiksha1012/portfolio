export const profile = {
  name: "Your Name",
  role: "Software Engineer",
  tagline: "I build clean, reliable software and enjoy turning ideas into working products.",
  location: "City, Country",
  email: "you@example.com",
  resumeUrl: "#",
  socials: [
    { label: "GitHub", href: "https://github.com/yourusername" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
    { label: "Twitter", href: "https://twitter.com/yourusername" },
  ],
};

export const about = {
  summary:
    "Placeholder bio — replace with 3-4 sentences about your background, what you work on, and what you care about. Mention your years of experience, your specialty, and what kind of problems you like solving.",
};

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["TypeScript", "Python", "Java"] },
  { category: "Frameworks", items: ["React", "Next.js", "Node.js"] },
  { category: "Cloud & Tools", items: ["AWS", "Docker", "Git"] },
  { category: "Other", items: ["SQL", "REST APIs", "CI/CD"] },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "Placeholder — one or two sentences describing what this project does, the problem it solves, and your role in building it.",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: "#",
    repo: "#",
  },
  {
    title: "Project Two",
    description:
      "Placeholder — one or two sentences describing what this project does, the problem it solves, and your role in building it.",
    tags: ["Python", "AWS", "Docker"],
    href: "#",
    repo: "#",
  },
  {
    title: "Project Three",
    description:
      "Placeholder — one or two sentences describing what this project does, the problem it solves, and your role in building it.",
    tags: ["TypeScript", "Next.js"],
    href: "#",
    repo: "#",
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Company Name",
    role: "Job Title",
    period: "2023 — Present",
    points: [
      "Placeholder bullet describing a responsibility or achievement.",
      "Placeholder bullet describing a responsibility or achievement.",
    ],
  },
  {
    company: "Previous Company",
    role: "Job Title",
    period: "2021 — 2023",
    points: [
      "Placeholder bullet describing a responsibility or achievement.",
      "Placeholder bullet describing a responsibility or achievement.",
    ],
  },
];
