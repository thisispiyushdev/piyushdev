"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  CodeXml,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Youtube,
} from "lucide-react";
import { resumeDownloadUrl, resumeViewUrl } from "../lib/resume";
import { whatsappUrl } from "../lib/whatsapp";

const navLinks = [
  { label: "About", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Certifications", href: "/certifications" },
];

export default function SiteFooter({
  tab = "About",
  onContact,
}: {
  tab?: string;
  onContact: () => void;
}) {
  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <CodeXml size={22} aria-hidden="true" />
            <span>Piyush</span>
            <BadgeCheck className="verified" aria-hidden="true" />
          </Link>
          <p>
            DevOps Engineer, Full Stack &amp; AI Developer building scalable
            applications, automating AWS infrastructure, and mentoring developers.
          </p>
          <div className="footer-status">
            <span className="status-dot" aria-hidden="true" />
            <span>Open to opportunities &amp; collaborations</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Pages</h4>
          <ul>
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={tab === item.label ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            <li>
              <a
                href={resumeDownloadUrl}
                download="Piyush-Resume.pdf"
                rel="noopener noreferrer"
              >
                <Download size={15} aria-hidden="true" />
                Download Resume
              </a>
            </li>
            <li>
              <a href={resumeViewUrl} target="_blank" rel="noreferrer">
                View résumé
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="https://www.nexviqa.in" target="_blank" rel="noreferrer">
                Building Nexviqa
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
            <li>
              <button type="button" className="footer-action" onClick={onContact}>
                <Mail size={15} aria-hidden="true" />
                Contact me
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col footer-col-connect">
          <h4>Connect</h4>
          <ul>
            <li>
              <a
                href="https://github.com/thisispiyushdev"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} aria-hidden="true" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/piyush-989a3a322"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} aria-hidden="true" />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@Nexviqa"
                target="_blank"
                rel="noreferrer"
              >
                <Youtube size={15} aria-hidden="true" />
                YouTube
              </a>
            </li>
            <li>
              <a href="mailto:piyush2005mh@gmail.com">
                <Mail size={15} aria-hidden="true" />
                Email
              </a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
          Piyush. All rights reserved.
        </p>
        <button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
