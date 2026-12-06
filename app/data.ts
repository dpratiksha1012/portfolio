// TODO: replace LinkedIn URL once confirmed, and add resumeUrl once a resume PDF is ready.
export const profile = {
  name: "Pratiksha Dhole",
  firstName: "Pratiksha",
  lastName: "Dhole",
  initials: "PD",
  role: "AI Engineer | GenAI | Agentic AI | RAG",
  tagline: "I build scalable, reusable AI solutions that solve real-world problems and help businesses innovate.",
  location: "Pune, Maharashtra, India",
  email: "dpratiksha1012@gmail.com",
  resumeUrl: "#",
  yearsExperience: "3",
  socials: {
    github: "https://github.com/dpratiksha1012",
    linkedin: "#", // TODO: add real LinkedIn profile URL
    email: "mailto:dpratiksha1012@gmail.com",
  },
};

export const mission =
  "To build useful, reliable, and responsible AI solutions that create real value.";

export const about = {
  summary:
    "I'm an AI Engineer interested in building practical AI-powered applications. My work and learning have covered LLM integrations, retrieval-augmented generation, backend APIs, cloud AI services, and conversational experiences. I enjoy understanding a problem end to end — from data flow and retrieval to model integration, validation, and application delivery.",
  skillChips: ["Generative AI", "RAG & Retrieval", "FastAPI", "Vector DB"],
};

export type ProjectStatus = "Active Development" | "In Progress" | "Selected Work";

export type Project = {
  title: string;
  summary: string;
  status: ProjectStatus;
  tags: string[];
  icon: "pulse" | "chat" | "bot";
  gradient: string;
};

// Content kept consistent with the approved blueprint — statuses reflect what
// was confirmed as discussed/in-progress, not claims of finished, measured outcomes.
export const projects: Project[] = [
  {
    title: "AI Healthcare Document Assistant",
    summary:
      "A FastAPI backend workflow for health-document ingestion and review — extraction, clinical item proposal, embeddings-based validation, and a human review/confirmation step before data lands in a knowledge base.",
    status: "Active Development",
    tags: ["Python", "FastAPI", "AWS Bedrock", "Textract"],
    icon: "pulse",
    gradient: "from-violet-500 to-sky-500",
  },
  {
    title: "Enterprise RAG Chatbot (InsightHive)",
    summary:
      "Integration work connecting a conversational pipeline with a RAG pipeline — retrieval/embedding abstractions, local dev runbooks, and deterministic testing for repeatable retrieval behavior.",
    status: "In Progress",
    tags: ["RAG", "LangChain", "Vector DB", "Node.js"],
    icon: "chat",
    gradient: "from-sky-500 to-cyan-400",
  },
  {
    title: "AgentDEX Teams Assistant",
    summary:
      "A Microsoft Teams 1:1 bot and campaign workflow assistant — file upload workflows, campaign automation, and AI-assisted modes built on Azure Bot Framework.",
    status: "Selected Work",
    tags: ["Azure", "Teams", "Azure OpenAI", "FastAPI"],
    icon: "bot",
    gradient: "from-cyan-400 to-violet-500",
  },
];

export const learningRadarTopics = [
  { label: "GenAI", color: "#7C3AED" },
  { label: "RAG", color: "#168BFF" },
  { label: "Agentic AI", color: "#F97316" },
  { label: "LLMOps", color: "#EC4899" },
  { label: "Cloud AI", color: "#19C7E8" },
];

export type ComponentStatus = "Planned" | "Prototype" | "Tested" | "Reusable";

export const reusableComponents: { name: string; status: ComponentStatus; icon: "shield" | "layers" | "check" | "puzzle" }[] = [
  { name: "PII Protection & Redaction", status: "Prototype", icon: "shield" },
  { name: "RAG Pipeline", status: "Prototype", icon: "layers" },
  { name: "Guardrails & Auditing", status: "Planned", icon: "check" },
  { name: "Reusable Agents", status: "Planned", icon: "puzzle" },
];

// No articles are published yet — showing planned topics only, per the
// blueprint's rule against fabricated posts, dates, or read times.
export const blogTopicIdeas = [
  "RAG Explained: From Document Upload to Answer Generation",
  "Why Reusable AI Components Matter",
  "AI Guardrails and Auditing: A Practical Introduction",
];
