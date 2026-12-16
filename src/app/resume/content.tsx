import {
  BadgeCheck,
  Blocks,
  BotMessageSquare,
  Boxes,
  BrainCircuit,
  Briefcase,
  Bug,
  ChartLine,
  Database,
  FlaskConical,
  GitPullRequest,
  GraduationCap,
  Handshake,
  LayoutTemplate,
  Lectern,
  ListChecks,
  Map,
  MessagesSquare,
  NotebookPen,
  PenTool,
  Puzzle,
  RefreshCw,
  ScanText,
  Server,
  Shapes,
  Sprout,
  SquareDashedMousePointer,
  SquareTerminal,
  SwatchBook,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiClaude,
  SiConfluence,
  SiCplusplus,
  SiCss,
  SiEslint,
  SiFigma,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiKotlin,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiPostgresql,
  SiPrettier,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import type { Recognition } from "@/components/career/RecognitionList";
import type { Skill } from "@/components/career/SkillChip";
import type { Education, Experience } from "@/components/career/Timeline";
import type { SectionHeading } from "@/components/sections/TableOfContents";
import ExternalLink from "@/components/text/ExternalLink";
import HyphenSafe from "@/components/text/HyphenSafe";

export const TAGLINE = (
  <>
    <strong>Software Engineer</strong>, Systems Thinker,{" "}
    <HyphenSafe>Sense-Maker</HyphenSafe>
  </>
);

// Not annotated as `Record<string, Skill>`, which would let a mistyped key
// in `EXPERIENCES` (e.g., `ENGINEERING.recat`) compile
const DESIGN = {
  aiInteractionDesign: {
    name: "AI Interaction Design",
    icon: BotMessageSquare,
    featured: true,
    highlighted: true,
  },
  informationArchitecture: {
    name: "Information Architecture",
    icon: LayoutTemplate,
    featured: true,
    highlighted: true,
  },
  uiUxDesign: {
    name: "UI/UX Design",
    icon: PenTool,
    featured: true,
  },
  prototyping: {
    name: "Prototyping",
    icon: SquareDashedMousePointer,
    featured: true,
  },
  designSystems: { name: "Design Systems", icon: SwatchBook },
  serviceDesign: {
    name: "Service Design",
    icon: Map,
  },

  userResearch: { name: "User Research", icon: NotebookPen },
  usabilityTesting: { name: "Usability Testing", icon: ListChecks },
} satisfies Record<string, Skill>;

const ENGINEERING = {
  aiEngineering: {
    name: "AI Engineering",
    icon: BrainCircuit,
    featured: true,
    highlighted: true,
  },
  softwareArchitecture: {
    name: "Software Architecture",
    icon: Blocks,
    featured: true,
    highlighted: true,
  },
  dataModeling: { name: "Data Modeling", icon: Database, featured: true },
  debugging: { name: "Debugging", icon: Bug, featured: true },
  restAPIs: { name: "REST APIs", icon: Server },
  automatedTesting: { name: "Automated Testing", icon: FlaskConical },
  webScraping: { name: "Web Scraping", icon: ScanText },
} satisfies Record<string, Skill>;

const LANGUAGES = {
  typescript: {
    name: "TypeScript",
    icon: SiTypescript,
    featured: true,
    highlighted: true,
  },
  javascript: { name: "JavaScript", icon: SiJavascript, featured: true },
  python: { name: "Python", icon: SiPython, featured: true },
  java: { name: "Java", icon: FaJava, featured: true },
  kotlin: { name: "Kotlin", icon: SiKotlin },
  cpp: { name: "C++", icon: SiCplusplus },
  html: { name: "HTML", icon: SiHtml5 },
  css: { name: "CSS", icon: SiCss },
} satisfies Record<string, Skill>;

const FRAMEWORKS_AND_PLATFORMS = {
  react: { name: "React", icon: SiReact, featured: true, highlighted: true },
  nextjs: { name: "Next.js", icon: SiNextdotjs, featured: true },
  nodejs: { name: "Node.js", icon: SiNodedotjs },
  tailwindCSS: { name: "Tailwind CSS", icon: SiTailwindcss, featured: true },
  postgreSQL: { name: "PostgreSQL", icon: SiPostgresql, featured: true },
  vercel: { name: "Vercel", icon: SiVercel },
  aws: { name: "AWS", icon: FaAws },
} satisfies Record<string, Skill>;

const DEVELOPER_TOOLS = {
  claudeCode: {
    name: "Claude Code",
    icon: SiClaude,
    featured: true,
    highlighted: true,
  },
  github: { name: "GitHub", icon: SiGithub, featured: true },
  eslint: { name: "ESLint", icon: SiEslint },
  prettier: { name: "Prettier", icon: SiPrettier },
  terminal: { name: "Terminal", icon: SquareTerminal },
} satisfies Record<string, Skill>;

const PRODUCT_TOOLS = {
  figma: { name: "Figma", icon: SiFigma, featured: true, highlighted: true },
  notion: { name: "Notion", icon: SiNotion, featured: true },
  jira: { name: "Jira", icon: SiJira, featured: true },
  confluence: { name: "Confluence", icon: SiConfluence },
} satisfies Record<string, Skill>;

const WAYS_OF_WORKING = {
  systemsThinking: {
    name: "Systems Thinking",
    icon: Boxes,
    featured: true,
    highlighted: true,
  },
  problemSolving: { name: "Problem Solving", icon: Puzzle, featured: true },
  diagramming: { name: "Diagramming", icon: Shapes, featured: true },
  dataAnalysis: { name: "Data Analysis", icon: ChartLine },
  agileDevelopment: { name: "Agile Development", icon: RefreshCw },
} satisfies Record<string, Skill>;

const LEADERSHIP_AND_COMMUNITY = {
  teaching: {
    name: "Teaching",
    icon: Lectern,
    featured: true,
    highlighted: true,
  },
  mentorship: {
    name: "Mentorship",
    icon: Sprout,
    featured: true,
  },
  stakeholderManagement: {
    name: "Stakeholder Management",
    icon: Handshake,
    featured: true,
  },
  teamLeadership: { name: "Team Leadership", icon: Users },
  workshopFacilitation: { name: "Workshop Facilitation", icon: MessagesSquare },
  openSource: { name: "Open Source", icon: GitPullRequest },
} satisfies Record<string, Skill>;

// Listed in order of appearance
export const SKILL_GROUPS: Record<string, Skill[]> = {
  Design: Object.values(DESIGN),
  Engineering: Object.values(ENGINEERING),
  Languages: Object.values(LANGUAGES),
  "Frameworks & Platforms": Object.values(FRAMEWORKS_AND_PLATFORMS),
  "Developer Tools": Object.values(DEVELOPER_TOOLS),
  "Product Tools": Object.values(PRODUCT_TOOLS),
  "Ways of Working": Object.values(WAYS_OF_WORKING),
  "Leadership & Community": Object.values(LEADERSHIP_AND_COMMUNITY),
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Director of Student Experience",
    organization: {
      name: "CodeDay",
      href: "https://www.codeday.org",
      logo: "/marks/logos/codeday.png",
    },
    location: "Seattle, Washington",
    isRemote: true,
    start: "2025-08",
    formerRoles: [
      {
        role: "Head of Software Engineering Education",
        start: "2024-12",
        end: "2025-08",
      },
      {
        role: "Consulting Software Engineer",
        start: "2023-10",
        end: "2024-12",
      },
    ],
    description: [
      "Manage, train, and hire for a team of 6 consulting software engineers",
      "Design, deliver, and maintain kickoff presentations for an internship-style program that have dramatically improved interns' awareness of resources",
      "Conduct novel, federally-backed research on program outcomes",
      "Co-develop organizational strategies for AI use and alumni engagement",
      "Helped interns make 40+ code contributions to 10+ open-source projects",
      "Assisted interns with 100s of novel software engineering challenges by teaching them relevant skills",
    ],
    links: [{ label: "CodeDay Labs", href: "https://labs.codeday.org" }],
    skills: [
      LEADERSHIP_AND_COMMUNITY.teaching,
      DESIGN.informationArchitecture,
      PRODUCT_TOOLS.figma,
      LEADERSHIP_AND_COMMUNITY.teamLeadership,
      LEADERSHIP_AND_COMMUNITY.mentorship,
      WAYS_OF_WORKING.problemSolving,
      ENGINEERING.debugging,
      WAYS_OF_WORKING.dataAnalysis,
      DEVELOPER_TOOLS.terminal,
      FRAMEWORKS_AND_PLATFORMS.postgreSQL,
      DEVELOPER_TOOLS.github,
      LEADERSHIP_AND_COMMUNITY.openSource,
    ],
    featured: true,
  },
  {
    role: "Lead Engineer",
    organization: {
      name: "New Sun Rising",
      href: "https://www.newsunrising.org",
      logo: "/marks/logos/nsr.png",
    },
    context: (
      <ExternalLink
        kind="underline"
        href="https://hcii.cmu.edu/academics/mhci/capstone"
      >
        MHCI Capstone
      </ExternalLink>
    ),
    location: "Pittsburgh, Pennsylvania",
    start: "2026-01",
    end: "2026-07",
    description: [
      "Implemented a novel, AI-powered ingestion mechanism for a web application that helps non-profits find and win grant opportunities",
      "Developed a formula for assessing grant relevance based on 13 heuristic factors and controlled by 21 hyperparameters",
      "Architected a comprehensive data type schema to ensure code extensibility",
      "Leveraged Claude Code and other AI tools to accelerate development",
      "Supported numerous user research and UX design processes throughout",
    ],
    links: [
      {
        label: "Case Study: Vibrant Grants",
        href: "/work/vibrant-grants",
      },
    ],
    skills: [
      WAYS_OF_WORKING.systemsThinking,
      DESIGN.aiInteractionDesign,
      PRODUCT_TOOLS.figma,
      ENGINEERING.aiEngineering,
      ENGINEERING.softwareArchitecture,
      DEVELOPER_TOOLS.claudeCode,
      LANGUAGES.typescript,
      FRAMEWORKS_AND_PLATFORMS.react,
      FRAMEWORKS_AND_PLATFORMS.nextjs,
      ENGINEERING.dataModeling,
      DESIGN.prototyping,
      DESIGN.serviceDesign,
      DESIGN.uiUxDesign,
      DESIGN.usabilityTesting,
      DESIGN.userResearch,
      LEADERSHIP_AND_COMMUNITY.stakeholderManagement,
      LEADERSHIP_AND_COMMUNITY.workshopFacilitation,
      LEADERSHIP_AND_COMMUNITY.mentorship,
      ENGINEERING.webScraping,
      FRAMEWORKS_AND_PLATFORMS.vercel,
    ],
    featured: true,
  },
  {
    role: "Lead Front-End Engineer",
    organization: {
      name: "Nebula Labs",
      href: "https://www.utdnebula.com",
      logo: "/marks/logos/nebula-labs.png",
    },
    location: "Richardson, Texas",
    start: "2023-01",
    end: "2023-05",
    description: [
      "Co-architected a novel account and identity access management system",
      "Designed UIs for two front-end microservices and implemented one of them",
    ],
    links: [
      {
        label: "Final prototype",
        href: "https://platform-liart-mu.vercel.app/",
      },
      {
        label: "Source code",
        href: "https://github.com/UTDNebula/platform",
      },
    ],
    skills: [
      WAYS_OF_WORKING.systemsThinking,
      ENGINEERING.softwareArchitecture,
      PRODUCT_TOOLS.figma,
      LANGUAGES.typescript,
      FRAMEWORKS_AND_PLATFORMS.react,
      FRAMEWORKS_AND_PLATFORMS.nextjs,
      ENGINEERING.dataModeling,
      DESIGN.serviceDesign,
      DESIGN.prototyping,
      DESIGN.uiUxDesign,
      DESIGN.designSystems,
      FRAMEWORKS_AND_PLATFORMS.tailwindCSS,
      DEVELOPER_TOOLS.eslint,
      DEVELOPER_TOOLS.prettier,
      DEVELOPER_TOOLS.github,
      FRAMEWORKS_AND_PLATFORMS.vercel,
    ],
    featured: true,
  },
  {
    role: "Software Engineering Intern",
    organization: {
      name: "Cvent, Inc.",
      href: "https://www.cvent.com",
      logo: "/marks/logos/cvent.png",
    },
    location: "Dallas, Texas",
    isRemote: true,
    start: "2022-06",
    end: "2022-08",
    description: [
      "Wrote 3 novel REST API endpoints and deployed them to production",
      "Authored 20+ unit tests, integration tests, and automation tests",
      "Reduced technical debt by investigating issues with several existing integration tests and presenting findings",
      "Improved internal documentation by correcting outdated information and creating new diagrams and resources",
    ],
    skills: [
      LANGUAGES.java,
      ENGINEERING.restAPIs,
      FRAMEWORKS_AND_PLATFORMS.postgreSQL,
      ENGINEERING.automatedTesting,
      ENGINEERING.debugging,
      WAYS_OF_WORKING.diagramming,
      WAYS_OF_WORKING.agileDevelopment,
      PRODUCT_TOOLS.jira,
      PRODUCT_TOOLS.confluence,
    ],
    featured: true,
  },
  {
    role: "Software Engineering Intern",
    organization: {
      name: "Onfleet, Inc.",
      href: "https://onfleet.com",
      logo: "/marks/logos/onfleet.png",
    },
    location: "San Francisco, California",
    isRemote: true,
    start: "2021-05",
    end: "2021-08",
    description: [
      "Fixed a bug in a software-as-a-service (SaaS) web application that caused phone numbers to be displayed incorrectly",
      "Migrated a complex Single-Page Application (SPA) from Angular.js to React and added dozens of unit tests",
    ],
    skills: [
      FRAMEWORKS_AND_PLATFORMS.react,
      LANGUAGES.javascript,
      DESIGN.prototyping,
      ENGINEERING.dataModeling,
      ENGINEERING.automatedTesting,
      ENGINEERING.debugging,
      WAYS_OF_WORKING.agileDevelopment,
      PRODUCT_TOOLS.jira,
      PRODUCT_TOOLS.confluence,
    ],
    featured: true,
  },
  {
    role: "CS Researcher",
    organization: {
      name: "University of Texas at Dallas",
      href: "https://www.utdallas.edu",
      logo: "/marks/logos/ut-dallas.png",
    },
    location: "Richardson, Texas",
    start: "2020-05",
    end: "2020-09",
    description: [
      "Analyzed a 3.7 million-edge network constructed from university enrollment data",
      "Investigated the effectiveness and disruptiveness of strategies for minimizing COVID-19 transmission rates",
      "Collaborated with 6 peers and an honors professor",
    ],
    links: [
      {
        label: "Research paper",
        href: "https://www.alphaxiv.org/abs/2104.01261",
      },
    ],
    skills: [LANGUAGES.python, WAYS_OF_WORKING.dataAnalysis],
  },
  {
    role: "Early Website Designer",
    // The company's domain (peoplesv.com) has since been parked
    organization: {
      name: "People at Silicon Valley",
      logo: "/marks/logos/peoplesv.png",
    },
    location: "Milpitas, California",
    start: "2017-05",
    end: "2017-06",
    description: [
      "Constructed a template for the company's new website alongside a small team and under the direction of its founder",
    ],
    links: [
      {
        label: "Website template",
        href: "https://anke-hao.github.io/PeopleSV/",
      },
      { label: "Source code", href: "https://github.com/anke-hao/PeopleSV" },
    ],
    skills: [LANGUAGES.html, LANGUAGES.css, DESIGN.uiUxDesign],
  },
];

