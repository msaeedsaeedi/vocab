import type { APIRoute } from "astro";
import { publicRoutes } from "../data/site";
import { absoluteSiteUrl, siteUrl } from "../lib/site-url";

export const prerender = true;

export const GET: APIRoute = () => {
  const urls = siteUrl
    ? publicRoutes
        .map((route) => `  <url><loc>${absoluteSiteUrl(route)}</loc></url>`)
        .join("\n")
    : "";

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
