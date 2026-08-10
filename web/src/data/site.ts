export type NavigationItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterGroup = {
  title: string;
  links: NavigationItem[];
};

export const site = {
  name: "VOCAB",
  defaultTitle: "VOCAB — Language learning that fits your routine",
  description:
    "VOCAB is an experimental language-learning system exploring how exposure and recall can fit into everyday digital routines.",
  orientation:
    "VOCAB is an experimental language-learning system exploring how exposure and recall can fit into everyday digital routines.",
  githubUrl: "https://github.com/msaeedsaeedi/vocab",
  statusLine:
    "VOCAB — an open-source, research-stage language-learning project.",
} as const;

export const primaryNavigation: NavigationItem[] = [
  { label: "Product", href: "/product" },
  { label: "Research", href: "/research" },
  { label: "Participate", href: "/participate" },
  { label: "Open Source", href: "/open-source" },
  { label: "Partners", href: "/partners" },
];

export const footerGroups: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Product", href: "/product" },
      { label: "Research", href: "/research" },
      { label: "Participate", href: "/participate" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Open Source", href: "/open-source" },
      { label: "GitHub", href: site.githubUrl, external: true },
      { label: "About / Philosophy", href: "/#philosophy" },
    ],
  },
  {
    title: "Collaborate",
    links: [
      { label: "Partners", href: "/partners" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "License", href: "/license" },
    ],
  },
];

export type HeaderAction = {
  label: string;
  href: string;
  external?: boolean;
};

export const getHeaderAction = (pathname: string): HeaderAction => {
  if (pathname.startsWith("/research")) {
    return { label: "Take part", href: "/participate" };
  }

  if (pathname.startsWith("/open-source")) {
    return { label: "View GitHub", href: site.githubUrl, external: true };
  }

  if (pathname.startsWith("/partners")) {
    return { label: "Start a conversation", href: "#partner-form" };
  }

  return { label: "Try the alpha", href: "/participate" };
};
