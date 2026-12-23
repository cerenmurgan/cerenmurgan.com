// Facts about the site itself.
export const site = {
  name: "Ceren Murgan",
  role: "Brand designer",
  city: "San Francisco",
  region: "CA",
  /** The live address. Used for link previews, the sitemap and as the place Cloudinary fetches the original files from. */
  url: "https://cerenmurgan.com",
  linkedin: "https://www.linkedin.com/in/cerenmurgan",
  /** Cloudflare Web Analytics: the site's token (it is public: it sits in every page). Empty: no analytics.
      Where to get it: DEPLOY.md, "Analytics". */
  analyticsToken: "ae4f674cec8a417f9f78e86abc369259",
  description:
    "Ceren Murgan is a brand designer in San Francisco. She designs identities and the systems around them for technology companies.",
} as const;
