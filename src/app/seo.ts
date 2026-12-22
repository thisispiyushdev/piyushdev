import type { Metadata } from "next";
import portrait from "../assets/piyush.png";

export const site = "https://www.piyushdev.space";
export const photoUrl = new URL(portrait.src, site).href;

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, site).href;
  const images = [{ url: photoUrl, alt: "Piyush, DevOps engineer and full stack developer",
    width: portrait.width, height: portrait.height }];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Piyush", type: path === "/" ? "profile" : "website", images },
    twitter: { card: "summary", title, description, images },
  };
}
