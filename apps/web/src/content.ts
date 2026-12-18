import { GitHub, Instagram, LinkedIn, Mail } from "@/components/icons";

export const email = "contact@viincnt.com";

export const projects = [
  { id: "rustynail", type: "systems", name: "RustyNail", href: "https://github.com/viincnt/RustyNail" },
  { id: "silentium", type: "systems", name: "Silentium", href: "https://usesilentium.vercel.app" },
  { id: "singularity", type: "graphics", name: "Singularity", href: "https://github.com/viincnt/Singularity" },
  { id: "deepslate", type: "web", name: "Deepslate Studios", href: "https://deepslate.ch" },
] as const;

/** Shown on the home page; the rest live on /projects. */
export const featuredIds = ["rustynail", "silentium", "singularity"] as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/viincnt", Icon: GitHub },
  { label: "Instagram", href: "https://www.instagram.com/https_viincent", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viincnt", Icon: LinkedIn },
  { label: "Email", href: `mailto:${email}`, Icon: Mail },
] as const;
