/// <reference types="vite/client" />

/** The media list the build makes from public/assets: "aix/name.jpg": [width, height, version]. See mediaList in vite.config.ts. */
declare module "virtual:media" {
  const media: Record<string, [width: number, height: number, version: string]>;
  export default media;
}

/** true in the builds for the live site: images and videos go through Cloudinary. See vite.config.ts. */
declare const __CLOUDINARY__: boolean;
