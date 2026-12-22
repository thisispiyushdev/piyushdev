import type { StaticImageData } from "next/image";
import data from "./profile.json";
import { projectsData } from "./projectsData";

export type Project = {
  title: string;
  category: "Websites" | "DevOps";
  shortDescription: string;
  fullDescription?: string;
  techStack: string[];
  image?: StaticImageData | string;
  ongoing?: boolean;
  githubLink?: string;
  website?: string;
  client?: boolean;
  planned?: boolean;
};

function client(
  image: string,
  title: string,
  shortDescription: string,
  techStack: string[],
  website?: string,
): Project {
  return {
    title,
    category: "Websites",
    client: true,
    image,
    shortDescription,
    techStack,
    website,
  };
}

// Nexviqa's web development portfolio. Samikaran and Nexxtechs already have local screenshots.
const clients = [
  client(
    "/projects/indian-natural.webp",
    "Indian Natural Stones",
    "A stone catalog where international buyers can browse products and send inquiries.",
    ["Product catalog", "SEO"],
    "https://indiannaturalsstones.com/",
  ),
  client(
    "/projects/rohit-stone.webp",
    "Rohit Natural Stone",
    "A responsive gallery showing the texture and finish of natural stone collections.",
    ["Product gallery", "Responsive design"],
    "https://rohitnaturalstones.com/",
  ),
  client(
    "/projects/nexxtechs-noida.webp",
    "Nexxtechs Noida Branch",
    "A local branch page with Noida-specific content and search optimization.",
    ["Local SEO", "Web development"],
    "https://www.nexxtechs.com/nexxtechs-noida/",
  ),
  client(
    "/projects/cyberhooks.webp",
    "CyberHooks Security Platform",
    "An interactive website presenting the security services offered by CyberHooks.",
    ["Frontend", "UI design"],
    "https://cyberhooks.in/",
  ),
  client(
    "/projects/mittal-business.webp",
    "Mittal Business Portal",
    "A business portal with service navigation and inquiry forms for prospective customers.",
    ["Full stack", "Lead capture"],
    "https://www.mittalbusiness.in/",
  ),
  client(
    "/projects/nexxtechs-info.webp",
    "Nexxtechs Info Hub",
    "A central resource for visitors looking for information about Nexxtechs.",
    ["Web development"],
    "https://www.nexxtechs.info/",
  ),
];

const planned: Project[] = [
  {
    image: "/projects/store.svg",
    title: "Three-tier store on AWS",
    shortDescription:
      "Deploy a storefront behind a load balancer, run its API on private EC2 instances and store orders in Amazon RDS. Provision the network and services with Terraform.",
    techStack: ["AWS", "EC2", "RDS", "Terraform"],
    category: "DevOps",
    planned: true,
  },
  {
    image: "/projects/booking.svg",
    title: "Three-tier booking app on Kubernetes",
    shortDescription:
      "Package a React calendar, Node.js booking API and PostgreSQL database as separate services. Test rolling updates, health checks and database recovery.",
    techStack: ["Docker", "Kubernetes", "Helm", "PostgreSQL"],
    category: "DevOps",
    planned: true,
  },
  {
    image: "/projects/release.svg",
    title: "Blue-green deployment for a three-tier dashboard",
    shortDescription:
      "Build a pipeline for a dashboard, Python API and MySQL database. Run smoke tests before switching traffic and rehearse rollback after a failed release.",
    techStack: ["Jenkins", "NGINX", "FastAPI", "MySQL"],
    category: "DevOps",
    planned: true,
  },
];

const featuredIds = [
  "Aura realtime Chatbot",
  "crypto-price-alert",
  null,
  "Ai-mood",
];
export const projects: Project[] = [
  {
    title: "The Navya Enterprises",
    category: "Websites",
    image: "/projects/navya.webp",
    website: "https://thenavyaenterprises.in/",
    shortDescription:
      "A product catalog for The Navya Enterprises featuring non-woven carry bags and packaging options.",
    techStack: ["Product catalog", "Web development"],
  },
  {
    title: "Customer Relationship Management Dashboard",
    category: "Websites",
    image: "/projects/crm.svg",
    ongoing: true,
    shortDescription:
      "I’m building a CRM dashboard that brings customer records, employee attendance and GPS tracking together for field teams. The preview uses sample data.",
    techStack: ["CRM", "Attendance", "GPS tracking"],
  },
  ...data.projects.map(
    ([title, stack, ...notes], i): Project => ({
      ...projectsData.find((project) => project.id === featuredIds[i]),
      ...(i === 2 ? { image: "/projects/scale.svg" } : {}),
      category: i === 1 || i === 2 ? "DevOps" : "Websites",
      title,
      techStack: stack.split(" | "),
      shortDescription: notes[0],
      fullDescription: notes.slice(1).join(" "),
    }),
  ),
  ...clients,
  ...projectsData
    .filter((p) => !featuredIds.includes(p.id))
    .map((p): Project => {
      const base: Project = {
        ...p,
        category: p.id === "aws-serverless-framework" ? "DevOps" : "Websites",
      };
      if (p.id === "Samikaran-ngo")
        return { ...base, client: true, website: "https://samikaran.org/" };
      if (p.id === "nexxtech-website")
        return {
          ...base,
          client: true,
          title: "Nexxtechs Corporate Website",
          website: p.githubLink,
          githubLink: undefined,
        };
      return base;
    }),
  ...planned,
];
