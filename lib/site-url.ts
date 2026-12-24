/** The site's public address, without a trailing slash. Set SITE_URL to override it. */
export const SITE_URL = (
  process.env.SITE_URL ?? "https://www.voxdroid.me"
).replace(/\/$/, "");
