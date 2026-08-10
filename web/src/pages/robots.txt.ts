import type { APIRoute } from "astro";
import { absoluteSiteUrl, siteUrl } from "../lib/site-url";

export const prerender = true;

export const GET: APIRoute = () => {
  const lines = ["User-agent: *", "Allow: /"];
  if (siteUrl) lines.push(`Sitemap: ${absoluteSiteUrl("/sitemap.xml")}`);

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
