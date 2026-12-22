"use client";
import { useState, useRef, type ReactNode } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Moon,
  Sun,
  Share,
  Github,
  Linkedin,
  Mail,
  FileText,
  Download,
  ArrowUpRight,
  Pin,
  X,
  CodeXml,
  GraduationCap,
  Users,
  Heart,
  ChevronDown,
  Check,
} from "lucide-react";
import photo from "../assets/piyush.png";
import Link from "next/link";
import { useEffect } from "react";
import data from "../data/profile.json";
import { projects } from "../data/portfolioProjects";
import { certificationsData } from "../data/certificationsData";
import {
  Employer,
  Credential,
  SkillIcon,
  Logo,
  SocialLinks,
} from "../components/Brand";
import Contributions from "../components/Contributions";
import { whatsappUrl } from "../lib/whatsapp";
import { resumeDownloadUrl, resumeViewUrl } from "../lib/resume";
import ContactForm from "../components/ContactForm";
import SiteFooter from "../components/SiteFooter";

const tabs = ["About", "Projects", "Experience", "Skills", "Certifications"];
const filters = ["All", "Websites", "DevOps"];

function Avatar({ small = false }) {
  return (
    <div className={small ? "avatar small" : "avatar"}>
      <Image src={photo} alt={small ? "" : "Piyush"} width={320} priority />
    </div>
  );
}
function Name() {
  return (
    <strong>
      Piyush <BadgeCheck className="verified" aria-hidden="true" />
    </strong>
  );
}
function tags(items: string[], skills = false) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>
          {skills && <SkillIcon name={item} />}
          {item}
        </span>
      ))}
    </div>
  );
}
function paragraphs(items: string[]) {
  return items.map((line) => <p key={line}>{line}</p>);
}
function Row({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <article>
      <div className="icon">{icon}</div>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
    </article>
  );
}

