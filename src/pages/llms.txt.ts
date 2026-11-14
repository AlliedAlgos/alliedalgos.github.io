import type { APIRoute } from "astro";
import { site, seasonsNewestFirst, projects, projectHref, robots, absoluteUrl } from "../lib/site";

/** /llms.txt — a concise, LLM-readable map of the site (AIO / answer-engine discovery). */
export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name} (FLL Team ${site.teamNumber})`,
    "",
    `> ${site.description}`,
    "",
    `Location: ${site.location.city}, ${site.location.region}, ${site.location.country}. Contact: ${site.email}`,
    "",
    "## Key pages",
    `- [Home](${absoluteUrl("/")}): Team overview`,
    `- [About Us](${absoluteUrl("/about-us/")}): Members, coaches and mentors`,
    `- [Seasons](${absoluteUrl("/seasons/")}): Competition history`,
    `- [Projects](${absoluteUrl("/projects/")}): Open-source robots, software and collaborations`,
    `- [Contact](${absoluteUrl("/contact-us/")}): Contact form and email`,
    "",
    "## Projects",
    ...projects.filter((p) => !p.status).map((p) => `- [${p.title}](${absoluteUrl(projectHref(p))}): ${p.summary}`),
    "",
    "## Robot designs (open source)",
    ...[...robots].reverse().map((r) => `- [${r.heading}](${absoluteUrl(`/robot/#${r.slug}`)}): ${r.description}`),
    "",
    "## Seasons",
    ...seasonsNewestFirst.map((s) => `- [${s.theme} (${s.year})](${absoluteUrl(`/seasons/${s.slug}/`)}): ${s.tagline}`),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
