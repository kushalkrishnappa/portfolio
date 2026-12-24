/** WebTUI themes offered in the picker; ids are `data-webtui-theme` values. */
export const THEMES = [
  { id: "osmium", label: "osmium" },
  { id: "catppuccin-mocha", label: "catppuccin" },
  { id: "gruvbox-dark-medium", label: "gruvbox" },
  { id: "nord", label: "nord" },
  { id: "everforest-dark-medium", label: "everforest" },
  { id: "vitesse-black", label: "vitesse" },
  { id: "catppuccin-latte", label: "latte (light)" },
] as const;

export const DEFAULT_THEME = THEMES[0].id;
