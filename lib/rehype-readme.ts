import { decodeURIComponentSafe, resolveReadmeUrl } from "./markdown-urls";
import type { HastNode } from "./rehype-label-links";

/*
 * Fixes what a README expects GitHub to do for it: pick a <picture> source, and lead "#usage" to
 * the right heading. Run it after rehype-sanitize and rehype-slug.
 */

type RepoContext = Parameters<typeof resolveReadmeUrl>[2];

/** The prefix rehype-sanitize puts on ids and names that the README wrote itself. */
const OWN_PREFIX = "user-content-";
const DARK = /prefers-color-scheme\s*:\s*dark/i;

function* elements(node: HastNode): Generator<HastNode> {
  for (const child of node.children ?? []) {
    if (child.type === "element") yield child;
    yield* elements(child);
  }
}

/** Points every image in a srcset ("a.png 1x, b.png 2x") at the repository. */
function resolveSrcSet(srcSet: string, repo: RepoContext) {
  return srcSet
    .split(",")
    .map((entry) => {
      const [url, ...size] = entry.trim().split(/\s+/);
      const resolved = resolveReadmeUrl(url!, "image", repo);
      return resolved ? [resolved, ...size].join(" ") : "";
    })
    .filter(Boolean)
    .join(", ");
}

/**
 * Every edition is printed on light paper, so images meant for a dark page are dropped, and the
 * other sources get full addresses.
 */
export function rehypePictures(repo?: RepoContext) {
  return (tree: HastNode) => {
    for (const node of elements(tree)) {
      if (node.tagName !== "picture") continue;
      node.children = node.children!.filter((child) => {
        if (child.tagName !== "source") return true;
        if (DARK.test(String(child.properties!.media))) return false;
        if (repo)
          child.properties!.srcSet = resolveSrcSet(
            String(child.properties!.srcSet ?? ""),
            repo,
          );
        return Boolean(child.properties!.srcSet);
      });
    }
  };
}

/**
 * Leads "#usage" to the heading of that name, whose id has `prefix` so that it cannot clash with
 * the page's own sections, or else to an <a name="usage"> or id that the README wrote itself.
 */
export function rehypeAnchors(prefix: string) {
  return (tree: HastNode) => {
    const targets = new Set<unknown>();
    for (const { properties } of elements(tree)) {
      targets.add(properties!.id);
      targets.add(properties!.name);
    }
    for (const { properties } of elements(tree)) {
      const href = properties!.href;
      if (typeof href !== "string" || !href.startsWith("#")) continue;
      const name = decodeURIComponentSafe(href.slice(1));
      const target = [prefix + name, OWN_PREFIX + name].find((t) =>
        targets.has(t),
      );
      if (target) properties!.href = `#${encodeURIComponent(target)}`;
    }
  };
}
