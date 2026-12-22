import Image from "next/image";
import {
  BrainCircuit,
  Database,
  Workflow,
  Youtube,
  Github,
} from "lucide-react";
import st from "../assets/company_logo/st.png";
import samikaran from "../assets/company_logo/samikaran.png";
import awsBadge from "../assets/aws.png";

const skillIcons: Record<string, string> = {
  SQL: "azuresqldatabase",
  "React.js": "react",
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss",
  "Node.js": "nodejs",
  "Express.js": "express",
  "RESTful APIs": "swagger",
  "JWT Authentication": "jwt",
  "Socket.io": "socketio",
  "JSP & Servlets": "tomcat",
  "Docker Compose": "docker",
  "GitHub Actions": "githubactions",
  "Git & GitHub": "git",
  "OpenAI API": "openai",
  "VS Code": "vscode",
};

export function Logo({ name }: { name: string }) {
  return (
    <Image
      className="brand"
      src={`/brands/${name}.png`}
      alt=""
      width={44}
      height={44}
      unoptimized
    />
  );
}

export function SkillIcon({ name }: { name: string }) {
  if (name === "CI/CD Pipelines") return <Workflow color="#1378d6" />;
  if (name === "Vector Databases") return <Database color="#7656cf" />;
  if (name === "AI-powered Application Development")
    return <BrainCircuit color="#be489d" />;
  return <Logo name={skillIcons[name] ?? name.toLowerCase()} />;
}

export function Employer({ company }: { company: string }) {
  if (company.startsWith("Nexviqa")) return <Logo name="nexviqa" />;
  if (company.startsWith("Nexxtechs")) return <Logo name="nexxtechs" />;
  if (company.startsWith("CyberHooks")) return <Logo name="cyberhooks" />;
  return (
    <Image
      className="brand"
      alt=""
      width={64}
      src={company.startsWith("Samikaran") ? samikaran : st}
    />
  );
}

export function Credential({ id }: { id: number }) {
  if (id === 1)
    return <Image className="brand" alt="" width={64} src={awsBadge} />;
  return (
    <Logo name={{ 2: "oracle", 3: "ducat", 4: "sheryians", 5: "python" }[id]} />
  );
}

export function SocialLinks() {
  return (
    <div className="socials">
      <a
        href="https://www.youtube.com/@Nexviqa"
        target="_blank"
        rel="noreferrer"
      >
        <Youtube color="#f00" />
        Nexviqa on YouTube
      </a>
      <a
        href="https://github.com/thisispiyushdev"
        target="_blank"
        rel="noreferrer"
      >
        <Github />
        GitHub
      </a>
    </div>
  );
}
