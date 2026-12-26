import { GitHub, Instagram, Mail } from "@/components/icons";

export const email = "contact@viincnt.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/viincnt", Icon: GitHub },
  { label: "Instagram", href: "https://www.instagram.com/https_viincent", Icon: Instagram },
  { label: "Email", href: `mailto:${email}`, Icon: Mail },
] as const;
