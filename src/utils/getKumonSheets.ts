import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type KumonSheet = {
  href: string;
  level: string;
  label: string;
};

/**
 * Lists the printable drill sheets of a course.
 *
 * - The sheets are static files in `public/<course>/kumon`, copied there by
 *   `scripts/sync-kumon.mjs`
 * - The list is built at build time from each file's `<title>`
 *   ("COURSE · Nível X · Subject"), so a new block shows up without code changes
 */
export function getKumonSheets(course: string): KumonSheet[] {
  const dir = join(process.cwd(), "public", course, "kumon");
  return readdirSync(dir)
    .filter(name => /^kumon-.+\.html$/.test(name))
    .sort()
    .map(name => {
      const html = readFileSync(join(dir, name), "utf-8");
      const full = html.match(/<title>(.*?)<\/title>/)?.[1] ?? name;
      const parts = full.split(" · ");
      return {
        href: `/${course}/kumon/${name}`,
        level: parts[1]?.replace("Nível ", "") ?? "",
        label: parts.slice(2).join(" · ") || full,
      };
    });
}
