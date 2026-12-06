export const profile = {
  name: "Your Name",
  initials: "YN",
  role: "Software Engineer",
  tagline: "I build clean, reliable software and enjoy turning ideas into working products.",
  location: "City, Country",
  email: "you@example.com",
  resumeUrl: "#",
  available: true,
  socials: [
    { label: "GitHub", href: "https://github.com/yourusername", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourusername", icon: "linkedin" },
    { label: "Twitter", href: "https://twitter.com/yourusername", icon: "twitter" },
  ],
};

export const about = {
  summary:
    "Placeholder bio — replace with 3-4 sentences about your background, what you work on, and what you care about. Mention your years of experience, your specialty, and what kind of problems you like solving.",
  highlights: [
    { label: "Years of experience", value: "3+" },
    { label: "Projects shipped", value: "10+" },
    { label: "Technologies", value: "15+" },
  ],
};

export const skills: { category: string; items: string[]; color: string }[] = [
  { category: "Languages", items: ["TypeScript", "Python", "Java"], color: "violet" },
  { category: "Frameworks", items: ["React", "Next.js", "Node.js"], color: "blue" },
  { category: "Cloud & Tools", items: ["AWS", "Docker", "Git"], color: "emerald" },
  { category: "Other", items: ["SQL", "REST APIs", "CI/CD"], color: "amber" },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "Placeholder — one or two sentences describing what this project does, the problem it solves, and your role in building it.",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: "#",
    repo: "#",
    gradient: "from-violet-500 to-blue-500",
  },
  {
    title: "Project Two",
    description:
      "Placeholder — one or two sentences describing what this project does, the problem it solves, and your role in building it.",
    tags: ["Python", "AWS", "Docker"],
    href: "#",
    repo: "#",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Project Three",
    description:
      "Placeholder — one or two sentences describing what this project does, the problem it solves, and your role in building it.",
    tags: ["TypeScript", "Next.js"],
    href: "#",
    repo: "#",
    gradient: "from-amber-500 to-rose-500",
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
