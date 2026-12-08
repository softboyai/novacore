import { allPages } from "../data/pages";
import { insightArticles } from "../data/insights";

const urls = [
  "https://novacorehub.com/",
  ...allPages.map((page) => `https://novacorehub.com/${page.path}/`),
  ...(insightArticles.length >= 3
    ? [
        "https://novacorehub.com/insights/",
        ...insightArticles.map((article) => `https://novacorehub.com/insights/${article.slug}/`),
      ]
    : []),
];

export function GET() {
  const entries = urls.map((url) => `<url><loc>${url}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
