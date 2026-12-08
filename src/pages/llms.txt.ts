import { allPages } from "../data/pages";

const pageLinks = allPages
  .map((page) => `- [${page.heading}](https://novacorehub.com/${page.path}/): ${page.description}`)
  .join("\n");

export function GET() {
  const contents = [
    "# NovaCore hub",
    "",
    "> NovaCore hub builds AI systems for organizations in Rwanda and teaches their teams to use AI in their own work.",
    "",
    "## Main pages",
    "- [Home](https://novacorehub.com/)",
    "- [Solutions](https://novacorehub.com/solutions/)",
    "- [Academy](https://novacorehub.com/academy/)",
    "- [Industries](https://novacorehub.com/industries/)",
    "- [Work](https://novacorehub.com/work/)",
    "- [About](https://novacorehub.com/about/)",
    "- [Contact](https://novacorehub.com/contact/)",
    "",
    "## Public page index",
    pageLinks,
    "",
    "## Sitemap",
    "- [XML sitemap](https://novacorehub.com/sitemap.xml)",
    "",
  ].join("\n");

  return new Response(contents, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
