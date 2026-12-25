export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "background"
  | "projects"
  | "contact";

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
  readonly href: `#${SectionId}`;
}

export interface SkillGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export interface EducationItem {
  readonly institution: string;
  readonly fieldOfStudy: string;
  readonly focus: string;
  readonly description: string;
}

export interface ProjectPreviewImage {
  readonly src: string;
  readonly alt?: string;
}

export type ProjectImageInput = string | ProjectPreviewImage;

export interface ProjectEmbed {
  readonly src: string;
  readonly title: string;
  readonly label?: string;
}

export interface ProjectItem {
  readonly id?: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly tools: readonly string[];
  readonly url: string;
  readonly previewImage?: ProjectImageInput;
  readonly embed?: ProjectEmbed;
  readonly ctaLabel?: string;
}

export interface ContactChannel {
  readonly id: "email" | "linkedin" | "github";
  readonly label: string;
  readonly displayValue: string;
  readonly href: string;
  readonly external: boolean;
}

export const PORTFOLIO_DATA = {
  meta: {
    title: "Aiska Ramadya — Portfolio",
    description:
      "Personal portfolio of Aiska Ramadya. Exploring technology and creating digital possibilities across software development and data analytics.",
  },
  navItems: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "background", label: "Background", href: "#background" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] as readonly NavItem[],
  hero: {
    name: "Aiska Ramadya",
    eyebrow: "Tech & Digital Creative",
    headlineLead: "Exploring technology.",
    headlineAccent: "Creating digital possibilities.",
    intro:
      "Building thoughtful digital experiences across software development and data analytics. Drawn to clean structure, clear visual storytelling, and purposeful execution.",
    primaryCta: {
      label: "Explore My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Contact Me",
      href: "#contact",
    },
    focusAreas: ["Software & Mobile", "Data & Analytics"] as const,
  },
  about: {
    index: "01",
    title: "About Me",
    photo: {
      src: "/images/aiska-profile.jpg" as string | null,
      alt: "Portrait of Aiska Ramadya",
      width: 224,
      height: 224,
    },
    lead: "I’m Aiska, someone who enjoys exploring technology and turning ideas into something useful.",
    paragraphs: [
      "I’m curious about how technology works and how it can be used to solve problems in everyday life. I enjoy learning new things, exploring different tools, and understanding how ideas can be developed into practical solutions.",
      "My interests include software development and data analytics. I enjoy working with Python and SQL, exploring mobile app development, and creating data visualizations using tools like Tableau and Power BI. I’m always looking for opportunities to learn, improve, and try something new.",
    ] as const,
  },
  skills: {
    index: "02",
    title: "Skills",
    groups: [
      {
        category: "Programming & Development",
        items: ["Python", "SQL", "Flutter", "Android Studio"],
      },
      {
        category: "Data & Analytics",
        items: ["Tableau", "Microsoft Power BI"],
      },
    ] as readonly SkillGroup[],
  },
  background: {
    index: "03",
    title: "Background",
    subsectionTitle: "Education",
    education: [
      {
        institution: "Universitas Nasional",
        fieldOfStudy: "Information Systems",
        focus: "Technology, Software Development & Data Analytics",
        description:
          "Coursework centered on programming fundamentals, relational databases, mobile application development, and analytical data visualization.",
      },
    ] as readonly EducationItem[],
  },
  projects: {
    index: "04",
    title: "Projects",
    /**
     * Add new projects by appending an object to this array:
     * {
     *   title: "Project Title",
     *   description: "Short factual description of the project.",
     *   category: "Software Development",
     *   tools: ["Python", "SQL"],
     *   url: "https://example.com/project",
     *   previewImage: "/images/projects/project-preview.png", // optional
     *   ctaLabel: "View Project", // optional (defaults to "View Project")
     * }
     */
    items: [
      {
        id: "superstore-executive-dashboard",
        title: "Superstore Executive Dashboard",
        category: "Data & Analytics",
        tools: ["Tableau"],
        description:
          "An interactive executive dashboard built in Tableau to explore retail profitability patterns across regions, product segments, and time periods through a clear analytical hierarchy.",
        url: "https://public.tableau.com/views/Superstore_Executive_Dashboard_Aiska_Ramadya/ExecutiveProfitabilityDashboard",
        embed: {
          src: "https://public.tableau.com/views/Superstore_Executive_Dashboard_Aiska_Ramadya/ExecutiveProfitabilityDashboard?:showVizHome=no&:embed=true",
          title:
            "Superstore Executive Dashboard — Interactive Tableau Public Visualization",
          label: "Interactive Tableau Dashboard",
        },
        ctaLabel: "Open in Tableau Public",
      },
    ] as readonly ProjectItem[],
  },
  contact: {
    index: "05",
    title: "Contact",
    heading: "Let’s connect.",
    summary:
      "Open to thoughtful conversations around technology, software development, and data projects.",
    channels: [
      {
        id: "email",
        label: "Email",
        displayValue: "aiskaramadya01@gmail.com",
        href: "mailto:aiskaramadya01@gmail.com",
        external: false,
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        displayValue: "linkedin.com/in/aiska-ramadya-445800381",
        href: "https://www.linkedin.com/in/aiska-ramadya-445800381/",
        external: true,
      },
      {
        id: "github",
        label: "GitHub",
        displayValue: "github.com/aiska15",
        href: "https://github.com/aiska15",
        external: true,
      },
    ] as readonly ContactChannel[],
  },
  footer: {
    name: "Aiska Ramadya",
    year: "2026",
  },
} as const;