export default function Profile({ tab = "About" }: { tab?: string }) {
  useEffect(() => {
    const content = document.querySelector(".content");
    if (content && content.getBoundingClientRect().top < 0)
      content.scrollIntoView({ block: "start" });
  }, [tab]);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== "light");
  }, []);
  const [filter, setFilter] = useState("All");
  const [dark, setDark] = useState(true);
  const [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy profile link", location.href);
    }
  }
  return (
    <div className="theme">
      <main>
        <div className="identity">
          <header>
            <Link href="/" className="brand-home" aria-label="Piyush home">
              <CodeXml size={24} aria-hidden="true" />
              <b>Piyush</b>
            </Link>
            <a
              className="header-resume"
              href={resumeDownloadUrl}
              download="Piyush-Resume.pdf"
              rel="noopener noreferrer"
              aria-label="Download resume (PDF)"
              title="Download resume (PDF)"
            >
              <Download size={15} aria-hidden="true" />
              <span>Resume</span>
            </a>
            <button
              aria-label="Toggle dark mode"
              aria-pressed={dark}
              onClick={() => {
                setDark(!dark);
                const theme = dark ? "light" : "dark";
                document.documentElement.dataset.theme = theme;
                try {
                  localStorage.setItem("portfolio-theme", theme);
                } catch {
                  // The toggle still works when browser storage is disabled.
                }
              }}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="share-btn"
              aria-label="Copy profile link"
              onClick={share}
            >
              {copied ? <Check /> : <Share />}
              {copied && (
                <small className="copied-tip" role="status">
                  Copied
                </small>
              )}
            </button>
          </header>
          <div className="cover" />
          <section>
            <div className="actions">
              <Avatar />
              <a
                className="circle"
                aria-label="GitHub"
                href="https://github.com/thisispiyushdev"
                target="_blank"
                rel="noreferrer"
              >
                <Github />
              </a>
              <a
                className="circle"
                aria-label="LinkedIn"
                href="https://www.linkedin.com/in/piyush-989a3a322"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin />
              </a>
              <button
                className="primary"
                onClick={() => dialog.current?.showModal()}
              >
                <Mail size={17} />
                Contact me
              </button>
            </div>
            <h1>
              <Name />
            </h1>
            <div className="muted">@thisispiyushdev</div>
            <p className="roles">
              DevOps Engineer · Full Stack Developer · AI Developer · Technical
              Trainer
            </p>
            <div>{data.intro[0]}</div>
            <div className="meta">
              <a href="https://www.nexviqa.in" target="_blank" rel="noreferrer">
                <Logo name="nexviqa" />
                Building Nexviqa
              </a>
              <a href={resumeViewUrl} target="_blank" rel="noreferrer">
                <FileText />
                View résumé
                <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="stats">
              <Link href="/experience">
                <b>1.5+</b> Years experience
              </Link>
              <Link href="/projects">Projects</Link>
              <Link href="/certifications">Certifications</Link>
            </div>
          </section>
        </div>
        <div className="content">
          <nav>
            {tabs.map((t) => (
              <Link
                key={t}
                aria-current={tab === t ? "page" : undefined}
                href={t === "About" ? "/" : "/" + t.toLowerCase()}
              >
                <span>{t}</span>
              </Link>
            ))}
          </nav>
          <div
            key={tab}
            className={tab === "Projects" ? "feed project-grid" : "feed"}
          >
            {tab === "About" && (
              <>
                <aside>
                  <Pin size={14} fill="currentColor" />
                  Pinned
                </aside>
                <article className="post">
                  <Avatar small />
                  <div>
                    <div className="by">
                      <Name /> <span className="muted">@thisispiyushdev</span>
                    </div>
                    <h2>Hey, I’m Piyush 👋</h2>
                    <p>
                      I’m a software developer and DevOps engineer with 1.5+
                      years of hands-on experience in full stack development,
                      cloud computing, DevOps and AI-powered applications.
                    </p>
                    {paragraphs(data.intro.slice(2))}
                    <details>
                      <summary>
                        More about me <ChevronDown size={16} />
                      </summary>
                      {paragraphs(data.about)}
                    </details>
                  </div>
                </article>
                <Contributions />
                <Row title="Community & workshops" icon={<Users />}>
                  {paragraphs(data.community.slice(0, 3))}
                  <ul>
                    {data.community.slice(3, 7).map((line) => (
                      <li key={line}>{line.slice(2)}</li>
                    ))}
                  </ul>
                  {paragraphs(data.community.slice(7))}
                </Row>
                <Row title="Education" icon={<GraduationCap />}>
                  {data.education.map(([school, ...lines]) => (
                    <p key={school}>
                      <b>{school}</b>
                      <br />
                      {lines.join(" · ")}
                    </p>
                  ))}
                </Row>
                <Row title="Personal interests" icon={<Heart />}>
                  {tags(data.interests)}
                </Row>
                <Row title="Let’s connect" icon={<Mail />}>
                  {paragraphs(data.connect)}
                  <SocialLinks />
                  <button
                    className="primary"
                    onClick={() => dialog.current?.showModal()}
                  >
                    Contact me
                  </button>
                </Row>
              </>
            )}
            {tab === "Projects" && (
              <>
                <div
                  className="filters"
                  role="group"
                  aria-label="Project category"
                >
                  {filters.map((name) => (
                    <button
                      key={name}
                      aria-pressed={filter === name}
                      onClick={() => setFilter(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
                {projects
                  .filter((p) => filter === "All" || p.category === filter)
                  .map((p) => (
                    <article key={p.title}>
                      {p.image &&
                        (typeof p.image === "string" ? (
                          <Image
                            src={p.image}
                            alt={p.title + " preview"}
                            className="preview"
                            width={960}
                            height={540}
                            unoptimized
                          />
                        ) : (
                          <Image
                            className="preview"
                            src={p.image}
                            alt={p.title + " preview"}
                            width={800}
                          />
                        ))}
                      <div>
                        <div className="project-meta">
                          {p.category}
                          {p.client && " · Nexviqa client project"}
                          {p.ongoing && <b>In progress</b>}
                          {p.planned && <b>Planned</b>}
                        </div>
                        <h3>{p.title}</h3>
                        <p>
                          {p.shortDescription} {p.fullDescription}
                        </p>
                        {tags(p.techStack)}

                        {p.website && (
                          <a target="_blank" rel="noreferrer" href={p.website}>
                            Visit website <ArrowUpRight />
                          </a>
                        )}
                        {p.githubLink && (
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href={p.githubLink}
                          >
                            {p.githubLink.includes("github.com")
                              ? "View on GitHub"
                              : "Visit website"}
                            <ArrowUpRight />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
              </>
            )}
            {tab === "Experience" &&
              data.experience.map(([role, company, ...lines]) => (
                <Row
                  key={company}
                  title={role}
                  icon={<Employer company={company} />}
                >
                  <div className="muted">{company}</div>
                  <ul>
                    {lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </Row>
              ))}
            {tab === "Skills" &&
              data.skills.map(([title, ...items]) => (
                <Row key={title} title={title} icon={<CodeXml />}>
                  {tags(items, true)}
                </Row>
              ))}
            {tab === "Certifications" &&
              certificationsData.map((c) => (
                <Row
                  key={c.id}
                  title={c.id === 5 ? "Programming in Python" : c.title}
                  icon={<Credential id={c.id} />}
                >
                  <p>
                    {c.id === 5
                      ? "NPTEL, IIT Madras"
                      : c.id === 3
                        ? "Ducat India"
                        : c.provider}{" "}
                    · {c.year}
                  </p>
                  <a href={c.image.src} target="_blank" rel="noreferrer">
                    View certificate <ArrowUpRight />
                  </a>
                </Row>
              ))}
          </div>
        </div>
        <dialog
          ref={dialog}
          aria-label="Contact Piyush"
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current?.close();
          }}
        >
          <button
            className="close"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <ContactForm />
        </dialog>
      </main>
      <SiteFooter tab={tab} onContact={() => dialog.current?.showModal()} />
      <div className="quick-contact" role="group" aria-label="Quick contact">
        <a href="mailto:piyush2005mh@gmail.com" aria-label="Email Piyush" title="Email Piyush">
          <Mail size={22} aria-hidden="true" />
        </a>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
          aria-label="Chat with Piyush on WhatsApp" title="WhatsApp">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.5 3.5A11.85 11.85 0 0 0 1.9 17.8L.2 24l6.35-1.67A11.86 11.86 0 0 0 20.5 3.5Zm-8.4 18.1a9.8 9.8 0 0 1-5-1.36l-.36-.21-3.76.99 1-3.66-.23-.38a9.85 9.85 0 1 1 8.35 4.62Z" />
            <path d="M8.5 6.4c-.3-.05-.8-.05-1.1.2-.6.5-1.35 1.4-1.35 2.8 0 1.6 1.2 3.2 1.5 3.6 1.8 2.5 4.1 4.2 7 4.8 1.4.3 3-.5 3.4-1.5.2-.5.3-1.2.15-1.4-.15-.2-2.7-1.5-3-1.5-.25 0-.4.1-.6.35l-1.1 1.3c-.2.2-.35.2-.7.05a8.9 8.9 0 0 1-4-3.5c-.15-.27-.07-.46.13-.67.25-.28.86-1 .94-1.3.05-.17-.02-.4-.1-.6L8.9 6.8c-.1-.25-.2-.37-.4-.4Z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}