export const EDUCATIONS: Education[] = [
  {
    degree: "Master of Human-Computer Interaction",
    href: "https://hcii.cmu.edu/academics/mhci",
    institution: {
      name: "Carnegie Mellon University",
      href: "https://www.cmu.edu",
      logo: "/marks/logos/cmu.png",
    },
    start: "2025-08",
    end: "2026-07",
  },
  {
    degree: "B.S. in Computer Science",
    href: "https://cs.utdallas.edu",
    institution: {
      name: "University of Texas at Dallas",
      href: "https://www.utdallas.edu",
      logo: "/marks/logos/ut-dallas.png",
    },
    start: "2019-08",
    end: "2023-05",
    description: (
      <>
        Graduated <em>summa cum laude</em> w/ additional major (
        <ExternalLink
          kind="underline"
          href="https://cs.utdallas.edu/education/computing-scholars-honors-program/"
        >
          {/* Not `<sup>` b/c `ExternalLink` demands a `string` here */}
          CS²
        </ExternalLink>
        ) and university (
        <ExternalLink
          kind="underline"
          href="https://honors.utdallas.edu/collegium-v/"
        >
          Collegium V
        </ExternalLink>
        ) honors
      </>
    ),
  },
];

export const CERTIFICATIONS: Recognition[] = [
  {
    title: "AWS Cloud Solutions Architect",
    href: "https://coursera.org/share/f2adff1610e77e5ccc5bb0ebe47577bf",
    organization: {
      name: "Coursera",
      href: "https://www.coursera.org",
      logo: "/marks/logos/coursera.png",
    },
    date: "2023-09-01",
  },
  {
    title: "Seal of Biliteracy in Spanish",
    href: "https://www.cde.ca.gov/sp/el/er/sealofbiliteracy.asp",
    organization: {
      name: "State of California",
      href: "https://www.ca.gov",
      logo: "/marks/logos/california.png",
    },
    date: "2019-06-06",
  },
];

export const HONORS: Recognition[] = [
  {
    title: "Valedictorian",
    organization: {
      name: "Homestead High School",
      href: "https://hhs.fuhsd.org",
      logo: "/marks/logos/homestead.png",
    },
    location: "Cupertino, California",
    date: "2019-06-06",
  },
  {
    title: "National Merit Scholar",
    organization: {
      name: "National Merit Scholarship Corporation (NMSC)",
      href: "https://www.nationalmerit.org",
      logo: "/marks/logos/national-merit.png",
    },
    date: "2019-02",
  },
];

export const SECTION_HEADINGS = {
  experience: { id: "experience", label: "Experience", icon: Briefcase },
  education: { id: "education", label: "Education", icon: GraduationCap },
  skills: { id: "skills", label: "Skills", icon: Wrench },
  certifications: {
    id: "certifications",
    label: "Certifications",
    icon: BadgeCheck,
  },
  honors: { id: "honors", label: "Honors", icon: Trophy },
} satisfies Record<string, SectionHeading>;
