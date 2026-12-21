// aiXplain's product symbols: the legacy family (one color per product) and the new family (every color in every symbol).

/** The legacy icons as Ceren drew them: 512px squares on a 24-unit grid with their own whitespace, all placed the same way. */
export const legacySymbols = [
  { name: "Dashboard", file: "dashboard" },
  { name: "Discover", file: "discover" },
  { name: "Benchmark", file: "benchmark" },
  { name: "AutoMode", file: "automode" },
  { name: "FineTune", file: "finetune" },
  { name: "Design", file: "design" },
].map((s) => ({ ...s, src: `/assets/aix/legacy/sym-${s.file}.png` }));

/** The new symbols are bars on a 23-unit-wide grid. `top`: how many units above the centre the symbol starts; `height`: its height in units. */
export const newSymbols = [
  { name: "Studio", file: "studio", top: 8, height: 16 },
  { name: "Store", file: "store", top: 8, height: 16 },
  { name: "Chat", file: "chat", top: 9, height: 18 },
  { name: "Bel Esprit", file: "bel-esprit", top: 10, height: 19.75 },
  { name: "Agents", file: "agents", top: 8, height: 16 },
  { name: "SDK", file: "sdk", top: 8, height: 16 },
].map((s) => ({ ...s, src: `/assets/aix/launch/sym-${s.file}.png` }));

/** aiXplain's own dark: the ground of its stages and tiles. */
export const DARK = "#1C2126";
