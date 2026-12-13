import {
  BadgeCheck,
  BookOpenText,
  Briefcase,
  ChartNetwork,
  Database,
  FlaskConical,
  GraduationCap,
  HandHelping,
  Network,
  PenTool,
  Presentation,
  Puzzle,
  ScanSearch,
  Server,
  Sparkles,
  Trophy,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiAngular,
  SiClaude,
  SiCss,
  SiFigma,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiNextdotjs,
  SiNotion,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import ExternalLink from "@/components/ExternalLink";
import type { Recognition } from "@/components/RecognitionList";
import type { Skill } from "@/components/SkillChip";
import type { SectionHeading } from "@/components/TableOfContents";
import type { Education, Experience } from "@/components/Timeline";

// Not annotated as `Record<string, Skill>`, which would let a mistyped key
// in `EXPERIENCES` (e.g., `ENGINEERING.recat`) compile
const ENGINEERING = {
  react: { name: "React", icon: SiReact, featured: true, highlighted: true },
  nextjs: { name: "Next.js", icon: SiNextdotjs, featured: true },
  typescript: { name: "TypeScript", icon: SiTypescript, featured: true },
  javascript: { name: "JavaScript", icon: SiJavascript, featured: true },
  java: { name: "Java", icon: FaJava, featured: true },
  python: { name: "Python", icon: SiPython, featured: true },
  angularjs: { name: "Angular.js", icon: SiAngular },
  restAPIs: { name: "REST APIs", icon: Server },
  automatedTesting: { name: "Automated Testing", icon: FlaskConical },
  dataModeling: { name: "Data Modeling", icon: Database },
  networkAnalysis: { name: "Network Analysis", icon: ChartNetwork },
  html: { name: "HTML", icon: SiHtml5 },
  css: { name: "CSS", icon: SiCss },
} satisfies Record<string, Skill>;

const TOOLS = {
  figma: { name: "Figma", icon: SiFigma, featured: true, highlighted: true },
  notion: { name: "Notion", icon: SiNotion, featured: true },
  github: { name: "GitHub", icon: SiGithub, featured: true },
  jira: { name: "Jira", icon: SiJira, featured: true },
  claudeCode: { name: "Claude Code", icon: SiClaude },
  aws: { name: "AWS", icon: FaAws },
} satisfies Record<string, Skill>;

const PRACTICES = {
  informationArchitecture: {
    name: "Information Architecture",
    icon: Network,
    featured: true,
    highlighted: true,
  },
  diagramming: { name: "Diagramming", icon: Workflow, featured: true },
  documentation: { name: "Documentation", icon: BookOpenText, featured: true },
  problemSolving: { name: "Problem Solving", icon: Puzzle, featured: true },
  mentorship: { name: "Mentorship", icon: HandHelping, featured: true },
  teamLeadership: { name: "Team Leadership", icon: Users },
  publicSpeaking: { name: "Public Speaking", icon: Presentation },
} satisfies Record<string, Skill>;

const DESIGN = {
  aiInteractionDesign: {
    name: "AI Interaction Design",
    icon: Sparkles,
    featured: true,
    highlighted: true,
  },
  uiUxDesign: { name: "UI/UX Design", icon: PenTool },
  userResearch: { name: "User Research", icon: ScanSearch },
} satisfies Record<string, Skill>;

// Listed in order of appearance
export const SKILL_GROUPS: Record<string, Skill[]> = {
  Engineering: Object.values(ENGINEERING),
  Tools: Object.values(TOOLS),
  Practices: Object.values(PRACTICES),
  Design: Object.values(DESIGN),
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Director of Student Experience",
    organization: {
      name: "CodeDay",
      href: "https://www.codeday.org",
      logo: "/logos/codeday.png",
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
      PRACTICES.teamLeadership,
      PRACTICES.mentorship,
      PRACTICES.publicSpeaking,
      PRACTICES.informationArchitecture,
      PRACTICES.problemSolving,
      TOOLS.github,
    ],
    featured: true,
  },
  {
    role: "Lead Engineer",
    organization: {
      name: "New Sun Rising",
      href: "https://www.newsunrising.org",
      logo: "/logos/nsr.png",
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
      DESIGN.aiInteractionDesign,
      ENGINEERING.react,
      ENGINEERING.nextjs,
      ENGINEERING.typescript,
      ENGINEERING.dataModeling,
      TOOLS.claudeCode,
      DESIGN.userResearch,
      DESIGN.uiUxDesign,
    ],
    featured: true,
  },
  {
    role: "Lead Front-End Engineer",
    organization: {
      name: "Nebula Labs",
      href: "https://www.utdnebula.com",
      logo: "/logos/nebula-labs.png",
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
      ENGINEERING.react,
      ENGINEERING.nextjs,
      ENGINEERING.typescript,
      DESIGN.uiUxDesign,
      TOOLS.github,
    ],
    featured: true,
  },
  {
    role: "Software Engineering Intern",
    organization: {
      name: "Cvent, Inc.",
      href: "https://www.cvent.com",
      logo: "/logos/cvent.png",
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
      ENGINEERING.restAPIs,
      ENGINEERING.automatedTesting,
      PRACTICES.documentation,
      PRACTICES.diagramming,
    ],
    featured: true,
  },
  {
    role: "Software Engineering Intern",
    organization: {
      name: "Onfleet, Inc.",
      href: "https://onfleet.com",
      logo: "/logos/onfleet.png",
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
      ENGINEERING.react,
      ENGINEERING.angularjs,
      ENGINEERING.javascript,
      ENGINEERING.automatedTesting,
    ],
    featured: true,
  },
  {
    role: "CS Researcher",
    organization: {
      name: "University of Texas at Dallas",
      href: "https://www.utdallas.edu",
      logo: "/logos/ut-dallas.png",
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
    skills: [ENGINEERING.networkAnalysis],
  },
  {
    role: "Early Website Designer",
    // The company's domain (peoplesv.com) has since been parked
    organization: {
      name: "People at Silicon Valley",
      logo: "/logos/peoplesv.png",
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
    skills: [ENGINEERING.html, ENGINEERING.css, DESIGN.uiUxDesign],
  },
];

export const EDUCATIONS: Education[] = [
  {
    degree: "Master of Human-Computer Interaction",
    href: "https://hcii.cmu.edu/academics/mhci",
    institution: {
      name: "Carnegie Mellon University",
      href: "https://www.cmu.edu",
      logo: "/logos/cmu.png",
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
      logo: "/logos/ut-dallas.png",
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
      logo: "/logos/coursera.png",
    },
    date: "2023-09-01",
  },
  {
    title: "Seal of Biliteracy in Spanish",
    href: "https://www.cde.ca.gov/sp/el/er/sealofbiliteracy.asp",
    organization: {
      name: "State of California",
      href: "https://www.ca.gov",
      logo: "/logos/california.png",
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
      logo: "/logos/homestead.png",
    },
    location: "Cupertino, California",
    date: "2019-06-06",
  },
  {
    title: "National Merit Scholar",
    organization: {
      name: "National Merit Scholarship Corporation (NMSC)",
      href: "https://www.nationalmerit.org",
      logo: "/logos/national-merit.png",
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
