export interface SocialLink {
  name: string;
  url: string;
}

export interface NavLink {
  label: string;
  targetId: string;
  external?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  repoUrl: string;
  description: string;
  tag: "Idea → Shipped";
  technologies: string[];
  cols: string;
  gradientStyle: string;
  liveUrl?: string;
}

export interface ThoughtEntry {
  id: number;
  title: string;
  category: string;
  summary: string;
  gradient: string;
}

export interface ConceptItem {
  id: number;
  title: string;
  badge: "Concept";
  statusTag: "Idea only";
  caption: string;
  category: string;
  details: string;
  gradient: string;
  rotation: string;
}

export interface StatItem {
  value: string;
  label: string;
  subtext: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    siteUrl: string;
  };
  navigation: {
    logoInitials: string;
    logoAlt: string;
    links: NavLink[];
    sayHiLabel: string;
    sayHiTarget: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    rolePrefix: string;
    roles: string[];
    roleSuffix: string;
    description: string;
    ctaPrimary: {
      label: string;
      targetId: string;
    };
    ctaSecondary: {
      label: string;
      targetId: string;
    };
    scrollLabel: string;
  };
  selectedWorks: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subtext: string;
    viewAllLabel: string;
    viewAllUrl: string;
    hoverLabelPrefix: string;
    projects: ProjectItem[];
  };
  howIThink: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subtext: string;
    viewAllLabel: string;
    viewAllUrl: string;
    entries: ThoughtEntry[];
  };
  ideasLab: {
    eyebrow: string;
    headingPrefix: string;
    headingItalic: string;
    subtext: string;
    githubButtonLabel: string;
    githubUrl: string;
    concepts: ConceptItem[];
  };
  stats: {
    items: StatItem[];
  };
  contact: {
    marqueeText: string;
    eyebrow: string;
    heading: string;
    subtext: string;
    emailCtaLabel: string;
    emailUrl: string;
    status: string;
    copyright: string;
    socials: SocialLink[];
  };
}

