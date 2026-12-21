// The site's breakpoints, in px (min-width). The same list is at the top of src/styles/tokens.css.
export const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 } as const;

/** The column's full width, and the page margin at each breakpoint (see --container and --page-margin). */
export const container = 960;
export const pageMargin = { base: 16, sm: 24, md: 32 } as const;
