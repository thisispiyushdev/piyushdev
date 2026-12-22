import { pageMetadata } from "../seo";
import { notFound } from "next/navigation";
import Profile from "../Profile";

const pages = {
  projects: [
    "Projects",
    "Explore Piyush’s website and DevOps projects, including Nexviqa client sites, a CRM dashboard, AWS infrastructure and Kubernetes deployments.",
  ],
  experience: [
    "Experience",
    "Piyush’s engineering and teaching experience at Nexxtechs, Nexviqa, CyberHooks, Samikaran India and S Tech.",
  ],
  skills: [
    "Skills",
    "Explore Piyush’s technical skills across React, Node.js, Python, AWS, Kubernetes, Terraform, CI/CD and AI development.",
  ],
  certifications: [
    "Certifications",
    "View Piyush’s AWS Solutions Architect, Oracle Cloud, Python, DevOps and full stack development credentials.",
  ],
};
type Props = { params: Promise<{ section: string }> };
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export const dynamicParams = false;
async function pageInfo({ params }: Props) {
  const { section } = await params;
  if (!Object.hasOwn(pages, section)) notFound();
  return pages[section as keyof typeof pages];
}
export async function generateMetadata(props: Props) {
  const [name, description] = await pageInfo(props);
  const title = name + " | Piyush – DevOps & Full Stack Developer";
  return pageMetadata("/" + (await props.params).section, title, description);
}
export default async function Section(props: Props) {
  const [tab] = await pageInfo(props);
  return <Profile tab={tab} />;
}
