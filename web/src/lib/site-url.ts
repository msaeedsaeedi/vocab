const configuredSiteUrl = import.meta.env.PUBLIC_SITE_URL?.trim();

const normalizeSiteUrl = (value: string | undefined): string | undefined => {
  if (!value) return undefined;

  try {
    const parsed = new URL(value);
    if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) {
      return undefined;
    }

    parsed.hash = "";
    parsed.search = "";
    parsed.pathname = parsed.pathname.replace(/\/+$/, "");
    return parsed.toString().replace(/\/$/, "");
  } catch {
    return undefined;
  }
};

export const siteUrl = normalizeSiteUrl(configuredSiteUrl);

export const absoluteSiteUrl = (pathname: string): string | undefined =>
  siteUrl ? new URL(pathname, `${siteUrl}/`).toString() : undefined;
