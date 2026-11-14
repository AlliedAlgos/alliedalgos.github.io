import { existsSync } from "node:fs";
import { join } from "node:path";
import site from "../data/site.json";
import rawSeasons from "../data/seasons.json";
import projects from "../data/projects.json";
import rawRobots from "../data/robots.json";
import rawMembers from "../data/members.json";
import sponsors from "../data/sponsors.json";
import collaborations from "../data/collaborations.json";

export { site, projects, sponsors, collaborations };

/** Returns `path` only if the file exists in /public (build-time), so we never ship broken <img> tags. */
export const assetIfExists = (path?: string): string | undefined =>
  path && existsSync(join(process.cwd(), "public", decodeURI(path))) ? path : undefined;

export const members = rawMembers.map((m) => ({ ...m, photo: assetIfExists(m.photo) }));

export const robots = rawRobots.map((r) => ({
  ...r,
  images: r.images.filter((img) => assetIfExists(img.src)),
}));

type RawSeason = (typeof rawSeasons)[number] & {
  gallery?: { photo: string; caption: string }[];
  timeline?: { date: string; event: string; description: string }[];
  stats?: { missions_completed: number; score: number; events_attended: number };
};

export const seasons = (rawSeasons as RawSeason[]).map((s) => ({
  ...s,
  cover_photo: assetIfExists(s.cover_photo),
  robot_photo: assetIfExists(s.robot_photo),
  gallery: (s.gallery ?? []).filter((g) => assetIfExists(g.photo)),
  timeline: s.timeline ?? [],
}));

export type Crumb = { name: string; href: string };

/** Absolute URL for a site path or an already-absolute URL. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}

/** Build a page <title>; the brand suffix is added once. */
export function pageTitle(title?: string): string {
  if (!title) return `${site.name} | FLL Team ${site.teamNumber}`;
  return title.includes(site.name) ? title : `${title} | ${site.name}`;
}

/** Seasons ordered oldest → newest, each with its 1-based season number. */
export const seasonsChronological = [...seasons]
  .sort((a, b) => a.year.localeCompare(b.year))
  .map((s, i) => ({ ...s, number: i + 1 }));

/** Seasons ordered newest → oldest (display order). */
export const seasonsNewestFirst = [...seasonsChronological].reverse();

export const initials = (name: string) =>
  name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export const projectHref = (p: { href: string }) => p.href;
