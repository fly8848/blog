const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

/**
 * Build a site-root-relative URL that respects Astro's `base` (e.g. `/blog`).
 * External URLs, protocol-relative URLs and in-page anchors pass through.
 */
export function href(path = "/") {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path) || path.startsWith("#")) {
    return path;
  }
  const clean = path.replace(/^\/+/, "");
  return clean ? `${BASE}/${clean}` : `${BASE}/`;
}
