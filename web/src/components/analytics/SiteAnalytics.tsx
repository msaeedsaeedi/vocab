import { useEffect } from "react";
import { track } from "../../lib/analytics";

const getPageName = () => {
  const page = window.location.pathname.replace(/^\/+|\/+$/g, "");
  return page || "home";
};

export default function SiteAnalytics() {
  useEffect(() => {
    const viewed = new Set<string>();
    const sections = document.querySelectorAll<HTMLElement>("[data-analytics-section]");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => {
        const name = section.dataset.analyticsSection;
        if (name) track("content_viewed", { page: getPageName(), section: name });
      });
    }

    const observer = "IntersectionObserver" in window ? new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = (entry.target as HTMLElement).dataset.analyticsSection;
          if (!section || viewed.has(section)) continue;

          viewed.add(section);
          track("content_viewed", { page: getPageName(), section });
          observer?.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    ) : null;

    sections.forEach((section) => observer?.observe(section));

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      try {
        if (new URL(link.href, window.location.href).hostname === "github.com") {
          track("outbound_clicked", { destination: "github" });
        }
      } catch {
        // Ignore malformed or non-HTTP links.
      }
    };

    document.addEventListener("click", handleClick);
    return () => {
      observer?.disconnect();
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
