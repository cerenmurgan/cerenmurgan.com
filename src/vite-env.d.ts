/// <reference types="vite/client" />

// The list of images and videos, made by the build (see vite.config.ts): "aix/name.jpg": [width, height, version].
declare module "virtual:media" {
  const media: Record<string, [width: number, height: number, version: string]>;
  export default media;
}