export const siteContent: SiteContent = {
  meta: {
    title: "Pratham Madaan — Ideator, Remixer, Builder",
    description:
      "I turn half-formed ideas — mine and other people's — into things that work. CS & AI student, game-lore writer, resourceful builder.",
    siteUrl: "https://madaanpratham80-cpu.github.io",
  },
  navigation: {
    logoInitials: "PM",
    logoAlt: "Pratham Madaan — Home",
    links: [
      { label: "Home", targetId: "home" },
      { label: "Work", targetId: "work" },
      { label: "How I think", targetId: "how-i-think" },
      { label: "Ideas Lab", targetId: "ideas-lab" },
    ],
    sayHiLabel: "Say hi",
    sayHiTarget: "contact",
  },
  hero: {
    eyebrow: "",
    name: "Pratham Madaan",
    rolePrefix: "A",
    roles: ["Ideator", "Remixer", "Builder", "Maker"],
    roleSuffix: "lives in Faridabad.",
    description:
      "I turn half-formed ideas — mine and other people's — into things that work. CS & AI student, game-lore writer, resourceful builder.",
    ctaPrimary: {
      label: "See Works",
      targetId: "work",
    },
    ctaSecondary: {
      label: "Reach out...",
      targetId: "contact",
    },
    scrollLabel: "SCROLL",
  },
  selectedWorks: {
    eyebrow: "Selected Work",
    headingPrefix: "Featured",
    headingItalic: "projects",
    subtext:
      "Things I've built while learning — from AI experiments and 3D web spaces to dashboards.",
    viewAllLabel: "View all work",
    viewAllUrl: "https://github.com/madaanpratham80-cpu?tab=repositories",
    hoverLabelPrefix: "View —",
    projects: [
      {
        id: "llama3-explorer",
        title: "Introduction-to-llama3.2",
        repoUrl: "https://github.com/madaanpratham80-cpu/Introduction-to-llama3.2",
        description:
          "A TypeScript project that shows what Llama 3.2 can do by building something with it.",
        tag: "Idea → Shipped",
        technologies: ["TypeScript", "Llama 3.2", "LLM", "AI Agents"],
        cols: "md:col-span-7",
        gradientStyle:
          "radial-gradient(ellipse at 20% 20%, rgba(100, 149, 237, 0.32), rgba(10, 10, 10, 0.95) 75%)",
      },
      {
        id: "solar-system",
        title: "Solar-system",
        repoUrl: "https://github.com/madaanpratham80-cpu/Solar-system",
        description:
          "An interactive space travel web experience with cinematic planet transitions, facts, and preloader.",
        tag: "Idea → Shipped",
        technologies: ["HTML", "CSS", "Creative Web"],
        cols: "md:col-span-5",
        gradientStyle:
          "radial-gradient(ellipse at 80% 20%, rgba(137, 170, 204, 0.3), rgba(14, 14, 14, 0.95) 75%)",
      },
      {
        id: "apple-macbook",
        title: "Apple-s-Macbook",
        repoUrl: "https://github.com/madaanpratham80-cpu/Apple-s-Macbook",
        description:
          "A Next.js product showcase featuring scroll-linked stage choreography and interactive technical specs.",
        tag: "Idea → Shipped",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        cols: "md:col-span-5",
        gradientStyle:
          "radial-gradient(ellipse at 80% 80%, rgba(120, 140, 160, 0.28), rgba(12, 12, 12, 0.95) 75%)",
      },
      {
        id: "gamers-armoury",
        title: "Gamer-s-Armoury",
        repoUrl: "https://github.com/madaanpratham80-cpu/Gamer-s-Armoury",
        description:
          "A dark-themed vanilla JS dashboard comparing gaming laptops head-to-head with price-to-performance verdicts.",
        tag: "Idea → Shipped",
        technologies: ["JavaScript", "HTML", "CSS", "Dashboard"],
        cols: "md:col-span-7",
        gradientStyle:
          "radial-gradient(ellipse at 80% 20%, rgba(78, 133, 191, 0.35), rgba(10, 10, 10, 0.95) 75%)",
      },
    ],
  },
  howIThink: {
    eyebrow: "Philosophy",
    headingPrefix: "How I",
    headingItalic: "think",
    subtext:
      "The creative habits and engineering mindset behind everything I build.",
    viewAllLabel: "View all",
    viewAllUrl: "https://github.com/madaanpratham80-cpu",
    entries: [
      {
        id: 1,
        title: "Why I remix ideas instead of copying them",
        category: "Creative Process",
        summary:
          "Great ideas don't appear in a vacuum. I deconstruct inspiring concepts, understand what makes them tick, and reassemble them into something original.",
        gradient: "linear-gradient(135deg, #4E85BF 0%, #1a2a3a 100%)",
      },
      {
        id: 2,
        title: "Jugaad as an engineering mindset",
        category: "Resourceful Engineering",
        summary:
          "Finding clever, pragmatic ways to make things work with whatever tools and constraints are available — fast iteration and zero pretense.",
        gradient: "linear-gradient(135deg, #89AACC 0%, #1e2430 100%)",
      },
      {
        id: 3,
        title: "Writing lore and story for an original game IP at Aether",
        category: "Narrative Design",
        summary:
          "Crafting worldbuilding bibles, faction philosophies, and character motivations for an original AAA-tier college studio game.",
        gradient: "linear-gradient(135deg, #7058BF 0%, #1c152e 100%)",
      },
      {
        id: 4,
        title: "Learning by shipping small projects",
        category: "Hands-on Learning",
        summary:
          "Theory only clicks after building. I test new libraries and AI models by immediately scoping and shipping focused prototypes.",
        gradient: "linear-gradient(135deg, #BF824E 0%, #2b1f14 100%)",
      },
    ],
  },
  ideasLab: {
    eyebrow: "Ideas Lab",
    headingPrefix: "Concepts &",
    headingItalic: "experiments",
    subtext:
      "Past builds, side projects and ideas that shaped how I think.",
    githubButtonLabel: "Explore GitHub",
    githubUrl: "https://github.com/madaanpratham80-cpu",
    concepts: [
      {
        id: 1,
        title: "FanLock",
        badge: "Concept",
        statusTag: "Idea only",
        caption:
          "Identity-aware event security with Aadhaar, biometric scanning and dynamic QR codes (team project)",
        category: "Identity & Security",
        details:
          "FanLock is an early architectural concept for tamper-proof live event ticketing. It explores pairing zero-knowledge identity verification with rotating dynamic QR codes to eliminate scalping.",
        gradient: "linear-gradient(145deg, #1b263b 0%, #0d1117 100%)",
        rotation: "-rotate-3",
      },
      {
        id: 2,
        title: "Eklavya",
        badge: "Concept",
        statusTag: "Idea only",
        caption:
          "Eklavya — an adaptive AI learning platform. Concept & product thinking.",
        category: "EdTech & Generative AI",
        details:
          "Concept & product thinking exploration for an adaptive AI companion that personalizes cadence and cognitive depth to individual learners.",
        gradient: "linear-gradient(145deg, #2a1f3d 0%, #0e0c14 100%)",
        rotation: "rotate-2",
      },
      {
        id: 3,
        title: "WhatsApp AI Chatbot",
        badge: "Concept",
        statusTag: "Idea only",
        caption: "Built in Python with Twilio",
        category: "Python & Messaging API",
        details:
          "A lightweight Python prototype exploring automated messaging workflows and webhook dispatch via Twilio's WhatsApp Business API.",
        gradient: "linear-gradient(145deg, #16382b 0%, #0c1813 100%)",
        rotation: "rotate-3",
      },
      {
        id: 4,
        title: "Aether Lore",
        badge: "Concept",
        statusTag: "Idea only",
        caption: "Worldbuilding for an original AAA-level IP",
        category: "Narrative Design",
        details:
          "Lore bible, faction origins, and narrative design outlining the universe and historical eras for Aether's student-led game project.",
        gradient: "linear-gradient(145deg, #3d2618 0%, #16100c 100%)",
        rotation: "-rotate-2",
      },
    ],
  },
  stats: {
    items: [
      {
        value: "13+",
        label: "Public Repositories",
        subtext: "Open-source tools, game experiments & web apps",
      },
      {
        value: "4",
        label: "Core Languages & Tools",
        subtext: "JavaScript, Python, C#, React",
      },
      {
        value: "2029",
        label: "B.Tech Graduation",
        subtext: "Computer Science & Artificial Intelligence",
      },
    ],
  },
  contact: {
    marqueeText: "BUILDING WORLDS • ",
    eyebrow: "Get in touch",
    heading: "Let's create something memorable.",
    subtext:
      "Whether it's building modern web apps, shaping immersive game lore, or exploring practical AI systems — I'd love to connect.",
    emailCtaLabel: "Say hello",
    emailUrl: "https://www.linkedin.com/in/pratham-madaan-409a41248/",
    status: "Open to internships",
    copyright: "Pratham Madaan. All rights reserved.",
    socials: [
      { name: "GitHub", url: "https://github.com/madaanpratham80-cpu" },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/pratham-madaan-409a41248/",
      },
    ],
  },
};
