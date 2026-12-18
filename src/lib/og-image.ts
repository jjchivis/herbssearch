// The site-wide share picture (src/app/opengraph-image.jpg). Next.js only adds
// it automatically to pages that don't set their own `openGraph`, so pages that
// do must list it themselves or they share without a picture.
export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "HerbsSearch logo with the tagline Discover the Power of Plants",
};
