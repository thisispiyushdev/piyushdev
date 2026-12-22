import type { MetadataRoute } from "next";
import { site } from "./seo";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects", "/experience", "/skills", "/certifications"].map(
    path => ({ url: new URL(path, site).href })
  );
}
