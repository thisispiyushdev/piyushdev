import CustomCursor from "../components/CustomCursor";
import { pageMetadata, photoUrl, site } from "./seo";
import "./globals.css";
import type { ReactNode } from "react";
const title = "Piyush | DevOps Engineer, Full Stack & AI Developer";
const description =
  "Explore Piyush’s AWS, DevOps, full stack and AI projects, Nexviqa client websites, certifications and technical workshops.";
export const metadata = {
  ...pageMetadata("/", title, description),
  metadataBase: new URL(site),
  authors: [{ name: "Piyush", url: site }],
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Piyush",
  url: site + "/",
  image: photoUrl,
  "@id": site + "/#piyush",
  alternateName: "thisispiyushdev",
  jobTitle: "DevOps Engineer",
  knowsAbout: [
    "AWS",
    "Full Stack Development",
    "DevOps",
    "AI",
    "Kubernetes",
    "Technical Training",
  ],
  sameAs: [
    "https://github.com/thisispiyushdev",
    "https://www.linkedin.com/in/piyush-989a3a322",
  ],
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html:
          'try{if(localStorage.getItem("portfolio-theme")==="light")document.documentElement.dataset.theme="light"}catch{}'
        }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
